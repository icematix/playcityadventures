import { NextResponse } from "next/server";
import { TEASER_LANDING, TEASER_PATH, type TeaserLang } from "@/lib/teaser";
import { unsubscribeTeaser } from "@/lib/teaser-store";

function confirmationHtml(lang: TeaserLang, ok: boolean): string {
  const copy = TEASER_LANDING[lang];
  const title = ok ? copy.unsubscribedTitle : copy.invalidToken;
  const lead = ok ? copy.unsubscribedLead : "";
  const home = `/${lang}${TEASER_PATH[lang]}`;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title} · City Adventures</title>
  <style>
    body { margin: 0; background: #faf9f5; color: #242824; font-family: Inter, Segoe UI, Helvetica, Arial, sans-serif; }
    main { max-width: 36rem; margin: 0 auto; padding: 4rem 1.25rem; }
    h1 { font-size: 2rem; line-height: 1.2; color: #10241d; }
    p { line-height: 1.7; color: rgba(36,40,36,.75); }
    a { color: #203d32; font-weight: 600; }
  </style>
</head>
<body>
  <main>
    <h1>${title}</h1>
    ${lead ? `<p>${lead}</p>` : ""}
    <p><a href="${home}">City Adventures</a></p>
  </main>
</body>
</html>`;
}

async function handle(request: Request): Promise<Response> {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  try {
    const result = await unsubscribeTeaser(token);
    const lang = result?.lang ?? "en";
    const html = confirmationHtml(lang, Boolean(result));
    return new NextResponse(html, {
      status: result ? 200 : 400,
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
    });
  } catch (error) {
    console.error("teaser_unsubscribe_failed", String(error));
    return new NextResponse(confirmationHtml("en", false), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
    });
  }
}

export async function GET(request: Request) {
  return handle(request);
}

/** RFC 8058 one-click unsubscribe from mailbox providers. */
export async function POST(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  try {
    const result = await unsubscribeTeaser(token);
    if (!result) return NextResponse.json({ ok: false }, { status: 400 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("teaser_unsubscribe_failed", String(error));
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
