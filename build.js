// Builds the finished website into dist/ from src/:
//   - one real HTML page per address (home, /products/<category>/, /products/<category>/<model>/),
//     each with its own title, description, canonical link, social preview tags and structured data,
//     and the product's text already in the HTML, so Google and WhatsApp/Facebook previews see it;
//   - sitemap.xml, robots.txt, 404.html, the policy pages and all assets.
// The pages share one design (src/index.html) and one product list (src/assets/js/data.js).
//
//   node build.js                     → test build: every page says "noindex" (keeps previews out of Google)
//   ALLOW_INDEX=true node build.js    → live build for riotel.in (set ALLOW_INDEX=true in Netlify on launch day)
const fs = require("fs");
const path = require("path");
const D = require("./src/assets/js/data.js");

const SRC = path.join(__dirname, "src");
// the site is written to dist.tmp first and swapped in at the end, so a local server showing dist/
// never serves a half-empty folder while a build runs
const FINAL = path.join(__dirname, "dist");
const OUT = path.join(__dirname, "dist.tmp");
// Netlify sets URL to the site's main address (the test .netlify.app address now, https://riotel.in once
// the domain is added), so canonical links and preview images always point at the site being served.
const SITE_URL = (process.env.SITE_URL || process.env.URL || D.SITE.url).replace(/\/+$/, "");
const ALLOW_INDEX = process.env.ALLOW_INDEX === "true";
// copyright year in footers: the year of the build (every push rebuilds, so it moves on by itself)
const YEAR = new Date().getFullYear();

const COMPANY = {
  name: "Riotel",
  legalName: "Scomt India Private Limited",
  phone: "+91-8929224422",
  email: "info@riotel.in",
  street: "D-47, Sector-80",
  city: "Noida",
  region: "Uttar Pradesh",
  postal: "201305",
  sameAs: ["https://www.facebook.com/riotelindia/", "https://www.instagram.com/riotelindia/"],
};

// ---------- helpers ----------
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = p => SITE_URL + p;
const clip = (s, n = 158) => {
  s = s.replace(/\s+/g, " ").trim();
  if (s.length <= n) return s;
  const cut = s.slice(0, n - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:·\s-]+$/, "") + "…";
};
// the 1.77" display is on nearly every phone, so it is never used as a selling point in texts
const notBasic = ([v, l]) => !/1\.77/.test(v + l);
const listJoin = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
function write(rel, content) {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
}
function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, e.name), b = path.join(to, e.name);
    if (e.isDirectory()) copyDir(a, b); else fs.copyFileSync(a, b);
  }
}
// first image of a product (used for previews and structured data)
const phoneImg = p => `/assets/phones/${p.colors[0][1]}.webp`;
const accImg = it => it.v[0][1];
// social preview image made by tools/make_og.py (JPG: WhatsApp does not reliably show WebP previews)
const ogImg = (slug, fallback) => {
  if (fs.existsSync(path.join(SRC, `assets/og/${slug}.jpg`))) return `/assets/og/${slug}.jpg`;
  console.warn(`  no preview image for "${slug}" (run python tools/make_og.py)`);
  return fallback;
};

// ---------- page list ----------
const pages = [];
const crumbs = (...items) => [["Home", "/"], ...items];

pages.push({
  path: "/", title: D.SITE.homeTitle,
  desc: `Riotel makes reliable keypad phones and mobile accessories for India: ${D.PHONES.length} phones, fast chargers, data cables, earbuds, neckbands and speakers. Become a dealer.`,
  og: ogImg("home", "/assets/hero_phone.webp"),
  home: true,
});

pages.push({
  path: "/products/phones/", title: "Keypad Phones" + D.SITE.titleSuffix,
  desc: `Explore ${D.PHONES.length} Riotel keypad phones with up to 2500 mAh batteries, Voice Talk, big music speakers, bright torches and Hindi keypads.`,
  og: ogImg("phones", "/assets/hero_phone.webp"),
  crumbs: crumbs(["Keypad Phones", "/products/phones/"]),
  list: D.PHONES.map(p => [p.name, D.phonePath(p)]),
});

