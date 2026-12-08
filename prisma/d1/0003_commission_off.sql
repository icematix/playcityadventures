-- Commission is off until an admin sets a rate. Run once on a D1 database
-- created before commissionEnabled existed.

ALTER TABLE "Partner" ADD COLUMN "commissionEnabled" INTEGER NOT NULL DEFAULT 0;

UPDATE "Partner" SET "commissionBps" = 0, "commissionEnabled" = 0;
