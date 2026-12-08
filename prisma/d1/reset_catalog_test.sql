-- Test database city-adventures-test only. Clears catalog rows before a re-seed.
-- Do not run this against the production database.
PRAGMA foreign_keys = OFF;
DELETE FROM "CollectionItem";
DELETE FROM "CollectionTranslation";
DELETE FROM "Collection";
DELETE FROM "ProductFile";
DELETE FROM "ProductTranslation";
DELETE FROM "EtsyListing";
DELETE FROM "Product";
DELETE FROM "DestinationTranslation";
DELETE FROM "Destination";
DELETE FROM "Property";
DELETE FROM "Partner";
DELETE FROM "Sequence";
PRAGMA foreign_keys = ON;
