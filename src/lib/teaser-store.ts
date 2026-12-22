import { prisma } from "./db";
import { randomToken } from "./secrets";
import { sendTeaserMail } from "./teaser-brevo";
import { renderTeaserMail1, renderTeaserMail2 } from "./teaser-mail";
import {
  TEASER_CITY,
  followupIsDue,
  isTeaserLang,
  teaserPdfUrl,
  teaserUnsubscribeUrl,
  type TeaserLang,
} from "./teaser";
import { siteUrl } from "./company";

const CREATE_TABLE = `
CREATE TABLE IF NOT EXISTS "teaser_signups" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "lang" TEXT NOT NULL,
    "city" TEXT NOT NULL DEFAULT 'bruges',
    "unsubscribe_token" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "mail1_sent_at" DATETIME,
    "followup_sent_at" DATETIME,
    "unsubscribed_at" DATETIME
)`;

let tableReady: Promise<void> | null = null;

/** Creates teaser_signups when the D1 migration has not been applied yet. */
export function ensureTeaserTable(): Promise<void> {
  if (!tableReady) {
    tableReady = (async () => {
      await prisma.$executeRawUnsafe(CREATE_TABLE);
      await prisma.$executeRawUnsafe(
        `CREATE UNIQUE INDEX IF NOT EXISTS "teaser_signups_unsubscribe_token_key" ON "teaser_signups"("unsubscribe_token")`,
      );
      await prisma.$executeRawUnsafe(
        `CREATE UNIQUE INDEX IF NOT EXISTS "teaser_signups_email_city_key" ON "teaser_signups"("email", "city")`,
      );
      await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "teaser_signups_created_at_idx" ON "teaser_signups"("created_at")`);
    })().catch((error) => {
      tableReady = null;
      throw error;
    });
  }
  return tableReady;
}

function newId(): string {
  return crypto.randomUUID();
}

export async function upsertTeaserSignup(input: { email: string; lang: TeaserLang }): Promise<{
  id: string;
  email: string;
  lang: TeaserLang;
  unsubscribeToken: string;
}> {
  await ensureTeaserTable();
  const email = input.email.trim().toLowerCase();
  const existing = await prisma.teaserSignup.findUnique({
    where: { email_city: { email, city: TEASER_CITY } },
  });

  if (existing) {
    const updated = await prisma.teaserSignup.update({
      where: { id: existing.id },
      data: {
        lang: input.lang,
        unsubscribedAt: null,
      },
    });
    return {
      id: updated.id,
      email: updated.email,
      lang: isTeaserLang(updated.lang) ? updated.lang : input.lang,
      unsubscribeToken: updated.unsubscribeToken,
    };
  }

  const created = await prisma.teaserSignup.create({
    data: {
      id: newId(),
      email,
      lang: input.lang,
      city: TEASER_CITY,
      unsubscribeToken: randomToken(24),
    },
  });
  return {
    id: created.id,
    email: created.email,
    lang: input.lang,
    unsubscribeToken: created.unsubscribeToken,
  };
}

export async function sendTeaserMail1(signup: {
  id: string;
  email: string;
  lang: TeaserLang;
  unsubscribeToken: string;
}): Promise<boolean> {
  const pdfUrl = teaserPdfUrl(signup.lang);
  const unsubscribeUrl = teaserUnsubscribeUrl(signup.unsubscribeToken, siteUrl());
  const result = await sendTeaserMail({
    to: signup.email,
    mail: renderTeaserMail1(signup.lang, pdfUrl, unsubscribeUrl),
    unsubscribeUrl,
    idempotencyKey: `teaser-mail1-${signup.id}-${signup.lang}`,
  });
  if (result.sent) {
    await prisma.teaserSignup.update({
      where: { id: signup.id },
      data: { mail1SentAt: new Date() },
    });
  }
  return result.sent;
}

export async function unsubscribeTeaser(token: string): Promise<{ lang: TeaserLang } | null> {
  if (!token || token.length < 8 || token.length > 200) return null;
  await ensureTeaserTable();
  const row = await prisma.teaserSignup.findUnique({ where: { unsubscribeToken: token } });
  if (!row) return null;
  if (!row.unsubscribedAt) {
    await prisma.teaserSignup.update({
      where: { id: row.id },
      data: { unsubscribedAt: new Date() },
    });
  }
  return { lang: isTeaserLang(row.lang) ? row.lang : "en" };
}

export async function sendDueTeaserFollowups(now: Date = new Date()): Promise<{ due: number; sent: number; skipped: number }> {
  await ensureTeaserTable();
  const cutoff = new Date(now.getTime() - 48 * 60 * 60 * 1000);
  const rows = await prisma.teaserSignup.findMany({
    where: {
      createdAt: { lte: cutoff },
      followupSentAt: null,
      unsubscribedAt: null,
    },
    take: 100,
    orderBy: { createdAt: "asc" },
  });

  let sent = 0;
  let skipped = 0;
  for (const row of rows) {
    if (!followupIsDue(row.createdAt, now) || !isTeaserLang(row.lang)) {
      skipped += 1;
      continue;
    }
    const unsubscribeUrl = teaserUnsubscribeUrl(row.unsubscribeToken, siteUrl());
    const result = await sendTeaserMail({
      to: row.email,
      mail: renderTeaserMail2(row.lang, unsubscribeUrl),
      unsubscribeUrl,
      idempotencyKey: `teaser-mail2-${row.id}`,
    });
    if (!result.sent) {
      skipped += 1;
      continue;
    }
    await prisma.teaserSignup.update({
      where: { id: row.id },
      data: { followupSentAt: new Date() },
    });
    sent += 1;
  }

  return { due: rows.length, sent, skipped };
}
