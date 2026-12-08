import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { toCsv } from "@/lib/csv";
import { partnerIdFromSession } from "@/lib/session";
import { draftStatement } from "@/lib/settlement";
import { holdingDays, minimumPayoutCents, statementOrders } from "@/lib/settlements";

export async function GET(request: Request) {
  const partnerId = await partnerIdFromSession();
  if (!partnerId) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const url = new URL(request.url);
  const partner = await prisma.partner.findUnique({ where: { id: partnerId } });
  if (!partner) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  if (url.searchParams.get("kind") === "statement") {
    if (!partner.commissionEnabled || partner.commissionBps <= 0) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }
    const now = new Date();
    const year = Number(url.searchParams.get("year") ?? now.getUTCFullYear());
    const month = Number(url.searchParams.get("month") ?? now.getUTCMonth() + 1);
    const draft = draftStatement(await statementOrders(partnerId), year, month, now, holdingDays(), minimumPayoutCents());
    const csv = toCsv(
      ["partner", "month", "cents", "meetsMinimum", "heldOrders", "payable"],
      [[partner.name, `${year}-${String(month).padStart(2, "0")}`, draft.amountCents, draft.meetsMinimum ? "yes" : "no", draft.heldCount, "no — awaiting admin confirmation"]],
    );
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="statement-${year}-${month}.csv"`,
      },
    });
  }
  if (url.searchParams.get("kind") === "activity") {
    const orders = await prisma.order.findMany({
      where: { partnerId, discountCode: partner.guestCode },
      orderBy: { createdAt: "asc" },
    });
    const csv = toCsv(
      ["createdAt", "order", "discountCode", "grossCents", "netCents", "commissionCents"],
      orders.map((order) => [
        order.createdAt.toISOString(),
        order.number,
        order.discountCode,
        order.isTest || order.status !== "paid" ? 0 : order.grossCents,
        order.isTest || order.status !== "paid" ? 0 : order.netCents,
        0,
      ]),
    );
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="guest-code.csv"',
      },
    });
  }
  const rows = await prisma.commission.findMany({
    where: { partnerId },
    include: { order: true },
    orderBy: { createdAt: "asc" },
  });
  const csv = toCsv(
    ["createdAt", "order", "discountCode", "type", "status", "cents", "test"],
    rows.map((row) => [
      row.createdAt.toISOString(),
      row.order.number,
      row.order.discountCode,
      row.entryType,
      row.status,
      row.entryType === "reversal" ? -row.amountCents : row.amountCents,
      row.order.isTest ? "yes" : "no",
    ]),
  );
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="commission-ledger.csv"',
    },
  });
}
