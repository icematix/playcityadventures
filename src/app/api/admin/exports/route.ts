import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { toCsv } from "@/lib/csv";
import { isAdmin } from "@/lib/session";
import { draftStatement } from "@/lib/settlement";
import { minimumPayoutCents, holdingDays, statementOrders } from "@/lib/settlements";

function csvResponse(filename: string, body: string) {
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}

export async function GET(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const url = new URL(request.url);
  const kind = url.searchParams.get("kind") === "statements" ? "statements" : "ledger";
  if (kind === "ledger") {
    const rows = await prisma.commission.findMany({
      include: { partner: true, order: true },
      orderBy: { createdAt: "asc" },
    });
    const csv = toCsv(
      ["createdAt", "partner", "code", "discountCode", "order", "type", "status", "cents", "test"],
      rows.map((row) => [
        row.createdAt.toISOString(),
        row.partner.name,
        row.partner.code,
        row.order.discountCode,
        row.order.number,
        row.entryType,
        row.status,
        row.entryType === "reversal" ? -row.amountCents : row.amountCents,
        row.order.isTest ? "yes" : "no",
      ]),
    );
    return csvResponse("commission-ledger.csv", csv);
  }
  const partners = await prisma.partner.findMany({ where: { status: "active" } });
  const now = new Date();
  const lines: (string | number)[][] = [];
  for (const partner of partners) {
    for (let offset = 0; offset < 3; offset += 1) {
      const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - offset, 1));
      const year = date.getUTCFullYear();
      const month = date.getUTCMonth() + 1;
      const draft = draftStatement(await statementOrders(partner.id), year, month, now, holdingDays(), minimumPayoutCents());
      lines.push([
        partner.name,
        partner.code,
        `${year}-${String(month).padStart(2, "0")}`,
        draft.amountCents,
        draft.meetsMinimum ? "yes" : "no",
        draft.heldCount,
        partner.isExample ? "example" : "live",
      ]);
    }
  }
  return csvResponse(
    "settlement-statements.csv",
    toCsv(["partner", "code", "month", "cents", "meetsMinimum", "heldOrders", "label"], lines),
  );
}
