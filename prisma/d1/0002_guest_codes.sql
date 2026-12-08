-- Guest discount codes. Safe to run once on a D1 database created before this column existed.
-- D1 rejects the statement if the column is already there.

ALTER TABLE "Partner" ADD COLUMN "guestCode" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Partner" ADD COLUMN "guestDiscountBps" INTEGER NOT NULL DEFAULT 1500;
ALTER TABLE "Partner" ADD COLUMN "guestCodeActive" INTEGER NOT NULL DEFAULT 1;

UPDATE "Partner"
SET "guestCode" = 'GUEST-' || upper(substr(replace("id", '-', ''), 1, 10))
WHERE "guestCode" = '';

CREATE UNIQUE INDEX "Partner_guestCode_key" ON "Partner"("guestCode");

ALTER TABLE "Order" ADD COLUMN "discountCode" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Order" ADD COLUMN "discountBps" INTEGER NOT NULL DEFAULT 0;

CREATE INDEX "Order_discountCode_idx" ON "Order"("discountCode");
