// Usage: node validate.js examples/feed-page.json
import { readFileSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import Ajv from 'ajv/dist/2020.js';

const dir = new URL('./schemas/', import.meta.url);
const ajv = new Ajv({ allErrors: true, allowUnionTypes: true });
for (const f of readdirSync(dir)) ajv.addSchema(JSON.parse(readFileSync(new URL(f, dir))));
export const validate = ajv.getSchema('https://github.com/orbistats/sports-data-schemas/schemas/feed-page.schema.json');

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const ok = validate(JSON.parse(readFileSync(process.argv[2])));
  console.log(ok ? 'valid' : validate.errors);
  process.exitCode = ok ? 0 : 1;
}
