import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../',import.meta.url));
const manifest = JSON.parse(fs.readFileSync(path.join(root,'asset-manifest.json'),'utf8'));
assert.equal(manifest.failed.length,0,'Some source assets were not downloaded');
for (const rel of Object.values(manifest.assets)) {
  const file = path.join(root,'dist',rel);
  assert.ok(fs.existsSync(file) && fs.statSync(file).size > 0,`Missing asset: ${rel}`);
  if (rel.endsWith('.mjs')) {
    const source = fs.readFileSync(file,'utf8');
    for (const match of source.matchAll(/["'`](\.\/[^"'`\s]+\.mjs)["'`]/g)) {
      assert.ok(fs.existsSync(path.resolve(path.dirname(file),match[1])),`Missing module import: ${match[1]}`);
    }
  }
}
const page = fs.readFileSync(path.join(root,'dist/index.html'),'utf8');
for (const id of ['hero','services','benefits','projects','process','reviews','pricing','about','faq']) assert.ok(page.includes(`id="${id}"`),`Missing section ${id}`);
console.log(`Verified ${Object.keys(manifest.assets).length} local assets, module dependencies, and all main sections.`);