for (const [key, c] of Object.entries(D.CATS)) {
  const items = c.items;
  pages.push({
    path: D.catPath(key), title: c.title + D.SITE.titleSuffix,
    desc: clip(`Riotel ${c.title.toLowerCase()}: ${c.lead} ${items.length} model${items.length > 1 ? "s" : ""}: ${items.map(i => i.n).join(", ")}.`),
    og: ogImg(D.CAT_SLUG[key], c.hero),
    crumbs: crumbs([c.title, D.catPath(key)]),
    cat: { key, c },
    list: items.filter(it => D.ACC_INFO[it.n]).map(it => [it.n, D.accPath(key, it)]),
  });
  for (const it of items) {
    const info = D.ACC_INFO[it.n];
    if (!info) continue;
    const feats = info.specs.map(s => s[0]);
    const variants = it.v.map(v => v[0]).filter(Boolean);
    pages.push({
      path: D.accPath(key, it), title: `${it.n} ${c.one}${D.SITE.titleSuffix}`,
      desc: clip(`Riotel ${it.n} ${c.one.toLowerCase()}${variants.length > 1 ? ` (${variants.join(", ")})` : ""}: ${listJoin(feats)}. ${info.extras.join(", ")}.`),
      og: ogImg(`${D.CAT_SLUG[key]}-${D.slugOf(it.n)}`, accImg(it)),
      crumbs: crumbs([c.title, D.catPath(key)], [it.n, D.accPath(key, it)]),
      product: { name: it.n, kind: c.one, group: c.title, special: "", specs: info.specs, extras: info.extras, long: true,
                 img: accImg(it), images: it.v.map(v => v[1]), category: c.title },
    });
  }
}

for (const p of D.PHONES) {
  const sp = (p.specs || []).filter(notBasic).map(([v, l]) => `${v} ${l}`);
  pages.push({
    path: D.phonePath(p), title: `${p.name} Keypad Phone${D.SITE.titleSuffix}`,
    desc: clip(`Riotel ${p.name} keypad phone${p.special ? ` with ${p.special}` : ""}: ${listJoin(sp)}. Available in ${listJoin(p.colors.map(c => c[0]))}. Contact us for dealer availability.`),
    og: ogImg(`phone-${D.slugOf(p.name)}`, phoneImg(p)),
    crumbs: crumbs(["Keypad Phones", "/products/phones/"], [p.name, D.phonePath(p)]),
    product: { name: p.name, kind: "Feature Phone", group: "Phones", special: p.special, specs: p.specs, extras: p.extras,
               img: phoneImg(p), images: p.colors.map(c => `/assets/phones/${c[1]}.webp`), category: "Keypad Phones", word: true },
  });
}

