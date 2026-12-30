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
  const p = path.join(root, decodeURIComponent(urlPath.split("?")[0]));
  if (!p.startsWith(root)) return null;
  const tries = [p, path.join(p, "index.html"), p + ".html"];
  return tries.find(f => fs.existsSync(f) && fs.statSync(f).isFile()) || null;
}

http.createServer((req, res) => {
  let file = resolve(req.url);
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
      ((m => m ? `<style>body>*:not(#${m[1]}){display:none!important}</style>` : "")(req.url.match(/[?&]debug=only:([\w-]+)/))) +
      // ?debug=imgs → after a while, list every <img> that failed to load or is invisible (opacity 0 / hidden)
      (/[?&]debug=imgs\b/.test(req.url) ? "<script>addEventListener('load',()=>setTimeout(()=>{const bad=[...document.images].filter(i=>!i.closest('.panel')).map(i=>{const s=getComputedStyle(i);const broken=i.complete&&i.naturalWidth===0;let hidden=false,e=i;while(e&&e!==document.body){const c=getComputedStyle(e);if(c.opacity==='0'||c.visibility==='hidden'||c.display==='none'){hidden=true;break}e=e.parentElement}return (broken||hidden)?(broken?'BROKEN ':'HIDDEN ')+(i.getAttribute('src')||'(no src)'):null}).filter(Boolean);document.title='IMGS '+bad.length+': '+bad.join(' | ')},6000))</script>" : "") +
      // ?debug=flow → run the click-through test (tools/flow_test.js) after load
      (/[?&]debug=flow\b/.test(req.url) ? `<script>addEventListener('load',()=>{${fs.readFileSync(path.join(__dirname, "flow_test.js"), "utf8")}})</script>` : "");
    // &css=A_ruby → try a colour style from tools/variants/ without changing the site (added last, so it wins)
    const v = (req.url.match(/[?&]css=([\w-]+)/) || [])[1];
    const vf = v && path.join(__dirname, "variants", v + ".css");
    const tail = vf && fs.existsSync(vf) ? `<style>${fs.readFileSync(vf, "utf8")}</style>` : "";
    return res.end(fs.readFileSync(file, "utf8").replace("<head>", "<head>" + hook).replace("</head>", tail + "</head>"));
  }
  fs.createReadStream(file).pipe(res);
}).listen(port, () => console.log(`Serving ${root} on http://localhost:${port}`));
