// Prints (as JSON) one entry per page that needs a social preview image; used by tools/make_og.py.
// File names must match ogImg() in build.js: home, phones, <category>, <category>-<model>, phone-<model>.
const D = require("../src/assets/js/data.js");
const out = [
  { file: "home", tag: "KEYPAD PHONES · ACCESSORIES", name: "Riotel", line: "Made for India, made to last.", img: "/assets/hero_phone.webp", glow: "#ff3b4e" },
  { file: "phones", tag: "RIOTEL", name: "Keypad Phones", line: `${D.PHONES.length} phones, each with its own style`, img: "/assets/hero_phone.webp", glow: "#ff3b4e" },
];
for (const [key, c] of Object.entries(D.CATS)) {
  out.push({ file: D.CAT_SLUG[key], tag: "RIOTEL", name: c.title, line: `${c.items.length} model${c.items.length > 1 ? "s" : ""}`, img: c.hero, glow: c.c });
  for (const it of c.items) {
    const info = D.ACC_INFO[it.n];
    if (!info) continue;
    out.push({ file: `${D.CAT_SLUG[key]}-${D.slugOf(it.n)}`, tag: `RIOTEL · ${c.one.toUpperCase()}`, name: it.n, line: info.specs[0][0], img: it.v[0][1], glow: c.c });
  }
}
for (const p of D.PHONES) {
  const [, key, , glow] = p.colors[0];
  out.push({ file: `phone-${D.slugOf(p.name)}`, tag: "RIOTEL · KEYPAD PHONE", name: p.name, line: p.special || "", img: `/assets/phones/${key}.webp`, glow });
}
process.stdout.write(JSON.stringify(out));
