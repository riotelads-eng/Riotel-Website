// Tiny local web server for checking the site before it goes online.
//   node tools/serve.js            → serves dist/ (the built site) on http://localhost:8080
//   node tools/serve.js src --spa  → serves src/ and answers unknown /products/... paths with index.html
// It mimics Netlify: /about/ → about/index.html, /privacy-policy → privacy-policy.html, 404.html for misses.
const http = require("http");
const fs = require("fs");
const path = require("path");

const args = process.argv.slice(2);
const root = path.resolve(__dirname, "..", args.find(a => !a.startsWith("--")) || "dist");
const spa = args.includes("--spa");
const port = Number(process.env.PORT) || 8080;
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp",
  ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".json": "application/json",
  ".webmanifest": "application/manifest+json", ".xml": "application/xml", ".txt": "text/plain", ".pdf": "application/pdf" };

function resolve(urlPath) {
  let p;
  try { p = path.join(root, decodeURIComponent(urlPath.split("?")[0])); } catch { return null; }
  if (!p.startsWith(root)) return null;
  const tries = [p, path.join(p, "index.html"), p + ".html"];
  return tries.find(f => { try { return fs.statSync(f).isFile(); } catch { return false; } }) || null;
}

// a build swaps dist/ in at its very end: while that happens (dist.tmp exists or dist is briefly gone),
// requests wait and try again instead of failing, so a page open in the browser keeps getting its photos
const building = () => fs.existsSync(path.join(root, "..", path.basename(root) + ".tmp")) || !fs.existsSync(root);

function handle(req, res, attempt = 0) {
  let file = resolve(req.url);
  if (!file && building() && attempt < 40) return setTimeout(() => handle(req, res, attempt + 1), 150);
  let status = 200;
  if (!file && spa && req.url.startsWith("/products/")) file = path.join(root, "index.html");
  if (!file) { file = path.join(root, "404.html"); status = 404; if (!fs.existsSync(file)) { res.writeHead(404); return res.end("Not found"); } }
  // folders are served with a trailing slash, like Netlify
  if (status === 200 && file.endsWith("index.html") && !req.url.split("?")[0].endsWith("/") && !spa) {
    res.writeHead(301, { Location: req.url.split("?")[0] + "/" }); return res.end();
  }
  res.writeHead(status, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  // ?debug: put any JavaScript error into the page title so headless test runs can see it
  if (/[?&]debug\b/.test(req.url) && file.endsWith(".html")) {
    const hook = "<script>addEventListener('error',e=>{document.title='ERR: '+e.message+' @'+e.lineno});" +
      (/[?&]debug=scroll\b/.test(req.url) ? "addEventListener('load',()=>setTimeout(()=>{const c=document.elementFromPoint(innerWidth/2,innerHeight/2);" +
        "document.title+=' [scrollY='+Math.round(scrollY)+' center='+(c&&(c.id||c.className||c.tagName))+' cardsIn='+document.querySelectorAll('.phone-card.in').length+'/'+document.querySelectorAll('.phone-card').length+']'},2500));" : "") + "</script>" +
      // headless test browsers stall CSS transitions: show every element in its end state
      "<style>*{transition:none!important}</style>" +
      // ?debug=only:faq → show just that section (for screenshots of sections far down the page)
      ((m => m ? `<style>body>*:not(#${m[1]}):not(.panel):not(.p-fly){display:none!important}</style>` : "")(req.url.match(/[?&]debug=[^&]*only:([\w-]+)/))) +
      // ?debug=imgs → after a while, list every <img> that failed to load or is invisible (opacity 0 / hidden)
      (/[?&]debug=imgs\b/.test(req.url) ? "<script>addEventListener('load',()=>setTimeout(()=>{const bad=[...document.images].filter(i=>!i.closest('.panel')).map(i=>{const s=getComputedStyle(i);const broken=i.complete&&i.naturalWidth===0;let hidden=false,e=i;while(e&&e!==document.body){const c=getComputedStyle(e);if(c.opacity==='0'||c.visibility==='hidden'||c.display==='none'){hidden=true;break}e=e.parentElement}return (broken||hidden)?(broken?'BROKEN ':'HIDDEN ')+(i.getAttribute('src')||'(no src)'):null}).filter(Boolean);document.title='IMGS '+bad.length+': '+bad.join(' | ')},6000))</script>" : "") +
      // ?debug=closeframe&card=3&at=380 → open a phone card, close it, and freeze every animation <at> ms into the
      // closing, so a screenshot shows that moment (&cat=chargers does the same with an accessory category)
      (/[?&]debug=closeframe\b/.test(req.url) ? `<script>addEventListener('load',()=>{const u=new URLSearchParams(location.search);const at=+u.get('at')||380;const cat=u.get('cat');
        const tgt=cat?document.querySelector('.acc-card[data-cat="'+cat+'"]'):document.querySelectorAll('#phoneGrid .phone-card')[+u.get('card')||0];setTimeout(()=>{cat?document.querySelector('.acc-card[data-cat="'+cat+'"]').click():document.querySelectorAll('#phoneGrid .phone-card')[+u.get('card')||0].click();
        setTimeout(()=>{document.getElementById(cat?'pClose':'phClose').click();setTimeout(()=>{document.getAnimations().forEach(a=>a.pause());document.title='FROZEN '+at},at)},2600)},800)})</script>` : "") +
      // ?debug=flow → run the click-through test (tools/flow_test.js) after load
      (/[?&]debug=flow\b/.test(req.url) ? `<script>addEventListener('load',()=>{${fs.readFileSync(path.join(__dirname, "flow_test.js"), "utf8")}})</script>` : "");
    // &css=A_ruby → try a colour style from tools/variants/ without changing the site (added last, so it wins)
    const v = (req.url.match(/[?&]css=([\w-]+)/) || [])[1];
    const vf = v && path.join(__dirname, "variants", v + ".css");
    const tail = vf && fs.existsSync(vf) ? `<style>${fs.readFileSync(vf, "utf8")}</style>` : "";
    return res.end(fs.readFileSync(file, "utf8").replace("<head>", "<head>" + hook).replace("</head>", tail + "</head>"));
  }
  const stream = fs.createReadStream(file);
  // a file removed mid-read (a build swapping folders) must never crash the server
  stream.on("error", () => { if (!res.headersSent) res.writeHead(503); res.end(); });
  stream.pipe(res);
}

http.createServer((req, res) => {
  try { handle(req, res); } catch (err) { try { if (!res.headersSent) res.writeHead(500); res.end(); } catch {} }
}).listen(port, () => console.log(`Serving ${root} on http://localhost:${port}`));
// last safety net: log, never exit, so the owner's "Site kholo" window keeps serving
process.on("uncaughtException", err => console.error("serve.js error (still running):", err.message));