// ---------- head tags ----------
function jsonLd(obj) { return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`; }

const ORG = {
  "@context": "https://schema.org", "@type": "Organization", "@id": SITE_URL + "/#org",
  name: COMPANY.name, legalName: COMPANY.legalName, url: SITE_URL + "/", logo: abs("/icon-512.png"),
  email: COMPANY.email, telephone: COMPANY.phone, sameAs: COMPANY.sameAs,
  address: { "@type": "PostalAddress", streetAddress: COMPANY.street, addressLocality: COMPANY.city, addressRegion: COMPANY.region, postalCode: COMPANY.postal, addressCountry: "IN" },
  contactPoint: [{ "@type": "ContactPoint", telephone: COMPANY.phone, contactType: "sales", areaServed: "IN", availableLanguage: ["en", "hi"] }],
};

function headFor(pg) {
  const url = abs(pg.path);
  const t = [
    `<title>${esc(pg.title)}</title>`,
    `<meta name="description" content="${esc(pg.desc)}">`,
    `<meta name="robots" content="${ALLOW_INDEX ? "index, follow, max-image-preview:large" : "noindex, nofollow"}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:site_name" content="Riotel">`,
    `<meta property="og:type" content="${pg.product ? "product" : "website"}">`,
    `<meta property="og:title" content="${esc(pg.title)}">`,
    `<meta property="og:description" content="${esc(pg.desc)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${abs(pg.og)}">`,
    ...(pg.og.endsWith(".jpg") ? [`<meta property="og:image:width" content="1200">`, `<meta property="og:image:height" content="630">`] : []),
    `<meta property="og:image:alt" content="${esc(pg.title.replace(D.SITE.titleSuffix, ""))} by Riotel">`,
    `<meta property="og:locale" content="en_IN">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(pg.title)}">`,
    `<meta name="twitter:description" content="${esc(pg.desc)}">`,
    `<meta name="twitter:image" content="${abs(pg.og)}">`,
  ];
  if (pg.home) {
    t.push(jsonLd(ORG));
    t.push(jsonLd({ "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: D.FAQ.map(f => ({ "@type": "Question", name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a.replace(/<[^>]+>/g, "") } })) }));
    t.push(jsonLd({ "@context": "https://schema.org", "@type": "WebSite", name: "Riotel", url: SITE_URL + "/", publisher: { "@id": SITE_URL + "/#org" } }));
  }
  if (pg.crumbs) {
    t.push(jsonLd({ "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: pg.crumbs.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(p) })) }));
  }
  if (pg.list) {
    t.push(jsonLd({ "@context": "https://schema.org", "@type": "ItemList", name: pg.title.replace(D.SITE.titleSuffix, ""),
      itemListElement: pg.list.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, url: abs(p) })) }));
  }
  if (pg.product) {
    const pr = pg.product;
    t.push(jsonLd({
      "@context": "https://schema.org", "@type": "Product",
      name: `Riotel ${pr.name}`, description: pg.desc, category: pr.category,
      image: [...new Set(pr.images)].map(abs), url,
      brand: { "@type": "Brand", name: "Riotel" }, manufacturer: { "@id": SITE_URL + "/#org" },
      additionalProperty: (pr.specs || []).map(([v, l]) => ({ "@type": "PropertyValue", name: pr.long ? v : l, value: pr.long ? l : v })),
    }));
  }
  return t.join("\n");
}

// ---------- page bodies: the product / category text already in the HTML ----------
const TEMPLATE = fs.readFileSync(path.join(SRC, "index.html"), "utf8");

function fill(html, id, inner) {
  // replaces the content of the (empty) element with this id
  const re = new RegExp(`(<([a-z0-9]+)[^>]*id="${id}"[^>]*>)([\\s\\S]*?)(</\\2>)`);
  if (!re.test(html)) throw new Error(`build: #${id} not found in src/index.html`);
  return html.replace(re, (m, open, tag, _old, close) => open + inner + close);
}
const titleH1 = (html, id, text) => html.replace(new RegExp(`<h2 class="p-title" id="${id}"></h2>`),
  `<h1 class="p-title" id="${id}"><span class="line"><span class="w">${esc(text)}</span></span></h1>`);

function productBody(html, pr) {
  html = html.replace('<div class="panel" id="phPanel"', '<div class="panel open" id="phPanel"');
  html = fill(html, "phCrumb", esc(pr.name));
  html = fill(html, "phGroup", esc(pr.group));
  html = fill(html, "phKind", `Riotel · ${esc(pr.kind)}`);
  html = fill(html, "phWord", esc(pr.name.toUpperCase()));
  html = titleH1(html, "phTitle", pr.name);
  html = fill(html, "phSpecial", pr.special ? esc(pr.special) : "");
  html = html.replace('<img id="phImg" alt="">', `<img id="phImg" src="${pr.img}" alt="Riotel ${esc(pr.name)}">`);
  const feats = (pr.specs || []).map(([v, l], i) => `<div class="ph-feat"><span class="n">0${i + 1}</span><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("");
  const extras = (pr.extras || []).map(x => `<div><span>${esc(x)}</span></div>`).join("");
  return fill(html, "phBody", `
      <section class="ph-sec"><h5>Key features</h5><div class="ph-feats${pr.long ? " long" : ""}">${feats}</div></section>
      ${extras ? `<section class="ph-sec"><h5>Also includes</h5><div class="ph-extras">${extras}</div></section>` : ""}`);
}

function categoryBody(html, pg) {
  const { c } = pg.cat;
  html = html.replace('<div class="panel" id="panel"', '<div class="panel open" id="panel"');
  html = fill(html, "pCrumb", esc(c.title));
  html = fill(html, "pWord", esc(c.word));
  html = titleH1(html, "pTitle", c.title);
  html = fill(html, "pLead", esc(c.lead));
  html = fill(html, "pCount", String(c.items.length));
  html = html.replace('<img id="pHeroImg" alt="">', `<img id="pHeroImg" src="${c.hero}" alt="Riotel ${esc(c.title)}">`);
  return fill(html, "pGrid", pg.list.map(([n, p]) => `<a class="pcard" href="${p}">Riotel ${esc(n)}</a>`).join(""));
}

function phonesBody(html, pg) {
  // the phones grid is drawn by the page script; the plain list helps search engines find every phone page
  return html.replace('<div class="phones" id="phoneGrid"></div>',
    `<div class="phones" id="phoneGrid">${pg.list.map(([n, p]) => `<a href="${p}">Riotel ${esc(n)}</a>`).join(" ")}</div>`);
}

function render(pg) {
  let html = TEMPLATE;
  // replace the template's own title/robots with this page's head tags
  html = html.replace(/<!-- TEST SITE:[^\n]*\n/, "").replace(/<meta name="robots"[^>]*>\n?/, "");
  html = html.replace(/<title>[^<]*<\/title>/, headFor(pg)).replace(/© \d{4}/g, `© ${YEAR}`);
  // FAQ answers in the HTML itself (every page carries the home sections behind its panel)
  html = html.replace('<div class="faq-list reveal" id="faqList"></div>', `<div class="faq-list reveal" id="faqList">${D.faqHTML()}</div>`);
  if (pg.product) html = productBody(html, pg.product);
  else if (pg.cat) html = categoryBody(html, pg);
  else if (pg.list) html = phonesBody(html, pg);
  return html;
}

// ---------- policy pages ----------
function policy(file, urlPath) {
  let h = fs.readFileSync(path.join(SRC, file), "utf8");
  h = h.replace(/<!-- TEST SITE:[^\n]*\n/, "")
       .replace(/<meta name="robots"[^>]*>/, `<meta name="robots" content="${ALLOW_INDEX ? "index, follow" : "noindex, nofollow"}">\n<link rel="canonical" href="${abs(urlPath)}">`)
       .replace(/(href|src)="(favicon\.ico|favicon\.svg|favicon-32\.png|apple-touch-icon\.png|site\.webmanifest|assets\/[^"]*)"/g, '$1="/$2"')
       .replace(/href="index\.html#/g, 'href="/#').replace(/href="index\.html"/g, 'href="/"')
       .replace(/href="privacy-policy\.html"/g, 'href="/privacy-policy/"').replace(/href="refund-policy\.html"/g, 'href="/refund-policy/"')
       .replace(/href="warranty\.html"/g, 'href="/warranty/"')
       .replace(/href="https:\/\/www\.riotel\.in"/g, 'href="/"')
       .replace(/© \d{4}/g, `© ${YEAR}`);
  return h;
}

// ---------- 404 ----------
const NOT_FOUND = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found | Riotel</title><meta name="robots" content="noindex"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#07080c;color:#eef0f5;font:16px/1.6 system-ui,sans-serif;text-align:center;padding:24px}
h1{font-size:clamp(64px,14vw,140px);margin:0;background:linear-gradient(90deg,#ff3b4e,#d4142f);-webkit-background-clip:text;background-clip:text;color:transparent}
a{display:inline-block;margin:6px;padding:12px 22px;border-radius:999px;background:linear-gradient(90deg,#ff3b4e,#d4142f);color:#fff;text-decoration:none;font-weight:600}
a.g{background:none;border:1px solid rgba(255,255,255,.2)}p{color:#9aa1b2}</style></head><body><div>
<img src="/assets/logo.png" alt="Riotel" style="height:34px"><h1>404</h1><p>This page doesn't exist. It may have moved.</p>
<a href="/">Go to home</a><a class="g" href="/products/phones/">Phones</a><a class="g" href="/products/chargers/">Chargers</a><a class="g" href="/products/data-cables/">Data Cables</a>
</div></body></html>`;

// ---------- build ----------
fs.rmSync(OUT, { recursive: true, force: true });
copyDir(path.join(SRC, "assets"), path.join(OUT, "assets"));
for (const f of fs.readdirSync(SRC)) {
  if (/\.(png|ico|svg|webmanifest|pdf)$/.test(f)) fs.copyFileSync(path.join(SRC, f), path.join(OUT, f));
}
for (const pg of pages) write(path.join(pg.path, "index.html"), render(pg));
write("warranty/index.html", policy("warranty.html", "/warranty/"));
write("privacy-policy/index.html", policy("privacy-policy.html", "/privacy-policy/"));
write("404.html", NOT_FOUND);
fs.copyFileSync(path.join(SRC, "_redirects"), path.join(OUT, "_redirects"));

const today = new Date().toISOString().slice(0, 10);
const urls = [...pages.map(p => p.path), "/warranty/", "/privacy-policy/"];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${abs(u)}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`);
write("robots.txt", ALLOW_INDEX
  ? `User-agent: *\nAllow: /\n\nSitemap: ${abs("/sitemap.xml")}\n`
  : `# Test build: keep search engines out until launch (build with ALLOW_INDEX=true)\nUser-agent: *\nDisallow: /\n`);

// swap the new build in (a file being served can briefly block a rename on Windows, so retry a few times)
const OLD = path.join(__dirname, "dist.old");
const retry = fn => { for (let i = 0; ; i++) { try { return fn(); } catch (e) { if (i >= 20) throw e; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100); } } };
fs.rmSync(OLD, { recursive: true, force: true });
if (fs.existsSync(FINAL)) retry(() => fs.renameSync(FINAL, OLD));
retry(() => fs.renameSync(OUT, FINAL));
fs.rmSync(OLD, { recursive: true, force: true, maxRetries: 5 });

console.log(`Built ${pages.length} pages + policies, sitemap (${urls.length} URLs), robots (${ALLOW_INDEX ? "LIVE: indexing allowed" : "test: noindex"}) → dist/`);
