// Riotel product data: the single source for the website (browser) and the page builder (build.js, Node).
// Edit products here. Image paths are site-root paths (/assets/...).
// Loaded as a classic <script> in <head>, so these consts are globals for the page scripts.

// Phone cards. Each colour: [label, image key, swatch, glow]
// Optional details: special (headline feature), specs ([value, label] x4), extras (small tags)
const PHONES = [
  { name: "Roks", colors: [["Navy", "roks_navy", "#33415f", "#4a6fd0"], ["Black", "roks_black", "#3a3a3c", "#8a8f99"]], views: ["Back", "Side"],
    special: "Big Music Speaker",
    specs: [["Power", "Vibration"], ["Big LED", "Bright Torch"], ["2500 mAh", "Battery"], ['2.4"', "Display"]],
    extras: ["Call Recorder", "Type-C Charging", "Voice Talk", "Digital Camera", "Expandable Memory", "FM Radio", "MTK Chipset"] },
  { name: "Raix", colors: [["Blue", "raix_blue", "#1d4f9e", "#2f6bd8"], ["Black", "raix_black", "#232325", "#8a8f99"]], views: ["Back", "Side"],
    special: "Voice Talk",
    specs: [["Power", "Vibration"], ["LED", "Torch"], ["1050 mAh", "Battery"], ["Dual", "SIM"]],
    extras: ['1.77" Display', "FM Radio", "BT Support", "Expandable Memory", "Multi Language Support", "Call Recorder", "Type-C Charging"] },
  { name: "Race", colors: [["Navy", "race_navy", "#2c2f63", "#5a5fd0"]], views: ["Back", "Side"],
    special: "Voice Talk",
    specs: [["Power", "Vibration"], ["1050 mAh", "Battery"], ["LED", "Torch"], ["Dual", "SIM"]],
    extras: ["Expandable Memory", "BT Support", "Call Recorder", "Multi Language Support", '1.77" Display', "FM Radio"] },
  { name: "Rain", colors: [["Black", "rain_black", "#2a2a2a", "#8a8f99"], ["Mint", "rain_mint", "#b1dac8", "#5fd1a8"], ["Navy", "rain_navy", "#2b3a5c", "#4a6fd0"]], views: ["Back", "Side"],
    special: "Voice Talk",
    specs: [['1.77"', "Display"], ["1050 mAh", "Battery"], ["Power", "Vibration"], ["LED", "Torch"]],
    extras: ["Call Recorder", "Type-C Charging", "Dual SIM", "BT Support", "Expandable Memory", "FM Radio", "Multi Language Support"] },
  { name: "Rise", colors: [["Grey", "rise_grey", "#7d7d7d", "#aab3c2"]], views: ["Back", "Side"],
    special: "Voice Talk",
    specs: [["Expandable", "Memory"], ["Digital", "Camera"], ["Type-C", "Charging"], ["FM", "Radio"]],
    extras: ['1.77" Display', "Dual SIM", "Power Vibration", "Multi Language Support", "BT Support", "LED Torch", "1050 mAh Battery", "Call Recorder"] },
  { name: "Real", colors: [["Orange", "real_orange", "#e07834", "#ff8a3d"], ["Navy", "real_navy", "#212c46", "#4a6fd0"], ["Grey", "real_grey", "#555454", "#9aa3b5"]], views: ["Back", "Side"],
    special: "Voice Talk · Incoming Caller Name",
    specs: [['2.0"', "Display"], ["1050 mAh", "Battery"], ["Power", "Vibration"], ["LED", "Torch"]],
    extras: ["Call Recorder", "Type-C Charging", "Dual SIM", "Digital Camera", "Expandable Memory", "FM Radio", "BT Support", "Multi Language Support"] },
  { name: "Ryno", colors: [["Black Gold", "ryno_blackgold", "#3a3530", "#c9a24a"], ["Blue", "ryno_blue", "#2e3b62", "#4a6fd0"], ["Black", "ryno_black", "#2d2d2d", "#8a8f99"]], views: ["Back", "Side"],
    special: "2500 mAh Big Battery",
    specs: [['1.77"', "Display"], ["2500 mAh", "Big Battery"], ["Power", "Vibration"], ["Bright LED", "Torch"]],
    extras: ["Call Recorder", "Type-C Charging", "Voice Talk", "Digital Camera", "Expandable Memory", "FM Radio", "Dual SIM", "BT Support", "Multi Language Support"] },
  { name: "Rivo", colors: [["Grey", "rivo_grey", "#565655", "#aab3c2"]], views: ["Back"],
    special: "YouTube & Facebook",
    specs: [['2.4"', "Display"], ["2500 mAh", "Battery"], ["Power", "Vibration"], ["Big Bright", "LED Torch"]],
    extras: ["Call Recorder", "Type-C Charging", "2G & 4G LTE Support", "Digital Camera", "Expandable Memory", "FM Radio", "Dual SIM", "BT Support", "Multi Language Support"] },
  { name: "Rols", colors: [["Wine", "rols_wine", "#6b1430", "#b0244f"], ["Black", "rols_black", "#151515", "#8a8f99"]], views: ["Back", "Side"],
    special: "Crystal Keys",
    specs: [['2.4"', "Display"], ["2500 mAh", "Battery"], ["Power", "Vibration"], ["Bright LED", "Torch"]],
    extras: ["Call Recorder", "Type-C Charging", "Voice Talk", "Digital Camera", "Expandable Memory", "FM Radio", "Dual SIM", "BT Support", "Multi Language Support"] },
  { name: "Royl", colors: [["Brown", "royl_brown", "#5a3a22", "#c08a4a"], ["Black", "royl_black", "#151515", "#8a8f99"], ["Grey", "royl_grey", "#8b8f96", "#aab3c2"]], views: ["Back", "Side"],
    special: "Crystal Keys",
    specs: [['2.4"', "Display"], ["2500 mAh", "Battery"], ["Power", "Vibration"], ["Bright LED", "Torch"]],
    extras: ["Call Recorder", "Type-C Charging", "Voice Talk", "Digital Camera", "Expandable Memory", "FM Radio", "Dual SIM", "BT Support", "Multi Language Support"] },
  { name: "Renz", colors: [["Blue", "renz_blue", "#1f4fae", "#2f6bd8"], ["Black", "renz_black", "#151515", "#8a8f99"]], views: ["Back", "Side"],
    special: "Torch Slider",
    specs: [['1.77"', "Display"], ["2500 mAh", "Battery"], ["Power", "Vibration"], ["Bright LED", "Torch"]],
    extras: ["Call Recorder", "Type-C Charging", "Voice Talk", "Digital Camera", "Expandable Memory", "FM Radio", "Dual SIM", "BT Support", "Multi Language Support"] },
  { name: "Reon", colors: [["Grey", "reon_grey", "#7d828b", "#9aa3b5"], ["Blue", "reon_blue", "#1f4fae", "#2f6bd8"], ["Black", "reon_black", "#151515", "#8a8f99"]], views: ["Back", "Side"],
    special: "2500 mAh Battery",
    specs: [['1.77"', "Display"], ["2500 mAh", "Battery"], ["Power", "Vibration"], ["Bright LED", "Torch"]],
    extras: ["Call Recorder", "Type-C Charging", "Voice Talk", "Dual SIM", "Expandable Memory", "FM Radio", "BT Support", "Multi Language Support"] },
  { name: "Remo", colors: [["Blue", "remo_blue", "#1a7fc0", "#1aa0d8"], ["Black", "remo_black", "#151515", "#8a8f99"]], views: ["Back", "Side"],
    special: "Big Music Speaker",
    specs: [['2.8"', "Display"], ["2500 mAh", "Battery"], ["Power", "Vibration"], ["Dual LED", "Torch"]],
    extras: ["Call Recorder", "Type-C Charging", "Voice Talk", "Digital Camera", "Expandable Memory", "FM Radio", "Dual SIM", "BT Support", "Multi Language Support"] },
  { name: "RYDR", badge: "Rugged", colors: [["Green", "rydr_green", "#2f6b3a", "#3fa052"], ["Grey", "rydr_grey", "#6d7178", "#9aa3b5"], ["Wine", "rydr_wine", "#6b1430", "#b0244f"]], views: ["Back", "Side"],
    special: "Big Music Speaker",
    specs: [["Dual LED", "Torch"], ["2500 mAh", "Battery"], ['2.4"', "Display"], ["Type-C", "Charging"]],
    extras: ["Anti-Slip Grip Body", "Drop Resistant Body", "Dust Protection Cover"] },
];

