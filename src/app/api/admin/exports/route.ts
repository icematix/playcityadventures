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
  const requested = url.searchParams.get("kind");
  const kind = requested === "statements" || requested === "orders" || requested === "payouts" ? requested : "ledger";
  if (kind === "payouts") {
    const rows = await prisma.settlement.findMany({ include: { partner: true }, orderBy: [{ year: "asc" }, { month: "asc" }] });
    return csvResponse(
      "partner-payouts.csv",
      toCsv(
        ["partner", "code", "month", "confirmedAt", "amountCents", "paid", "paidAt", "paidCents", "reference", "paidIban", "currentIban", "accountHolder", "bic", "vatNumber"],
        rows.map((row) => [
          row.partner.name,
          row.partner.code,
          `${row.year}-${String(row.month).padStart(2, "0")}`,
          row.confirmedAt.toISOString(),
          row.amountCents,
          row.paidAt ? "yes" : "no",
          row.paidAt ? row.paidAt.toISOString().slice(0, 10) : "",
          row.paidCents ?? "",
          row.paidReference,
          row.paidIban,
          row.partner.iban,
          row.partner.payoutName || row.partner.name,
          row.partner.bic,
          row.partner.vatNumber,
        ]),
      ),
    );
  }
  if (kind === "orders") {
    const orders = await prisma.order.findMany({
      where: { status: "paid" },
      include: { partner: true, items: true },
      orderBy: { createdAt: "asc" },
    });
    return csvResponse(
      "orders.csv",
      toCsv(
        ["paidAt", "number", "buyer", "email", "company", "vatNumber", "country", "vatTreatment", "vatRate", "netCents", "vatCents", "grossCents", "refundedCents", "currency", "partner", "items", "payment", "test"],
        orders.map((order) => [
          (order.paidAt ?? order.createdAt).toISOString(),
          order.number,
          order.buyerName,
          order.email,
          order.companyName,
          order.vatNumber,
          order.countryCode,
          order.vatTreatment,
          order.vatRateBps / 100,
          order.netCents,
          order.vatCents,
          order.grossCents,
          order.refundedCents,
          order.currency,
          order.partner?.code ?? "",
          order.items.map((item) => `${item.quantity}x ${item.name} (${item.locale})`).join(" | "),
          order.paymentMode,
          order.isTest ? "yes" : "no",
        ]),
      ),
    );
  }
  if (kind === "ledger") {
    const rows = await prisma.commission.findMany({
      include: { partner: true, order: true },
      orderBy: { createdAt: "asc" },
    });
    const csv = toCsv(
      ["createdAt", "partner", "code", "order", "type", "status", "cents", "test"],
      rows.map((row) => [
        row.createdAt.toISOString(),
        row.partner.name,
        row.partner.code,
        row.order.number,
        row.entryType,
        row.status,
        row.entryType === "reversal" ? -row.amountCents : row.amountCents,
        row.order.isTest ? "yes" : "no",
      ]),
    );
    return csvResponse("commission-ledger.csv", csv);
  }
  const partners = await prisma.partner.findMany({ where: { status: "active", commissionBps: { gt: 0 } } });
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
