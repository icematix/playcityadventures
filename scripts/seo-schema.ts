/** Writes docs/seo-engine/SEO_ENGINE_SCHEMA_V1.json from src/seo-engine/schema.ts. */
import { writeFileSync } from "node:fs";
import { schemaFile } from "../src/seo-engine/schema-file";

writeFileSync("docs/seo-engine/SEO_ENGINE_SCHEMA_V1.json", schemaFile());
console.log("docs/seo-engine/SEO_ENGINE_SCHEMA_V1.json written");
