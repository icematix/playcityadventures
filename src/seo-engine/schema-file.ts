import { toJsonSchema } from "./json-schema";
import { blockSchema, packageSchema, packageTranslationSchema, SCHEMA_VERSION, sectionSchema } from "./schema";

/** The contents of docs/seo-engine/SEO_ENGINE_SCHEMA_V1.json. */
export function schemaFile(): string {
  const schema = {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    title: `City Adventures travel guide package ${SCHEMA_VERSION}`,
    description:
      "One package holds the guides of one city. Text is plain text with **bold**, *italic*, [link](address) and {{price:product-slug}}; HTML is refused. seasonal-guide and special-interest need a topic, the other types must not have one.",
    ...toJsonSchema(packageSchema, { translation: packageTranslationSchema, section: sectionSchema, block: blockSchema }),
  };
  return `${JSON.stringify(schema, null, 2)}\n`;
}
