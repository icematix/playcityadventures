-- Removes the SEO Engine tables and nothing else. Only needed for a full removal:
-- switching the feature flag off already takes the whole module offline and keeps its content.
-- Export the guides first (admin → SEO & Travel Guides → Import → Export).
DROP TABLE IF EXISTS "SeoRevision";
DROP TABLE IF EXISTS "SeoTranslation";
DROP TABLE IF EXISTS "SeoPage";
DROP TABLE IF EXISTS "SeoSlugHistory";
DROP TABLE IF EXISTS "SeoImport";
DROP TABLE IF EXISTS "SeoImage";
DROP TABLE IF EXISTS "SeoMetric";
DROP TABLE IF EXISTS "SeoConversion";
