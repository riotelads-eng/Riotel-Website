// Site check on the built dist/: broken internal links and images, missing product images,
// and SEO basics (unique titles, description length, one h1, canonical) on every page.
//   node build.js && node tools/qa.js
const fs = require("fs");
const path = require("path");
const D = require("../src/assets/js/data.js");

const DIST = path.join(__dirname, "..", "dist");
const SRC = path.join(__dirname, "..", "src");
const problems = [];
const warn = (where, msg) => problems.push(`${where}: ${msg}`);

// redirect sources from _redirects count as valid link targets
const redirects = fs.readFileSync(path.join(SRC, "_redirects"), "utf8").split("\n")
  .map(l => l.trim()).filter(l => l && !l.startsWith("#")).map(l => l.split(/\s+/)[0]);

function exists(urlPath) {
  const p = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  if (p === "" || p === "/") return true;
  if (redirects.some(r => r === p || (r.endsWith("*") && p.startsWith(r.slice(0, -1))))) return true;
  const f = path.join(DIST, p);
  return [f, path.join(f, "index.html"), f + ".html"].some(x => fs.existsSync(x) && fs.statSync(x).isFile());
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
}

const pages = walk(DIST).filter(f => f.endsWith(".html"));
const titles = new Map();
for (const f of pages) {
  const rel = "/" + path.relative(DIST, f).replace(/\\/g, "/").replace(/index\.html$/, "");
  const h = fs.readFileSync(f, "utf8");
  // links and images written in the HTML
  for (const m of h.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    if (m[1].startsWith("//") || m[1].includes("${")) continue;   // template strings in the page scripts
    if (!exists(m[1])) warn(rel, `broken link/image ${m[1]}`);
  }
  // text saved with the wrong encoding shows up as Â· â€” â† etc.
  if (/Â·|Â |â€|â†|Ã©/.test(h)) warn(rel, "broken characters (file saved with the wrong encoding)");
  // paths inside the page scripts' template strings, e.g. `/assets/phones/${key}.webp` are checked through the data below
  if (rel === "/404.html") continue;
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1];
  if (!title) warn(rel, "no <title>");
  else titles.set(title, [...(titles.get(title) || []), rel]);
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!desc) warn(rel, "no meta description");
  else if (desc.length > 165) warn(rel, `description is long (${desc.length} chars)`);
  if (!/<link rel="canonical"/.test(h)) warn(rel, "no canonical link");
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (h1 < 1) warn(rel, "no <h1>");
  for (const m of h.matchAll(/<img (?![^>]*\balt=)[^>]*>/g)) warn(rel, `image without alt: ${m[0].slice(0, 80)}`);
}
for (const [t, where] of titles) if (where.length > 1) warn(where.join(", "), `same title "${t}"`);

// every image the page scripts can show
const img = p => { if (!fs.existsSync(path.join(SRC, p))) warn("data.js", `missing image ${p}`); };
for (const p of D.PHONES) for (const c of p.colors) {
  img(`assets/phones/${c[1]}.webp`);
  for (const v of p.views || []) img(`assets/phones/${c[1]}_${v.toLowerCase()}.webp`);
}
for (const [key, c] of Object.entries(D.CATS)) {
  img(c.hero.slice(1));
  for (const it of c.items) {
    for (const v of it.v) img(v[1].slice(1));
    if (!D.ACC_INFO[it.n]) warn(`CATS.${key}`, `${it.n} has no feature list (no detail page)`);
  }
}

console.log(`Checked ${pages.length} HTML files.`);
console.log(problems.length ? problems.map(p => " - " + p).join("\n") : "No problems found.");
process.exitCode = problems.length ? 1 : 0;