// ---------- Category panel: a full-screen page per accessory category ----------
// Each item: name + variants [label, image, swatch]. No swatch = text chip.
const P = "/assets/products/";
const one = (cat, n, slug) => ({ n, v: [["", `${P}${cat}/${slug}.webp`]] });
// most cable photos are cut off at the bottom: zoom them toward the connectors and fade the cut edge away
const FULL_CABLES = ["hx1_super", "hx10", "hx31", "hx_38", "hx_45_blue", "hx_45_orange", "hx_45_white", "hx_60_c2c"];
const isCut = src => src.includes("/cables/") && !FULL_CABLES.some(f => src.endsWith(`/${f}.webp`));
const CATS = {
  chargers: {
    title: "Chargers", one: "Charger", word: "CHARGE", c: "#ff8a3d", hero: "/assets/charger.webp",
    lead: "Fast, safe power for every phone. Pick the charger that fits your device.",
    items: [["HC 12 Prime","hc_12_prime"],["HC 12 Pro","hc_12_pro"],["HC 15 Max","hc_15_max"],["HC 20i","hc_20i"],
            ["HC 21 Prime","hc_21_prime"],["HC 23 Prime","hc_23_prime"],
            ["HC 40A","hc_40a"],["HC 44A","hc_44a"],["HC 45","hc_45"],["HC 66A","hc_66a"],["HC 67","hc_67"],["HC 68","hc_68"]]
            .map(([n, s]) => one("chargers", n, s)),
  },
  earbuds: {
    title: "Earbuds", one: "Earbuds", word: "BUDS", c: "#7a5cff", hero: "/assets/earbuds.webp",
    lead: "True wireless sound that fits your day. Pick the pair that suits your style.",
    items: [
      one("earbuds", "HW 20 Pro", "hw_20_pro"),
      one("earbuds", "HW 22 Pro", "hw_22_pro"),
      { n: "HW 27", v: [["Orange", `${P}earbuds/hw_27_orange.webp`, "#ff7a1a"], ["Blue", `${P}earbuds/hw_27_blue.webp`, "#cfe2f7"],
                        ["White", `${P}earbuds/hw_27_white.webp`, "#f2f2f2"], ["Black", `${P}earbuds/hw_27_black.webp`, "#151515"]] },
      { n: "HW 36", v: [["Black", `${P}earbuds/hw_36_black.webp`, "#151515"], ["White", `${P}earbuds/hw_36_white.webp`, "#f2f2f2"]] },
      one("earbuds", "HW 37", "hw_37"),
    ],
  },
  cables: {
    title: "Data Cables", one: "Data Cable", word: "CABLE", c: "#ff6a00", hero: "/assets/cable.webp",
    lead: "Strong, tangle-free cables built for everyday charging and data transfer.",
    items: [
      one("cables", "HX1 Super", "hx1_super"),
      one("cables", "HX 10 Lite", "hx_10_lite"),
      one("cables", "HX10", "hx10"),
      one("cables", "HX 10C", "hx_10c"),
      one("cables", "HX10 Ultra", "hx10_ultra"),
      one("cables", "HX 23", "hx_23"),
      { n: "HX 25", v: [["Type-C", `${P}cables/hx_25.webp`], ["Micro", `${P}cables/hx_25_micro.webp`]] },
      one("cables", "HX 27", "hx_27"),
      one("cables", "HX 28", "hx_28"),
      one("cables", "HX31", "hx31"),
      { n: "HX 32", v: [["Type-C", `${P}cables/hx_32.webp`], ["iPhone", `${P}cables/hx_32_iphone.webp`], ["Micro", `${P}cables/hx_32_micro.webp`]] },
      { n: "HX33", v: [["Type-C", `${P}cables/hx33_red.webp`], ["Micro", `${P}cables/hx33_red_micro.webp`]] },
      { n: "HX35", v: [["C to C", `${P}cables/hx35.webp`], ["C to iPhone", `${P}cables/hx35_c2i.webp`]] },
      one("cables", "HX 38", "hx_38"),
      one("cables", "HX 41", "hx_41"),
      { n: "HX 45", v: [["Orange", `${P}cables/hx_45_orange.webp`, "#ff8a1a"], ["Blue", `${P}cables/hx_45_blue.webp`, "#a8d8de"], ["White", `${P}cables/hx_45_white.webp`, "#f2f2f2"]] },
      { n: "HX 60", v: [["Type-C", `${P}cables/hx_60.webp`], ["C to C", `${P}cables/hx_60_c2c.webp`]] },
      one("cables", "HX 78", "hx_78"),
    ],
  },
  neckbands: {
    title: "Neckbands", one: "Neckband", word: "BAND", c: "#ff3b4e", hero: "/assets/neckband.webp",
    lead: "All-day music and calls with a light, comfortable fit around your neck.",
    items: [["HB 03","hb_03"],["HB 06","hb_06"],["HB 18","hb_18"],["HB 50","hb_50"],["HB 53","hb_53"],["HB 55","hb_55"],["HB 56","hb_56"]]
            .map(([n, s]) => one("neckbands", n, s)),
  },
  headphones: {
    title: "Headphones", one: "Headphone", word: "SOUND", c: "#2fb8a0", hero: "/assets/headphone.webp",
    lead: "Big sound and soft cushions for long listening sessions.",
    items: [one("headphones", "HD 88", "hd_88")],
  },
  speakers: {
    title: "Speakers", one: "Speaker", word: "BASS", c: "#1aa0d8", hero: "/assets/speaker.webp",
    lead: "Room-filling sound with deep bass for music, movies and more.",
    items: [{ n: "HS35", v: [["", "/assets/speaker.webp"]] }],
  },
};

