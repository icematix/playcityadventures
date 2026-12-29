/** Small zod → JSON Schema converter: only the kinds that schema.ts uses. Anything else throws, so nothing is left out silently. */
import type { ZodTypeAny } from "zod";

type Json = Record<string, unknown>;

/** `named` types are written once under $defs and referred to, so six languages do not repeat the same text. */
export function toJsonSchema(root: ZodTypeAny, named: Record<string, ZodTypeAny> = {}): Json {
  const names = new Map(Object.entries(named).map(([name, type]) => [type, name]));
  const convert = (type: ZodTypeAny): Json => {
    const name = names.get(type);
    return name ? { $ref: `#/$defs/${name}` } : body(type, convert);
  };
  const defs = Object.fromEntries(Object.entries(named).map(([name, type]) => [name, body(type, convert)]));
  return { ...body(root, convert), ...(Object.keys(defs).length > 0 ? { $defs: defs } : {}) };
}

function body(type: ZodTypeAny, convert: (type: ZodTypeAny) => Json): Json {
  const def = type._def;
  const described = (value: Json): Json => (type.description ? { ...value, description: type.description } : value);
  switch (def.typeName) {
    case "ZodObject": {
      const shape = (type as unknown as { shape: Record<string, ZodTypeAny> }).shape;
      const required = Object.keys(shape).filter((key) => !shape[key].isOptional());
      return described({
        type: "object",
        properties: Object.fromEntries(Object.entries(shape).map(([key, value]) => [key, convert(value)])),
        ...(required.length > 0 ? { required } : {}),
        additionalProperties: def.unknownKeys !== "strict",
      });
    }
    case "ZodArray":
      return described({
        type: "array",
        items: convert(def.type),
        ...(def.minLength ? { minItems: def.minLength.value } : {}),
        ...(def.maxLength ? { maxItems: def.maxLength.value } : {}),
      });
    case "ZodRecord":
      return described({ type: "object", additionalProperties: convert(def.valueType) });
    case "ZodString": {
      const out: Json = { type: "string" };
      for (const check of def.checks) {
        if (check.kind === "min") out.minLength = check.value;
        else if (check.kind === "max") out.maxLength = check.value;
        else if (check.kind === "regex") out.pattern = check.regex.source;
        else if (check.kind === "url") Object.assign(out, { format: "uri", pattern: "^https://" });
        else if (check.kind !== "trim") throw new Error(`string check ${check.kind}`);
      }
      return described(out);
    }
    case "ZodNumber": {
      const out: Json = { type: "number" };
      for (const check of def.checks) {
        if (check.kind === "min") out[check.inclusive ? "minimum" : "exclusiveMinimum"] = check.value;
        else if (check.kind === "max") out[check.inclusive ? "maximum" : "exclusiveMaximum"] = check.value;
        else if (check.kind === "int") out.type = "integer";
        else throw new Error(`number check ${check.kind}`);
      }
      return described(out);
    }
    case "ZodBoolean":
      return described({ type: "boolean" });
    case "ZodLiteral":
      return described({ const: def.value });
    case "ZodEnum":
      return described({ type: "string", enum: def.values });
    case "ZodUnion":
      return described({ anyOf: def.options.map((option: ZodTypeAny) => convert(option)) });
    case "ZodDiscriminatedUnion":
      return described({ oneOf: def.options.map((option: ZodTypeAny) => convert(option)) });
    case "ZodOptional":
      return described(convert(def.innerType));
    case "ZodDefault":
      return described({ ...convert(def.innerType), default: def.defaultValue() });
    case "ZodEffects":
      return described(convert(def.schema));
    default:
      throw new Error(`no JSON Schema for ${def.typeName}`);
  }
}
