-- One accrual per order, so a retried payment webhook cannot insert a second one.
-- Reversals are separate rows and are not covered by this index.
-- A full schema export from Prisma does not include this partial index. Apply it
-- on every D1 database, including one created from prisma/d1/schema.sql.

CREATE UNIQUE INDEX IF NOT EXISTS "Commission_one_accrual_per_order"
ON "Commission" ("orderId")
WHERE "entryType" = 'accrual';
