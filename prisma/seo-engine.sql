-- SEO Engine tables (src/seo-engine). Safe to run more than once. Adds new tables only;
-- no existing shop table is read, changed or removed. Undo: prisma/seo-engine-rollback.sql.

CREATE TABLE IF NOT EXISTS "SeoPage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "key" TEXT NOT NULL,
    "citySlug" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "topic" TEXT NOT NULL DEFAULT '',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "SeoTranslation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "pageId" TEXT NOT NULL,
    "locale" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'draft',
    "title" TEXT NOT NULL,
    "metaTitle" TEXT NOT NULL DEFAULT '',
    "metaDescription" TEXT NOT NULL DEFAULT '',
    "draft" JSONB NOT NULL,
    "live" JSONB,
    "liveSlug" TEXT,
    "dirty" BOOLEAN NOT NULL DEFAULT false,
    "replacesPath" TEXT NOT NULL DEFAULT '',
    "reviewBy" TEXT NOT NULL DEFAULT '',
    "signature" TEXT NOT NULL DEFAULT '',
    "quality" JSONB,
    "errorCount" INTEGER NOT NULL DEFAULT 0,
    "warningCount" INTEGER NOT NULL DEFAULT 0,
    "importId" TEXT,
    "publishedAt" DATETIME,
    "liveUpdatedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SeoTranslation_pageId_fkey" FOREIGN KEY ("pageId") REFERENCES "SeoPage" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "SeoRevision" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "translationId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "action" TEXT NOT NULL,
    "note" TEXT NOT NULL DEFAULT '',
    "status" TEXT NOT NULL,
    "document" JSONB NOT NULL,
    "importId" TEXT,
    CONSTRAINT "SeoRevision_translationId_fkey" FOREIGN KEY ("translationId") REFERENCES "SeoTranslation" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "SeoSlugHistory" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "locale" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "translationId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "SeoImport" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "packageId" TEXT NOT NULL,
    "citySlug" TEXT NOT NULL,
    "filename" TEXT NOT NULL DEFAULT '',
    "status" TEXT NOT NULL,
    "summary" JSONB NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "rolledBackAt" DATETIME
);

CREATE TABLE IF NOT EXISTS "SeoImage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "citySlug" TEXT NOT NULL,
    "ref" TEXT NOT NULL,
    "files" JSONB NOT NULL,
    "width" INTEGER NOT NULL,
    "height" INTEGER NOT NULL,
    "bytes" INTEGER NOT NULL,
    "credit" TEXT NOT NULL DEFAULT '',
    "license" TEXT NOT NULL DEFAULT '',
    "licenseUrl" TEXT NOT NULL DEFAULT '',
    "sourceUrl" TEXT NOT NULL DEFAULT '',
    "importId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "SeoMetric" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "day" TEXT NOT NULL,
    "guide" TEXT NOT NULL,
    "locale" TEXT NOT NULL,
    "event" TEXT NOT NULL,
    "channel" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS "SeoConversion" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "orderNumber" TEXT NOT NULL,
    "guide" TEXT NOT NULL,
    "locale" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "channel" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX IF NOT EXISTS "SeoPage_key_key" ON "SeoPage"("key");

CREATE INDEX IF NOT EXISTS "SeoPage_citySlug_idx" ON "SeoPage"("citySlug");

CREATE INDEX IF NOT EXISTS "SeoTranslation_locale_liveSlug_idx" ON "SeoTranslation"("locale", "liveSlug");

CREATE INDEX IF NOT EXISTS "SeoTranslation_importId_idx" ON "SeoTranslation"("importId");

CREATE UNIQUE INDEX IF NOT EXISTS "SeoTranslation_pageId_locale_key" ON "SeoTranslation"("pageId", "locale");

CREATE UNIQUE INDEX IF NOT EXISTS "SeoTranslation_locale_slug_key" ON "SeoTranslation"("locale", "slug");

CREATE INDEX IF NOT EXISTS "SeoRevision_translationId_createdAt_idx" ON "SeoRevision"("translationId", "createdAt");

CREATE UNIQUE INDEX IF NOT EXISTS "SeoSlugHistory_locale_slug_key" ON "SeoSlugHistory"("locale", "slug");

CREATE UNIQUE INDEX IF NOT EXISTS "SeoImage_citySlug_ref_key" ON "SeoImage"("citySlug", "ref");

CREATE UNIQUE INDEX IF NOT EXISTS "SeoMetric_day_guide_locale_event_channel_key" ON "SeoMetric"("day", "guide", "locale", "event", "channel");

CREATE INDEX IF NOT EXISTS "SeoConversion_guide_idx" ON "SeoConversion"("guide");

CREATE UNIQUE INDEX IF NOT EXISTS "SeoConversion_orderNumber_guide_locale_key" ON "SeoConversion"("orderNumber", "guide", "locale");