// ---------- Feature lists per model (shown on the detail pages) ----------
// Charger features come from the bottom of each catalogue page (Downloads\Charger Ppt) only.
const FAST = "Blazing-fast charging for your devices.";
const F = {
  protocol: ["All Protocol", "Supports all major fast charging protocols."],
  protect: ["Smart Protection", "Advanced safety for you and your devices."],
  pd: ["Power Delivery", "Smart power output for fast and efficient charging."],
  heavy: ["Heavy Weight", "Solid construction for reliable everyday use."],
  usbA: ["USB A Adapter", "Universal compatibility & easy to use."],
  usbC: ["USB C Adapter", "Universal compatibility & easy to use."],
  usbAC: ["USB A + C Adapter", "Universal compatibility & easy to use."],
};
const STRIP_SV = ["SuperVooc Fast Charging", "Intelligent Chip", "Heat Resistance"];
const STRIP_SMART = ["Smart Charging", "Intelligent Chip", "Heat Resistance"];
const sv100 = { specs: [["Upto 100W SuperVooc", FAST], F.protocol, F.protect, F.usbA], extras: STRIP_SV };
const w15 = { specs: [["Upto 15W Charging", FAST], F.heavy, F.protect, F.usbA], extras: STRIP_SMART };
const sfc45 = { specs: [["Upto 45W Super Fast Charge 2.0", FAST], F.pd, F.protect, F.usbC], extras: STRIP_SV };
const ACC_INFO = {
  "HC 30A": sv100, "HC 33": sv100, "HC 65": sv100,
  "HC 44A": { specs: [["Upto 44W Flash + Upto 100W SuperVooc", FAST], F.protocol, F.protect, F.usbA], extras: STRIP_SV },
  "HC 66A": { specs: [["Upto 66W Flash + Upto 100W SuperVooc", FAST], F.protocol, F.protect, F.usbA], extras: STRIP_SV },
  "HC 67": { specs: [["Upto 120W SuperVooc", FAST], F.protocol, F.protect, F.usbA], extras: STRIP_SV },
  "HC 68": { specs: [["Upto 120W SuperVooc", FAST], F.protocol, F.protect, F.usbAC],
             extras: ["SuperVooc + PD Flash + Turbo + Super Fast Charging 2.0", "Intelligent Chip", "Heat Resistance"] },
  "HC 20i": { specs: [["Upto 20W PD Charging", FAST], F.pd, F.protect, F.usbC], extras: STRIP_SV },
  "HC 40A": sfc45, "HC 45": sfc45,
  "HC 12 Prime": w15, "HC 12 Pro": w15, "HC 21 Prime": w15, "HC 23 Prime": w15, "HC 15 Max": w15,
};
// Data cables, from the bottom of each page of Downloads\Data cable PPT example.pdf (PDF names)
const upto = w => [`Upto ${w} Data Cable`, "Fast charging. Power up quickly and efficiently."];
const C = {
  sync: ["Fast Charging & Data Sync", "Charge and transfer data simultaneously."],
  pvc: ["High Grade PVC Material", "Durable, flexible and tangle resistant."],
  pvcStrong: ["High Grade PVC Material", "Strong, flexible and built to resist tangles."],
  tpe: ["High Grade TPE Material", "Strong, flexible and tangle resistant."],
  softTpe: ["Extra Soft TPE Material", "Strong, flexible and tangle resistant."],
  hqBraid: ["High Quality Braided Wire", "Strong, flexible and built to resist tangles."],
  ssBraid: ["Super Strong Braided Wire", "Strong, flexible and built to resist tangles."],
  conn: ["Excellence Connector", "Strong, secure connections for enhanced performance."],
};
const STRIP_CABLE = ["Safe & Reliable", "Tangle Free", "Wide Device Compatibility"];
const cable = (...specs) => ({ specs, extras: STRIP_CABLE });
Object.assign(ACC_INFO, {
  "HX 23": cable(upto("15W"), C.sync, C.pvcStrong, C.conn),
  "HX 25": cable(upto("25W"), C.sync, C.pvc, C.conn),
  "HX 27": cable(upto("35W"), C.sync, C.pvc, C.conn),
  "HX 28": cable(upto("45W"), C.sync, C.pvc, C.conn),
  "HX 31": cable(upto("45W"), C.sync, C.pvc, C.conn),
  "HX 1": cable(upto("65W"), C.sync, C.pvc, C.conn),
  "HX 32": cable(upto("65W"), C.sync, C.ssBraid, C.conn),
  "HX 33": cable(upto("65W"), C.sync, C.ssBraid, C.conn),
  "HX 60": cable(upto("65W"), C.sync, C.softTpe, C.conn),
  "HX 41": cable(["5.0A Data Cable", "Fast charging. Power up quickly and efficiently."], C.sync, C.hqBraid, C.conn),
  "HX 10 Lite": cable(upto("100W"), C.sync, C.pvc, C.conn),
  "HX 10": cable(upto("120W"), C.sync, C.tpe, C.conn),
  "HX 10C": cable(upto("120W"), F.pd, C.tpe, C.conn),
  "HX 10 Ultra": cable(upto("160W"), C.sync, C.pvc, C.conn),
  "HX 38": cable(upto("65W"), F.pd, C.pvc, C.conn),
  "HX 35": cable(upto("120W"), F.pd, C.hqBraid, C.conn),
  "HX 78": cable(upto("100W"), F.pd, C.hqBraid, C.conn),
  "HX 45": cable(upto("120W"), C.sync, C.hqBraid, C.conn),
});
// website card names that differ from the PDF
Object.assign(ACC_INFO, { "HX10": ACC_INFO["HX 10"], "HX10 Ultra": ACC_INFO["HX 10 Ultra"], "HX31": ACC_INFO["HX 31"],
                          "HX35": ACC_INFO["HX 35"], "HX1 Super": ACC_INFO["HX 1"], "HX33": ACC_INFO["HX 33"] });
