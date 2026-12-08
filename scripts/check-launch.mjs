import fs from 'node:fs';
import assert from 'node:assert/strict';
const root = new URL('../dist/',import.meta.url);
const titles = new Set();
for(const [file,route] of [['index.html','/'],['privacy.html','/privacy'],['404.html',null]]) {
 const html=fs.readFileSync(new URL(file,root),'utf8');
 const title=html.match(/<title>(.*?)<\/title>/s)?.[1];
 assert.ok(title && !titles.has(title),`${file}: title`);titles.add(title);
 assert.equal((html.match(/<h1\b/g)||[]).length,1,`${file}: one H1`);
 assert.match(html,/<meta name="description" content="[^"]+"/);
 assert.match(html,/<meta property="og:image" content="https:\/\/growththeory.co.in\/assets\//);
 if(route) assert.ok(html.includes(`rel="canonical" href="https://growththeory.co.in${route}"`));
 else assert.match(html,/noindex/);
 for(const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(m[1]);
 for(const m of html.matchAll(/(?:src|href)="(\/(?:assets|modules)\/[^"?#]+)"/g)) assert.ok(fs.existsSync(new URL('.'+m[1],root)),m[1]);
 assert.ok(!html.includes('agenius@email.com'));
 assert.ok(!html.includes('framer.link/ZMdR1Xm'));
}
assert.match(fs.readFileSync(new URL('robots.txt',root),'utf8'),/Sitemap: https:\/\/growththeory.co.in\/sitemap.xml/);
assert.equal((fs.readFileSync(new URL('sitemap.xml',root),'utf8').match(/<loc>/g)||[]).length,2);
console.log('Launch checks passed: titles, H1s, descriptions, canonical/social URLs, schema, referenced assets, contact links, robots and sitemap.');
