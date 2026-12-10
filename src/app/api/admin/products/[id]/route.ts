import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { assertSameOrigin } from "@/lib/rate-limit";
import { isAdmin } from "@/lib/session";

const schema = z
  .object({
    published: z.boolean().optional(),
    priceGrossBeCents: z.number().int().min(100).max(100000).optional(),
  })
  .refine((body) => body.published !== undefined || body.priceGrossBeCents !== undefined);

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    assertSameOrigin(request);
    if (!(await isAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    const { id } = await context.params;
    const parsed = schema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const product = await prisma.product.update({ where: { id }, data: parsed.data, select: { published: true, priceGrossBeCents: true } });
    console.log("admin_product_changed", { id, ...parsed.data });
    return NextResponse.json(product);
  } catch {
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