// Earbuds, from the bottom of each page of Downloads\EARBUDS PPT example.pdf
const E = {
  play: ["Upto 24 Hr Playtime", "All-day power that keeps up with you."],
  typec: ["Type-C Port Charging", "Fast, safer and more convenient."],
  case: ["Premium Case", "Sleek, compact and built to protect."],
  hanger: ["Hanger Case", "Easy to carry with chrome case hanger."],
  touch: ["Touch Control", "Smart touch. Effortless control."],
};
const STRIP_BUDS = ["HD Stereo Sound", "Clear Voice Call", "Comfort Fit"];
const buds = { specs: [E.play, E.typec, E.case, E.touch], extras: STRIP_BUDS };
Object.assign(ACC_INFO, {
  "HW 20 Pro": buds, "HW 22 Pro": buds, "HW 37": buds, "HW 27": buds,
  "HW 36": { specs: [E.play, E.typec, E.hanger, E.touch], extras: STRIP_BUDS },
});
// Neckbands + headphone, from the bottom of each page of Downloads\Neckband PPT example.pdf
const N = {
  typec: ["Type-C Port Charging", "Fast & convenient charging."],
  comfort: ["Comfort Design", "Snug fit for all-day comfort."],
  light: ["Light Weight", "Light as air, easy to wear."],
  mic: ["In-Built Microphone", "Clear voice for every call."],
};
const play = h => [`Upto ${h} Hr Playtime`, "Music that lasts as long as you do."];
const hb25 = { specs: [play(25), N.typec, N.comfort, N.light], extras: ["Wide Compatibility", "Long Battery Backup", "HD Sound Quality"] };
const STRIP_BASS = ["Wide Compatibility", "Long Battery Backup", "Deep Bass Experience"];
const hb42 = { specs: [play(42), N.typec, N.comfort, N.mic], extras: STRIP_BASS };
Object.assign(ACC_INFO, {
  "HB 03": hb25, "HB 06": hb25, "HB 18": hb25,
  "HB 50": hb42, "HB 53": hb42, "HB 55": hb42, "HB 56": hb42,
  "HD 88": { specs: [play(48), N.typec, ["Rubber Finishing", "Smooth touch, premium feel."], ["10 Meter Operating Port", "Stable connection upto 10 meters."]], extras: STRIP_BASS },
});
// Speaker, from the bottom of the HS 35 catalogue page (the user sent it as an image)
ACC_INFO["HS35"] = {
  specs: [["Powerful Bass", "Deep bass, rich sound for you."], ["TF Card Slot", "Play your favourite music directly from TF card."],
          ["Latest BT 5.4", "Faster, stable & low-latency connectivity."], ["Inbuilt FM", "Enjoy your favourite FM radio anytime."],
          ["TWS Compatible", "Pair two speakers for stereo surround sound."]],
  extras: ["Hi-Fi Sound", "Strong & Durable Build", "Wide Device Compatibility"],
};

