import { NextResponse } from "next/server";
import { z } from "zod";
import { assertSameOrigin } from "@/lib/rate-limit";
import { isAdmin } from "@/lib/session";
import { seoEngineEnabled } from "@/seo-engine/flag";
import { checkLinks } from "@/seo-engine/link-check";
import { GUIDE_LOCALES } from "@/seo-engine/locales";
import { PAGE_TYPES, STATUSES } from "@/seo-engine/page-types";
import { applyImport, importContext, planImport, rollbackImport } from "@/seo-engine/import-store";
import { createTranslation, deleteTranslation, getTranslation, GuideError, publish, readDocument, recheck, restoreRevision, saveDraft, setStatus, unpublish } from "@/seo-engine/store";
import { starterDocument } from "@/seo-engine/starter";

const MAX_BODY = 3_500_000;
const id = z.string().min(5).max(60);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(60);
const schema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("create"), citySlug: slug, type: z.enum(PAGE_TYPES), topic: z.union([z.literal(""), slug]), locale: z.enum(GUIDE_LOCALES), slug, h1: z.string().trim().min(3).max(110) }),
  z.object({ action: z.literal("save"), id, document: z.unknown(), expected: z.string().max(40) }),
  z.object({ action: z.literal("status"), id, status: z.enum(STATUSES) }),
  z.object({ action: z.literal("publish"), id }),
  z.object({ action: z.literal("unpublish"), id }),
  z.object({ action: z.literal("delete"), id }),
  z.object({ action: z.literal("restore"), id, revisionId: id }),
  z.object({ action: z.literal("recheck"), id }),
  z.object({ action: z.literal("links"), id }),
  z.object({ action: z.literal("import-context"), citySlug: slug }),
  z.object({ action: z.literal("import-plan"), package: z.unknown(), uploaded: z.array(z.string().max(60)).max(80), together: z.array(z.object({ key: z.string().max(200), locale: z.string().max(2), slug: z.string().max(60) })).max(80) }),
  z.object({ action: z.literal("import-apply"), package: z.unknown(), overwrite: z.array(z.string().max(200)).max(80), filename: z.string().max(200), importId: id.optional() }),
  z.object({ action: z.literal("import-rollback"), importId: id }),
]);

async function run(body: z.infer<typeof schema>): Promise<unknown> {
  switch (body.action) {
    case "create":
      return { id: await createTranslation({ ...body, document: starterDocument(body), action: "create" }) };
    case "save":
      return saveDraft(body.id, body.document, { expected: body.expected });
    case "status":
      return setStatus(body.id, body.status);
    case "publish":
      return publish(body.id);
    case "unpublish":
      return unpublish(body.id);
    case "delete":
      return deleteTranslation(body.id);
    case "restore":
      return restoreRevision(body.id, body.revisionId);
    case "recheck":
    case "links": {
      const row = await getTranslation(body.id);
      if (!row) throw new GuideError("not_found", 404);
      if (body.action === "recheck") return { issues: await recheck(row) };
      const doc = readDocument(row.draft);
      return doc ? checkLinks(doc) : { checked: 0, broken: [] };
    }
    case "import-context":
      return importContext(body.citySlug);
    case "import-plan":
      return planImport(body.package, body.uploaded, body.together);
    case "import-apply":
      return applyImport(body.package, body);
    case "import-rollback":
      return rollbackImport(body.importId);
  }
}

export async function POST(request: Request) {
  try {
    if (!seoEngineEnabled()) return NextResponse.json({ error: "not_found" }, { status: 404 });
    assertSameOrigin(request);
    if (!(await isAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY) return NextResponse.json({ error: "too_large" }, { status: 413 });
    const raw = await request.text();
    if (raw.length > MAX_BODY) return NextResponse.json({ error: "too_large" }, { status: 413 });
    let json: unknown = null;
    try {
      json = JSON.parse(raw);
    } catch {
      /* handled as a validation problem */
    }
    const parsed = schema.safeParse(json);
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const result = await run(parsed.data);
    if (!["import-context", "import-plan", "recheck", "links"].includes(parsed.data.action)) {
      console.log("admin_guide", { action: parsed.data.action, id: "id" in parsed.data ? parsed.data.id : undefined });
    }
    return NextResponse.json(result ?? { ok: true });
  } catch (error) {
    if (error instanceof GuideError) return NextResponse.json({ error: error.code, details: error.details }, { status: error.status });
    console.error("admin_guide_failed", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
