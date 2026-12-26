-- Idempotent D1 / SQLite table for the Bruges 3-stop teaser signups.
-- Safe to run more than once. Does not touch existing shop tables.

CREATE TABLE IF NOT EXISTS "teaser_signups" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "lang" TEXT NOT NULL,
    "city" TEXT NOT NULL DEFAULT 'bruges',
    "unsubscribe_token" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "mail1_sent_at" DATETIME,
    "followup_sent_at" DATETIME,
    "unsubscribed_at" DATETIME,
    "utm_source" TEXT,
    "utm_medium" TEXT,
    "utm_campaign" TEXT,
    "utm_content" TEXT
);

CREATE UNIQUE INDEX IF NOT EXISTS "teaser_signups_unsubscribe_token_key" ON "teaser_signups"("unsubscribe_token");
CREATE UNIQUE INDEX IF NOT EXISTS "teaser_signups_email_city_key" ON "teaser_signups"("email", "city");
CREATE INDEX IF NOT EXISTS "teaser_signups_created_at_idx" ON "teaser_signups"("created_at");