// ---------- FAQ (home page section + FAQ structured data for Google) ----------
// q = question, a = answer (simple HTML: links allowed). DRAFT 2026-12-29: only facts already on the site or given by the owner.
const FAQ = [
  { q: "Where can I buy Riotel products?",
    a: 'You can buy Riotel phones and accessories from the <a href="https://www.flipkart.com/search?q=riotel" target="_blank" rel="noopener">Riotel store on Flipkart</a>, or from your nearest Riotel dealer or mobile shop. Products are not sold online on this website.' },
  { q: "How can I become a Riotel dealer or distributor?",
    a: 'Fill in the <a href="#contact">contact form</a>, or call / WhatsApp us on <a href="tel:+918929224422">+91 89292 24422</a>. Our team will share dealer pricing and product availability for your area.' },
  { q: "Do you take bulk orders?",
    a: 'Yes. Riotel supplies keypad phones and accessories in bulk to dealers, distributors and businesses. Send us your requirement through the <a href="#contact">contact form</a>, or call / WhatsApp <a href="tel:+918929224422">+91 89292 24422</a>, and our team will share pricing and availability.' },
  { q: "What warranty do Riotel products have?",
    a: 'All Riotel products have a replacement warranty: 365 days on keypad mobile phones, chargers, headphones and speakers, and 6 months on data cables, earbuds and neckbands. See the <a href="/warranty/">warranty page</a> for full details.' },
  { q: "How do I claim warranty?",
    a: 'Keep your original bill: no warranty claim is accepted without it. Contact the dealer you bought from, or call / WhatsApp Riotel on +91 89292 24422 with the product model, the IMEI or serial number and a photo of the bill. Read the <a href="/warranty/">warranty terms</a>.' },
  { q: "Do Riotel keypad phones support Hindi?",
    a: "Yes. Riotel keypad phones come with multi-language support, and the keypad shows both Hindi and English letters." },
  { q: "Which Riotel phones have the biggest battery?",
    a: 'Many Riotel phones, such as <a href="/products/phones/ryno/">Ryno</a>, <a href="/products/phones/rols/">Rols</a>, <a href="/products/phones/remo/">Remo</a> and <a href="/products/phones/rydr/">RYDR</a>, have a big 2500 mAh battery for long backup.' },
  { q: "Does Riotel have a 4G keypad phone?",
    a: 'Yes. <a href="/products/phones/rivo/">Riotel Rivo</a> supports 2G and 4G LTE and can run YouTube and Facebook.' },
  { q: "Where is Riotel based?",
    a: "Riotel is a brand of Scomt India Private Limited, D-47, Sector-80, Noida, Uttar Pradesh 201305." },
];

// the FAQ list markup (used by build.js for the HTML, and by the page itself when served unbuilt)
const faqHTML = () => FAQ.map(f => `<details><summary>${f.q}<i aria-hidden="true"></i></summary><div class="ans">${f.a}</div></details>`).join("");

// Site-wide names used in page titles
const SITE = {
  url: "https://riotel.in",
  homeTitle: "Riotel | Keypad Phones, Chargers, Data Cables & Earbuds",
  titleSuffix: " | Riotel",
};

// URL names for the categories (internal keys stay short)
const CAT_SLUG = { phones: "phones", chargers: "chargers", cables: "data-cables", earbuds: "earbuds", neckbands: "neckbands", headphones: "headphones", speakers: "speakers" };
const slugOf = name => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const phonePath = p => `/products/phones/${slugOf(p.name)}/`;
const catPath = key => `/products/${CAT_SLUG[key]}/`;
const accPath = (key, it) => `/products/${CAT_SLUG[key]}/${slugOf(it.n)}/`;

if (typeof module !== "undefined") module.exports = { SITE, PHONES, CATS, ACC_INFO, FAQ, faqHTML, CAT_SLUG, slugOf, phonePath, catPath, accPath, isCut };
