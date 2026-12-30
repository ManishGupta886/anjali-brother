import { BUSINESS, IMAGES, inr, PRODUCTS } from "../data/site";

/**
 * Opens a print-optimised brand brochure in a new window.
 * The user can save it as PDF via the browser print dialog.
 * Bundled images are data-URIs in the production single-file build,
 * so the brochure is fully self-contained.
 */
export function downloadBrochure(): boolean {
  const win = window.open("", "_blank", "width=960,height=1240");
  if (!win) return false;

  const lathi = PRODUCTS.find((p) => p.id === "exercise-cane-lathi")!;
  const webbing = PRODUCTS.find((p) => p.id === "cane-webbing-roll")!;
  const img = (key: keyof typeof IMAGES) => IMAGES[key];

  const specialRows = [
    ...lathi.variants!.map((v) => `<tr><td>Exercise Cane Lathi</td><td><b>${v.label}</b></td><td>${v.detail ?? ""}</td><td class="price">${inr(v.price)}</td></tr>`),
    ...webbing.variants!.map((v) => `<tr><td>Cane Webbing Roll (50 ft)</td><td><b>${v.label}</b></td><td>${v.detail ?? ""}</td><td class="price">${inr(v.price)}</td></tr>`),
  ].join("");

  const collectionTiles: { key: keyof typeof IMAGES; title: string; sub: string }[] = [
    { key: "diningCane", title: "Dining Tables & Chairs", sub: "Elegant cane dining sets" },
    { key: "heroCozy", title: "Luxury Sofas & Daybeds", sub: "Premium handwoven sets" },
    { key: "outdoor", title: "Bamboo Gazebos & Outdoor", sub: "Resorts, cafés & gardens" },
    { key: "swingEgg", title: "Jhulas, Swings & Balcony", sub: "Egg swings & lounge sets" },
    { key: "armchairRattan", title: "Custom Handcrafted Pieces", sub: "Made to your design" },
    { key: "caneProcessing", title: "Raw Cane, Bamboo & Webbing", sub: "Wholesale supply" },
  ];
  const tiles = collectionTiles
    .map(
      (t) => `
      <div class="tile">
        <img src="${img(t.key)}" alt="${t.title}" />
        <div class="tile-mask">
          <b>${t.title}</b>
          <span>${t.sub}</span>
        </div>
      </div>`,
    )
    .join("");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${BUSINESS.name} — Brand Brochure 2026</title>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family: Georgia, 'Times New Roman', serif; color:#2a1708; background:#e9dcc0; }
  .page { width:210mm; min-height:297mm; margin:10px auto; background:#fdf6e6; padding:14mm 13mm; position:relative; overflow:hidden; box-shadow:0 10px 40px rgba(0,0,0,.35); }
  .topbar { background:#241308; color:#faf2dd; border-radius:14px; padding:12px 20px; display:flex; align-items:center; justify-content:space-between; }
  .brand { display:flex; align-items:center; gap:12px; }
  .crest { width:46px; height:46px; border-radius:50%; border:2px solid #e9ad2c; display:grid; place-items:center; font-weight:900; font-size:19px; color:#f1c552; background:radial-gradient(circle at 50% 35%,#4f2f16,#1d0f05); }
  .brand h1 { font-size:19px; line-height:1; }
  .brand h2 { font-size:15px; color:#f1c552; }
  .brand p { font-family:Arial,sans-serif; font-size:7.5px; letter-spacing:2px; text-transform:uppercase; color:#e8d6ad; margin-top:3px; }
  .topnav { font-family:Arial,sans-serif; font-size:9px; letter-spacing:1.5px; text-transform:uppercase; color:#e8d6ad; display:flex; gap:16px; }
  .hero { display:grid; grid-template-columns:1.15fr .85fr; gap:18px; margin-top:16px; }
  .hero img { width:100%; height:78mm; object-fit:cover; border-radius:16px; }
  .titlecard { text-align:center; padding:8px 6px; display:flex; flex-direction:column; justify-content:center; }
  .estd { font-family:Arial,sans-serif; letter-spacing:3px; font-size:10px; color:#9c5511; font-weight:bold; }
  .titlecard .name { font-size:40px; font-weight:900; line-height:1.02; margin-top:6px; color:#3a2110; }
  .titlecard .bros { font-size:17px; letter-spacing:7px; color:#a96f28; font-weight:bold; margin-top:4px; }
  .titlecard .since { font-family:Arial,sans-serif; font-size:9px; letter-spacing:2.5px; color:#6d411c; margin-top:8px; }
  .hindi { font-family:'Noto Serif Devanagari', Georgia, serif; font-size:17px; font-weight:bold; color:#8a551f; margin-top:12px; line-height:1.5; }
  .pill { margin-top:14px; background:#2a1708; color:#fdf3d6; border-radius:12px; padding:10px 14px; font-family:Arial,sans-serif; }
  .pill b { display:block; font-size:12.5px; }
  .pill span { font-size:9.5px; color:#e9c878; }
  .sect-title { text-align:center; font-family:Arial,sans-serif; font-size:12px; letter-spacing:3px; text-transform:uppercase; color:#8a551f; margin:20px 0 10px; font-weight:800; }
  .sect-title::before, .sect-title::after { content:' ❧ '; color:#c08a3c; }
  table { width:100%; border-collapse:collapse; font-family:Arial,sans-serif; font-size:10.5px; background:#fffdf4; border-radius:12px; overflow:hidden; }
  th { background:#4f2f16; color:#f6dc8c; text-align:left; padding:8px 10px; font-size:9.5px; letter-spacing:.6px; }
  td { padding:8px 10px; border-bottom:1px solid #e7d6ae; color:#3a2110; }
  tr:last-child td { border-bottom:0; }
  td.price { font-weight:800; color:#9c5511; white-space:nowrap; }
  .tiles { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; }
  .tile { position:relative; border-radius:12px; overflow:hidden; height:34mm; }
  .tile img { width:100%; height:100%; object-fit:cover; }
  .tile-mask { position:absolute; inset:0; background:linear-gradient(to top, rgba(28,14,5,.92), rgba(28,14,5,.05) 60%); color:#fff; display:flex; flex-direction:column; justify-content:flex-end; padding:8px 10px; }
  .tile-mask b { font-family:Arial,sans-serif; font-size:10px; line-height:1.25; }
  .tile-mask span { font-family:Arial,sans-serif; font-size:8px; color:#f1c552; margin-top:2px; }
  .values { text-align:center; font-family:Arial,sans-serif; font-size:10.5px; font-weight:700; color:#6d411c; letter-spacing:.4px; margin:18px 0 14px; }
  .values span { color:#c08a3c; padding:0 8px; }
  .contact { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; border-top:2px solid #c9a25b; padding-top:14px; }
  .cbox { display:flex; gap:10px; align-items:flex-start; }
  .cico { width:34px; height:34px; flex:none; border-radius:50%; background:#25D366; color:#fff; display:grid; place-items:center; font-family:Arial; font-weight:900; }
  .cico.brown { background:#4f2f16; color:#f1c552; }
  .cbox b { font-family:Arial,sans-serif; font-size:9px; letter-spacing:1.4px; text-transform:uppercase; color:#9c5511; display:block; }
  .cbox span { font-family:Arial,sans-serif; font-size:11px; font-weight:700; color:#2a1708; line-height:1.4; display:block; margin-top:2px; }
  .footer-tag { position:absolute; bottom:6mm; left:13mm; right:13mm; text-align:center; font-family:Georgia,serif; font-style:italic; font-weight:bold; color:#8a551f; border-top:1px solid #d8bd82; padding-top:8px; font-size:12px; letter-spacing:1px; }
  .cta-bar { margin-top:16px; background:linear-gradient(90deg,#241308,#4f2f16,#241308); border-radius:14px; padding:13px 18px; display:flex; justify-content:space-around; color:#f6dc8c; font-family:Arial,sans-serif; font-size:10.5px; font-weight:800; letter-spacing:1px; text-transform:uppercase; }
  .page2 { page-break-before:always; }
  .big-special { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-top:14px; }
  .special-card { border:1.5px solid #d3b271; border-radius:16px; overflow:hidden; background:#fffdf4; }
  .special-card img { width:100%; height:52mm; object-fit:cover; }
  .special-card div { padding:12px 14px; }
  .special-card h3 { font-size:16px; color:#3a2110; }
  .special-card p { font-family:Arial,sans-serif; font-size:9.5px; color:#6d411c; margin-top:5px; line-height:1.5; }
  .special-card .chips { margin-top:8px; display:flex; gap:6px; flex-wrap:wrap; }
  .special-card .chips span { font-family:Arial,sans-serif; font-size:9px; font-weight:800; background:#f4e2b4; color:#6b3814; border-radius:999px; padding:4px 9px; }
  .note { font-family:Arial,sans-serif; font-size:9px; color:#8a6d43; text-align:center; margin-top:12px; }
  @media print { body { background:#fff; } .page { margin:0; box-shadow:none; width:auto; min-height:auto; } }
</style>
</head>
<body>
  <section class="page">
    <div class="topbar">
      <div class="brand">
        <span class="crest">AP</span>
        <div>
          <h1>${BUSINESS.name.split("&")[0].trim()}</h1>
          <h2>&amp; Brothers</h2>
          <p>Estd. ${BUSINESS.since} · ${BUSINESS.years} Years of Excellence</p>
        </div>
      </div>
      <nav class="topnav"><span>Home</span><span>Collections</span><span>Architects</span><span>Contact</span></nav>
    </div>

    <div class="hero">
      <img src="${img("heroCozy")}" alt="Handwoven cane living room set" />
      <div class="titlecard">
        <div class="estd">ESTD. 1956</div>
        <div class="name">Anaji Padmaji</div>
        <div class="bros">&amp; BROTHERS</div>
        <div class="since">SINCE 1956 • 70 YEARS OF EXCELLENCE</div>
        <div class="hindi">हस्तशिल्प की पहचान,<br/>गुणवत्ता का वादा!</div>
        <div class="pill"><b>Premium Cane, Bamboo &amp; Handcrafted Furniture</b><span>For Homes · Resorts · Cafés · Luxury Spaces</span></div>
      </div>
    </div>

    <div class="sect-title">Exercise Lathi &amp; Cane Webbing Rolls — Size &amp; Price Chart</div>
    <table>
      <thead><tr><th>Product</th><th>Size</th><th>Details</th><th>Price</th></tr></thead>
      <tbody>${specialRows}</tbody>
    </table>

    <div class="sect-title">Our Handcrafted Collections</div>
    <div class="tiles">${tiles}</div>

    <div class="values">100% Natural <span>✦</span> Eco-Friendly <span>✦</span> Sustainable <span>✦</span> Handcrafted with Pride in India</div>

    <div class="contact">
      <div class="cbox"><span class="cico brown">👤</span><div><b>Owner</b><span>${BUSINESS.owner}<br/>${BUSINESS.role}</span></div></div>
      <div class="cbox"><span class="cico">✆</span><div><b>Call / WhatsApp</b><span>${BUSINESS.phoneDisplay}</span></div></div>
      <div class="cbox"><span class="cico brown">⚲</span><div><b>Visit Showroom</b><span>${BUSINESS.addressLine},<br/>${BUSINESS.region}</span></div></div>
    </div>

    <div class="cta-bar"><span>🌐 Visit Website</span><span>🛒 Shop Collections</span><span>⬇ Download Brochure</span></div>
    <div class="footer-tag">🌿 Tradition Today, Legacy Forever. 🌿</div>
  </section>

  <section class="page page2">
    <div class="topbar">
      <div class="brand"><span class="crest">AP</span><div><h1>Our Star Products</h1><h2>Exercise &amp; Raw Cane Range</h2></div></div>
      <nav class="topnav"><span>${BUSINESS.phoneDisplay}</span></nav>
    </div>
    <div class="big-special">
      <div class="special-card">
        <img src="${img("lathi")}" alt="Exercise cane lathi 4 5 6 feet" />
        <div>
          <h3>Premium Cane Exercise Lathi</h3>
          <p>Traditional rattan danda for exercise, yoga, akhada &amp; martial training. Straight, balanced &amp; splinter-free.</p>
          <div class="chips"><span>4 Feet — ${inr(lathi.variants![0].price)}</span><span>5 Feet — ${inr(lathi.variants![1].price)}</span><span>6 Feet — ${inr(lathi.variants![2].price)}</span></div>
        </div>
      </div>
      <div class="special-card">
        <img src="${img("webbingRoll")}" alt="Cane webbing roll 1.5x50 2x50 feet" />
        <div>
          <h3>Cane Webbing Rolls (Hex Mesh)</h3>
          <p>Genuine machine-woven rattan cane webbing — for chair restoration, cabinets, doors, headboards &amp; partitions.</p>
          <div class="chips"><span>1.5 ft × 50 ft — ${inr(webbing.variants![0].price)}</span><span>2 ft × 50 ft — ${inr(webbing.variants![1].price)}</span></div>
        </div>
      </div>
    </div>

    <div class="sect-title">Why Families &amp; Architects Choose Us</div>
    <table>
      <tbody>
        <tr><td>✔ 70 years of family craftsmanship (Estd. 1956)</td><td>✔ Highest-grade JAT &amp; RADAING cane material</td></tr>
        <tr><td>✔ Custom sizes, polish, fabric &amp; bulk orders</td><td>✔ Safe packing · Delivery across Gujarat &amp; pan-India</td></tr>
        <tr><td>✔ Furniture, accessories, bags &amp; raw cane under one roof</td><td>✔ Direct owner contact — fair, transparent pricing</td></tr>
      </tbody>
    </table>

    <div class="sect-title">Order in 3 Easy Steps</div>
    <table>
      <tbody>
        <tr><td><b>1.</b> Choose product &amp; size on the website</td><td><b>2.</b> Add to cart or WhatsApp ${BUSINESS.phoneDisplay}</td></tr>
        <tr><td><b>3.</b> Confirm address · Receive safely at your door</td><td>Owner: ${BUSINESS.owner}</td></tr>
      </tbody>
    </table>

    <p class="note">This brochure is generated from www.anajipadmajibrothers.in (demo web app). Prices are indicative 2026 retail rates inclusive of taxes; bulk &amp; trade pricing available on request. © 2026 ${BUSINESS.name}, ${BUSINESS.addressFull}</p>
    <div class="footer-tag">🌿 हस्तशिल्प की पहचान, गुणवत्ता का वादा! 🌿</div>
  </section>

  <script>
    window.addEventListener('load', function () {
      setTimeout(function () { try { window.print(); } catch (e) {} }, 650);
    });
  </script>
</body>
</html>`;

  win.document.open();
  win.document.write(html);
  win.document.close();
  return true;
}
