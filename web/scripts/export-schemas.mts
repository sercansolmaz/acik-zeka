// Writes ../data/schemas/*.schema.json from the Zod schemas (single source of truth).
// Run: npm run schemas   (CI fails if the committed files differ)
import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { schemasForExport } from "../src/lib/schemas.ts";

const outDir = path.resolve(import.meta.dirname, "../../data/schemas");
fs.mkdirSync(outDir, { recursive: true });
for (const [name, schema] of Object.entries(schemasForExport)) {
  const json = z.toJSONSchema(schema, { target: "draft-2020-12", unrepresentable: "any", io: "input" });
  const file = path.join(outDir, `${name}.schema.json`);
  fs.writeFileSync(file, JSON.stringify({ $id: `urn:acik-zeka:schema:${name}`, ...json }, null, 2) + "\n");
  console.log(`wrote data/schemas/${name}.schema.json`);
}
