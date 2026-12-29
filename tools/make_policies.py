"""Privacy + Refund policy pages for the Riotel website, in the site's dark style.
Text started from riotel.in (2026-12-24). On 2026-12-29 the online-shop parts (orders, cancellation, shipping, COD,
payments, accounts) were removed, because this site does not sell online.
Run:  python tools/make_policies.py   -> src/privacy-policy.html, src/refund-policy.html  (then node build.js)"""
import html, os

SITE = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src"))

PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- TEST SITE: keeps the Netlify preview out of Google. Remove this line when the site goes live. -->
<meta name="robots" content="noindex, nofollow">
<title>{title} — Riotel</title>
<link rel="icon" href="favicon.ico" sizes="48x48">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
<meta name="theme-color" content="#07080c">
<meta name="description" content="{desc}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  :root{{--bg:#07080c;--card:#11141d;--line:rgba(255,255,255,.08);--text:#f3f4f7;--muted:#9aa1b2;--accent:#ff3b4e;--accent2:#ff8a3d}}
  *{{box-sizing:border-box;margin:0;padding:0}}
  body{{background:var(--bg);color:var(--text);font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;line-height:1.7}}
  a{{color:inherit}}
  .wrap{{width:min(860px,100% - 32px);margin-inline:auto}}
  header{{position:sticky;top:0;z-index:5;background:rgba(7,8,12,.8);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}}
  header .wrap{{width:min(1240px,100% - 32px);display:flex;align-items:center;justify-content:space-between;height:72px}}
  header img{{height:30px;width:auto;display:block}}
  .back{{display:inline-flex;align-items:center;gap:10px;color:var(--muted);text-decoration:none;font-size:14px}}
  .back span{{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line);color:var(--text);transition:transform .4s cubic-bezier(.22,1,.36,1),background .3s}}
  .back:hover span{{transform:translateX(-4px);background:rgba(255,255,255,.08)}}
  /* the glow sits on the page itself, so it is never clipped into a box by the narrow text column */
  body::before{{content:"";position:fixed;width:620px;height:620px;border-radius:50%;background:var(--accent);filter:blur(160px);opacity:.14;right:-180px;top:-260px;pointer-events:none;z-index:-1}}
  .hero{{position:relative;padding:90px 0 50px}}
  .tag{{font-size:13px;letter-spacing:.2em;text-transform:uppercase;color:var(--accent);font-weight:600}}
  h1{{font:800 clamp(40px,6vw,72px)/1.05 Sora;letter-spacing:-.03em;margin:14px 0 14px}}
  .lead{{color:var(--muted);max-width:620px}}
  .tabs{{display:flex;gap:10px;flex-wrap:wrap;margin-top:28px}}
  .tabs a{{text-decoration:none;font-size:14px;padding:9px 18px;border-radius:999px;border:1px solid var(--line);color:var(--muted);transition:background .3s,color .3s,border-color .3s}}
  .tabs a.on,.tabs a:hover{{color:#fff;border-color:transparent;background:linear-gradient(135deg,var(--accent),var(--accent2))}}
  main{{padding-bottom:90px}}
  section{{padding:30px 32px;border:1px solid var(--line);border-radius:22px;background:linear-gradient(180deg,rgba(255,255,255,.025),transparent);margin-bottom:16px}}
  h2{{font:700 22px/1.3 Sora;margin-bottom:12px}}
  h2 b{{color:var(--accent2);font-weight:700;margin-right:8px}}
  h3{{font:600 16px Sora;margin:16px 0 6px;color:var(--text)}}
  p{{color:#c9cdd8;margin:8px 0}}
  ul{{list-style:none;margin:8px 0}}
  li{{position:relative;padding-left:22px;color:#c9cdd8;margin:6px 0}}
  li::before{{content:"";position:absolute;left:4px;top:.72em;width:7px;height:7px;border-radius:50%;background:linear-gradient(135deg,var(--accent),var(--accent2))}}
  .addr{{margin-top:10px;padding:16px 18px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid var(--line);color:var(--text)}}
  .wt{{width:100%;border-collapse:separate;border-spacing:0;margin:14px 0 6px;border:1px solid var(--line);border-radius:14px;overflow:hidden}}
  .wt th,.wt td{{text-align:left;padding:13px 18px;border-bottom:1px solid var(--line)}}
  .wt tr:last-child td{{border-bottom:0}}
  .wt th{{font:600 12px Sora;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);background:rgba(255,255,255,.03)}}
  .wt td{{color:#c9cdd8}} .wt td b{{color:var(--text);font-weight:600}}
  .wt td.p{{color:var(--accent2);font-weight:600}}
  .note{{font-size:13px;color:var(--muted)}}
  @media (max-width:620px){{.wt th,.wt td{{padding:11px 12px;font-size:14px}}}}
  footer{{border-top:1px solid var(--line);padding:30px 0;color:var(--muted);font-size:13px}}
  footer .wrap{{width:min(1240px,100% - 32px);display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}}
  footer a{{text-decoration:none;margin-left:18px}} footer a:hover{{color:var(--text)}}
  /* scroll reading effect: words start faint and light up as they reach the reading line; cards rise in */
  .js .w{{opacity:.16;transition:opacity .35s ease}}
  .js .w.on{{opacity:1}}
  .js section{{opacity:0;transform:translateY(40px);transition:opacity .8s ease,transform .9s cubic-bezier(.22,1,.36,1)}}
  .js section.in{{opacity:1;transform:none}}
  .js h2 b{{display:inline-block;transform:scale(.4);opacity:0;transition:transform .7s cubic-bezier(.34,1.56,.64,1) .15s,opacity .4s .15s}}
  .js section.in h2 b{{transform:none;opacity:1}}
  .bar{{position:fixed;left:0;top:0;height:3px;width:100%;transform-origin:left;transform:scaleX(0);background:linear-gradient(90deg,var(--accent),var(--accent2));z-index:10}}
  @media (max-width:620px){{section{{padding:22px 18px}} .hero{{padding:60px 0 34px}} footer a{{margin:0 14px 0 0}}}}
</style>
</head>
<body>
<header><div class="wrap">
  <a class="back" href="index.html"><span>←</span>Back to Riotel</a>
  <a href="index.html"><img src="assets/logo.png" alt="Riotel"></a>
</div></header>
<div class="wrap">
  <div class="hero">
    <div class="tag">Riotel · Policies</div>
    <h1>{title}</h1>
    <p class="lead">{desc}</p>
    <nav class="tabs"><a href="warranty.html"{on_w}>Warranty</a><a href="privacy-policy.html"{on_p}>Privacy Policy</a></nav>
  </div>
  <main>{body}</main>
</div>
<footer><div class="wrap">
  <span>© 2026 Riotel · Scomt India Private Limited. All rights reserved.</span>
  <span><a href="warranty.html">Warranty</a><a href="privacy-policy.html">Privacy Policy</a><a href="index.html#contact">Contact Us</a></span>
</div></footer>
<div class="bar" id="bar"></div>
<script>
  // Reading effect: every word of the policy text starts faint and lights up once it scrolls past the reading line,
  // so the page "fills in" as you read. Cards rise in as they arrive. Plain text if motion is reduced.
  (function () {{
    var bar = document.getElementById("bar");
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function progress() {{
      var max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 1) + ")";
    }}
    addEventListener("scroll", progress, {{ passive: true }});
    progress();
    if (reduce || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("js");

    // wrap the words of each paragraph / bullet (links and <br> are kept intact)
    var blocks = [].slice.call(document.querySelectorAll("main p, main li, main .addr"));
    blocks.forEach(function (el) {{
      [].slice.call(el.childNodes).forEach(function (n) {{
        if (n.nodeType === 3) {{
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\\s+)/).forEach(function (part) {{
            if (!part) return;
            if (/^\\s+$/.test(part)) {{ frag.appendChild(document.createTextNode(part)); return; }}
            var s = document.createElement("span"); s.className = "w"; s.textContent = part; frag.appendChild(s);
          }});
          el.replaceChild(frag, n);
        }} else if (n.nodeType === 1 && n.tagName !== "BR") n.classList.add("w");
      }});
      el._words = [].slice.call(el.querySelectorAll(".w"));
    }});

    // a word lights up when its line passes 78% of the screen height
    var ticking = false;
    function light() {{
      ticking = false;
      var line = innerHeight * 0.78;
      // the last lines never reach the reading line, so at the very bottom everything lights up
      if (scrollY >= document.documentElement.scrollHeight - innerHeight - 4) line = innerHeight * 2;
      blocks.forEach(function (el) {{
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > innerHeight + 200) return;
        el._words.forEach(function (w) {{ w.classList.toggle("on", w.getBoundingClientRect().top < line); }});
      }});
    }}
    addEventListener("scroll", function () {{ if (!ticking) {{ ticking = true; requestAnimationFrame(light); }} }}, {{ passive: true }});
    addEventListener("resize", light);
    light();

    var io = new IntersectionObserver(function (es) {{
      es.forEach(function (e) {{ if (e.isIntersecting) {{ e.target.classList.add("in"); io.unobserve(e.target); }} }});
    }}, {{ rootMargin: "0px 0px -8% 0px" }});
    [].slice.call(document.querySelectorAll("main section")).forEach(function (s) {{ io.observe(s); }});
  }})();
</script>
</body>
</html>
"""


def sec(title, *parts, num=None):
    """one card: parts are plain strings (paragraphs), lists (bullets) or ('h3', text) / ('addr', html)."""
    out = [f"<h2>{f'<b>{num}.</b>' if num else ''}{html.escape(title)}</h2>"]
    for p in parts:
        if isinstance(p, list):
            out.append("<ul>" + "".join(f"<li>{html.escape(x)}</li>" for x in p) + "</ul>")
        elif isinstance(p, tuple) and p[0] == "h3":
            out.append(f"<h3>{html.escape(p[1])}</h3>")
        elif isinstance(p, tuple) and p[0] == "addr":
            out.append(f'<div class="addr">{p[1]}</div>')
        elif isinstance(p, tuple) and p[0] == "table":     # ('table', [header, header], [[cell, cell], ...])
            head = "".join(f"<th>{html.escape(h)}</th>" for h in p[1])
            rows = "".join(f"<tr><td><b>{html.escape(a)}</b></td><td class=\"p\">{html.escape(b)}</td></tr>" for a, b in p[2])
            out.append(f'<table class="wt"><thead><tr>{head}</tr></thead><tbody>{rows}</tbody></table>')
        elif isinstance(p, tuple) and p[0] == "note":
            out.append(f'<p class="note">{html.escape(p[1])}</p>')
        else:
            out.append(f"<p>{html.escape(p)}</p>")
    return "<section>" + "".join(out) + "</section>"


# ---- Privacy Policy (riotel.in/privacy-policy, verbatim; phone corrected to the full 10 digits) ----
privacy = "".join([
    sec("Information We Collect", "We collect the following types of information when you interact with our site:",
        ("h3", "a. Personal Information"),
        ["Name", "Email address", "Phone number"],
        ("h3", "b. Non-Personal Information"),
        ["Browser type and version", "IP address", "Pages visited and time spent on the site", "Referring website", "Device information"], num=1),
    sec("How We Use Your Information", "We use your information to:",
        ["Respond to your enquiries and dealer requests", "Provide customer support",
         "Send product updates and promotional messages (if you opt-in)", "Improve our website and user experience",
         "Detect and prevent fraud or misuse"], num=2),
    sec("Sharing of Information", "We do not sell your personal information. However, we may share your data with:",
        ["IT service providers to host and maintain our website", "Legal authorities, if required by law"],
        "Each third party is bound by data protection and confidentiality obligations.", num=3),
    sec("Cookies and Tracking Technologies", "We use cookies and similar tools to:",
        ["Remember your preferences", "Track user behavior and site analytics"],
        "You can disable cookies in your browser settings, but this may affect functionality.", num=4),
    sec("Data Retention", "We retain your personal information only for as long as necessary to:",
        ["Fulfill the purposes described in this policy", "Comply with legal obligations", "Resolve disputes"], num=5),
    sec("Your Rights and Choices", "Depending on your jurisdiction, you may have the right to:",
        ["Access the data we hold about you", "Request correction or deletion of your data",
         "Opt-out of marketing communications", "Withdraw consent at any time (where applicable)"],
        "To exercise any of these rights, please contact us at support@riotel.in.", num=6),
    sec("Data Security", "We implement appropriate technical and organizational measures to protect your data, including:",
        ["SSL encryption", "Regular security audits"],
        "However, no method of transmission or storage is 100% secure.", num=7),
    sec("Third-Party Links", "Our site may contain links to third-party websites. We are not responsible for their privacy practices. "
        "Please review their privacy policies separately.", num=8),
    sec("Children's Privacy", "www.riotel.in is not intended for use by individuals under the age of 18. "
        "We do not knowingly collect data from children.", num=9),
    sec("Changes to This Policy", "We may update this Privacy Policy from time to time. "
        "Changes will be posted on this page with an updated effective date.", num=10),
    sec("Contact Us", "If you have any questions or concerns about this Privacy Policy, please contact us at:",
        ("addr", 'Website: <a href="https://www.riotel.in">www.riotel.in</a><br>Email: <a href="mailto:support@riotel.in">support@riotel.in</a><br>'
                 'Phone: <a href="tel:+918929224422">+91 89292 24422</a><br>'
                 "Address: D47, Sector-80, Noida, Gautam Buddha Nagar, Uttar Pradesh (201305)"), num=11),
])

# (The Refund Policy page was removed on 2026-12-29: the site does not sell online and the owner dropped the 7-day
#  return / full refund. /refund-policy/ now redirects to /warranty/.)

# ---- Warranty (2026-12-29, DRAFT for the owner to confirm: written on the usual terms of Indian keypad-phone and
#      mobile-accessory brands; periods per product type from the owner, 2026-12-29; keypad phones still to come) ----
DAYS365 = "365 Days Replacement Warranty*"
MONTHS6 = "6 Months Replacement Warranty"
PERIODS = [
    ("Keypad Mobile Phones", DAYS365),
    ("Chargers", DAYS365),
    ("Data Cables", MONTHS6),
    ("Earbuds", MONTHS6),
    ("Neckbands", MONTHS6),
    ("Headphones", DAYS365),
    ("Speakers", DAYS365),
]
CONTACT = ('Phone / WhatsApp: <a href="tel:+918929224422">+91 89292 24422</a><br>'
           'Email: <a href="mailto:info@riotel.in">info@riotel.in</a><br>'
           "Address: Scomt India Private Limited, D47, Sector-80, Noida, Gautam Buddha Nagar, Uttar Pradesh (201305)")
warranty = "".join([
    sec("Warranty Period",
        "Riotel keypad mobile phones and accessories (chargers, data cables, earbuds, neckbands, headphones and speakers) come with "
        "a replacement warranty that starts from the date of purchase shown on the invoice. The period depends on the type of product:",
        ("table", ["Product", "Warranty"], PERIODS),
        ("note", "*Subject to the terms on this page. The warranty period is also printed on the product box."), num=1),
    sec("What Is Covered",
        "The warranty covers manufacturing defects in material or workmanship that stop the product from working as intended under "
        "normal use, for example:",
        ["The phone or accessory does not switch on or charge",
         "The charging port, keypad, display, speaker or microphone stops working",
         "A charger or data cable stops charging or transferring data",
         "Earbuds, neckbands, headphones or speakers have no sound, no pairing or a charging fault"],
        "If the defect is confirmed, the product is replaced with the same model. If that model is no longer available, it is "
        "replaced with a model of equal or higher specification.", num=2),
    sec("What Is Not Covered", "The warranty does not cover:",
        ["Physical damage: broken, cracked, bent, crushed or dented products, including damage from a fall",
         "Liquid damage: water, moisture, rain, sweat beyond the product's rating, or corrosion",
         "Damage from fire, lightning, power surges, wrong voltage or the use of non-standard chargers",
         "Products opened, repaired or modified by anyone other than Riotel or its authorised service partner",
         "Products whose serial number, IMEI number or warranty sticker is missing, altered or unreadable",
         "Cables and wires that are cut, pulled, twisted, burnt or bitten by pets",
         "Normal wear and tear: scratches, fading, worn paint and other cosmetic marks",
         "Damage caused by misuse, negligence or use against the instructions in the user manual",
         "Loss of contacts, messages or other data stored on the phone"], num=3),
    sec("How to Claim Warranty",
        ["Keep the original invoice or bill safe: no warranty claim is accepted without it. Keep the product box too, if possible.",
         "Contact the dealer or shop you bought the product from, or contact Riotel directly (details below).",
         "Share your name, phone number, the product model, the IMEI or serial number (for phones), a photo of the invoice and a short "
         "description of the problem.",
         "Our team checks the product. Once the defect is confirmed, the replacement is arranged.",
         "For products bought on Flipkart or other online marketplaces, first use the marketplace's return or replacement option within "
         "its return window. After that, contact Riotel for warranty."], num=4),
    sec("Replacement Terms",
        ["Warranty is given only against a valid invoice or bill. Without a bill, no warranty claim is accepted.",
         "The warranty is for replacement only; it is not a cash refund.",
         "A replaced product is covered for the remaining period of the original warranty.",
         "The replaced (old) product becomes the property of Riotel.",
         "Please back up your contacts and data before handing over a phone. Riotel is not responsible for data loss.",
         "The decision on warranty eligibility is made after inspection by Riotel."], num=5),
    sec("Contact for Warranty", "For any warranty question or claim, reach us at:", ("addr", CONTACT), num=6),
])

pages = {
    "warranty.html": dict(title="Warranty", desc="Replacement warranty on Riotel keypad phones and accessories: what is covered and how to claim.",
                          body=warranty, on_w=' class="on"', on_p=""),
    "privacy-policy.html": dict(title="Privacy Policy", desc="How Riotel collects, uses and protects your information.",
                                body=privacy, on_w="", on_p=' class="on"'),
}
# the refund page no longer exists
old = os.path.join(SITE, "refund-policy.html")
if os.path.exists(old):
    os.remove(old)
    print("removed refund-policy.html")
for name, kw in pages.items():
    open(os.path.join(SITE, name), "w", encoding="utf-8").write(PAGE.format(**kw))
    print("wrote", name)
