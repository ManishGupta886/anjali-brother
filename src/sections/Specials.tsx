import { useState } from "react";
import { ArrowRight, Boxes, Check, Dumbbell, Minus, Plus, Ruler, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { cn } from "../utils/cn";
import { IMAGES, inr, PRODUCTS, waLink, type Product, type Variant } from "../data/site";
import { useStore } from "../store/StoreContext";
import { Reveal, SectionHeading, Stars, WhatsAppIcon } from "../components/ui";

/* ---------- Big showcase card for the two requested product lines ---------- */
function ShowcaseCard({ product, reverse = false }: { product: Product; reverse?: boolean }) {
  const { addItem, openQuickView } = useStore();
  const [variant, setVariant] = useState<Variant | undefined>(product.variants?.[0]);
  const [qty, setQty] = useState(1);
  const price = variant?.price ?? product.price;
  const mrp = variant?.mrp ?? product.mrp;
  const isLathi = product.id === "exercise-cane-lathi";

  return (
    <article className="paper-card group overflow-hidden rounded-[1.75rem] !border-gold-600/30 shadow-warm">
      <div className={cn("grid md:grid-cols-2", reverse && "md:[direction:rtl]")}>
        {/* Image */}
        <div className={cn("relative min-h-[280px] overflow-hidden md:min-h-[460px]", reverse && "md:[direction:ltr]")}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bark-950/55 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 chip chip-gold shadow-lg">{product.badge}</span>
          {/* Floating size badges */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
            {product.variants?.map((v, i) => (
              <span
                key={v.sku}
                className="anim-toast rounded-full border border-gold-200/50 bg-bark-950/70 px-3 py-1.5 text-[11px] font-black text-gold-200 backdrop-blur"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                {v.label}
              </span>
            ))}
          </div>
          <span className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-2xl bg-gold-400 text-bark-950 shadow-gold">
            {isLathi ? <Dumbbell className="h-6 w-6" /> : <Boxes className="h-6 w-6" />}
          </span>
        </div>

        {/* Content */}
        <div className={cn("flex flex-col p-6 sm:p-8", reverse && "md:[direction:ltr]")}>
          <div className="flex items-center gap-2">
            <Stars value={product.rating} size={15} />
            <span className="text-xs font-black text-bark-700">{product.rating.toFixed(1)} · {product.reviewCount} reviews</span>
          </div>
          <h3 className="mt-2 font-display text-[1.55rem] font-black leading-tight text-bark-950 sm:text-[1.85rem]">{product.name}</h3>
          {product.hindiName && <p className="font-hindi mt-0.5 text-base font-bold text-gold-700">{product.hindiName}</p>}
          <p className="mt-2.5 text-[13.5px] leading-relaxed text-bark-700/90">{product.tagline}. {product.features[0]}.</p>

          {/* Variant pills */}
          <div className="mt-4">
            <p className="field-label !mb-1.5">{isLathi ? "Choose Length (Feet)" : "Choose Roll Size"}</p>
            <div className={cn("grid gap-2", product.variants && product.variants.length >= 3 ? "grid-cols-3" : "grid-cols-2")}>
              {product.variants?.map((v) => (
                <button key={v.sku} type="button" onClick={() => setVariant(v)} className={cn("size-pill !px-2", variant?.sku === v.sku && "active")} aria-pressed={variant?.sku === v.sku}>
                  <span className="text-[12.5px] sm:text-[13.5px]">{v.label}</span>
                  <small className="!text-[10.5px] font-extrabold !text-gold-800">{inr(v.price)}</small>
                </button>
              ))}
            </div>
          </div>

          {/* Price + qty */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="font-display text-4xl font-black text-bark-950">{inr(price)}</span>
            {mrp && <span className="text-base font-semibold text-bark-500 line-through">{inr(mrp)}</span>}
            <span className="chip chip-green">{Math.round((1 - price / mrp!) * 100)}% OFF</span>
            <div className="ml-auto flex items-center rounded-full border border-bark-700/25 bg-white">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-10 w-10 place-items-center rounded-full hover:bg-cream-200 active:scale-90">
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center font-black">{qty}</span>
              <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(99, q + 1))} className="grid h-10 w-10 place-items-center rounded-full hover:bg-cream-200 active:scale-90">
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <button type="button" onClick={() => addItem(product, variant, qty)} className="btn btn-gold">
              <ShoppingBag className="h-4.5 w-4.5" /> Add to Cart
            </button>
            <button type="button" onClick={() => openQuickView(product.id)} className="btn btn-dark">
              Full Details <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={waLink(`Namaste Chandrakant Ji! I want to order ${product.name} — ${variant?.label ?? ""} × ${qty} at ${inr(price * qty)}. Please confirm.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa col-span-2"
            >
              <WhatsAppIcon className="h-5 w-5" /> Order {isLathi ? "Lathi" : "Webbing Roll"} on WhatsApp
            </a>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[11.5px] font-bold text-bark-700">
            <span className="inline-flex items-center gap-1"><Check className="h-3.5 w-3.5 text-green-700" strokeWidth={3} /> Ready stock</span>
            <span className="inline-flex items-center gap-1"><Truck className="h-3.5 w-3.5 text-gold-700" /> Gujarat + pan-India courier</span>
            <span className="inline-flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-gold-700" /> Quality checked</span>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---------- Size & price table ---------- */
function SizeTable() {
  const { addItem } = useStore();
  const lathi = PRODUCTS.find((p) => p.id === "exercise-cane-lathi")!;
  const webbing = PRODUCTS.find((p) => p.id === "cane-webbing-roll")!;
  const rows: { product: Product; variant: Variant; spec: string; tag: string }[] = [
    { product: lathi, variant: lathi.variants![0], spec: "≈ 122 cm · for beginners / kids", tag: "Exercise Lathi" },
    { product: lathi, variant: lathi.variants![1], spec: "≈ 152 cm · standard danda exercise", tag: "Exercise Lathi" },
    { product: lathi, variant: lathi.variants![2], spec: "≈ 183 cm · akhada / advanced training", tag: "Exercise Lathi" },
    { product: webbing, variant: webbing.variants![0], spec: "18 inch width × 50 feet length · hex mesh", tag: "Cane Webbing Roll" },
    { product: webbing, variant: webbing.variants![1], spec: "24 inch width × 50 feet length · hex mesh", tag: "Cane Webbing Roll" },
  ];
  return (
    <Reveal className="mt-8">
      <div className="overflow-hidden rounded-[1.5rem] border border-gold-600/30 bg-cream-50 shadow-warm">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-bark-950 to-bark-800 px-5 py-4 sm:px-7">
          <h3 className="flex items-center gap-2.5 font-display text-lg font-extrabold text-cream-50 sm:text-xl">
            <Ruler className="h-5 w-5 text-gold-300" /> Size, Price &amp; Availability Chart
          </h3>
          <span className="chip chip-gold">Latest 2026 Rates</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-bark-700/15 bg-gold-100/70 text-[11px] uppercase tracking-wider text-bark-700">
                <th className="px-5 py-3.5 font-extrabold sm:px-7">Product</th>
                <th className="px-4 py-3.5 font-extrabold">Size</th>
                <th className="px-4 py-3.5 font-extrabold">Best For</th>
                <th className="px-4 py-3.5 font-extrabold">Price</th>
                <th className="px-4 py-3.5 font-extrabold">Stock</th>
                <th className="px-5 py-3.5 text-right font-extrabold sm:px-7">Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.variant.sku} className="border-b border-bark-700/10 transition last:border-0 hover:bg-gold-50/80">
                  <td className="px-5 py-3.5 sm:px-7">
                    <span className="block text-[11px] font-black uppercase tracking-wide text-gold-700">{r.tag}</span>
                    <span className="block max-w-[220px] truncate text-[13px] font-extrabold text-bark-950">{r.product.name.split("—")[0]}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="rounded-lg bg-bark-900 px-2.5 py-1 text-[12.5px] font-black text-gold-200">{r.variant.label}</span>
                  </td>
                  <td className="max-w-[240px] px-4 py-3.5 text-[12.5px] font-semibold text-bark-700">{r.spec}</td>
                  <td className="px-4 py-3.5">
                    <span className="font-display text-base font-black text-bark-950">{inr(r.variant.price)}</span>
                    {r.variant.mrp && <span className="ml-1.5 text-[11.5px] text-bark-500 line-through">{inr(r.variant.mrp)}</span>}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-green-800">
                      <span className="h-2 w-2 rounded-full bg-green-600 shadow-[0_0_0_3px_rgba(22,163,74,0.18)]" /> In Stock
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right sm:px-7">
                    <button type="button" onClick={() => addItem(r.product, r.variant, 1)} className="btn btn-gold btn-sm">
                      <ShoppingBag className="h-4 w-4" /> Add
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- Section ---------- */
export default function Specials() {
  const lathi = PRODUCTS.find((p) => p.id === "exercise-cane-lathi")!;
  const webbing = PRODUCTS.find((p) => p.id === "cane-webbing-roll")!;
  const { setContactPrefill } = useStore();

  return (
    <section id="special-range" className="brown-panel grain relative scroll-mt-28 overflow-hidden py-14 sm:py-20">
      {/* decorative cane texture */}
      <img src={IMAGES.weaveHex} alt="" aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full object-cover opacity-[0.13] [mask-image:radial-gradient(circle,#000,transparent_70%)]" />
      <img src={IMAGES.lathi} alt="" aria-hidden className="pointer-events-none absolute -bottom-28 -left-24 h-96 w-72 object-cover opacity-[0.12] [mask-image:radial-gradient(circle,#000,transparent_72%)]" />

      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            light
            eyebrow="Most Wanted · Same Page Ordering"
            title="Exercise Lathi &"
            highlight="Cane Webbing Rolls"
            subtitle="Your exact requirements — premium cane exercise sticks in 4 Feet, 5 Feet and 6 Feet, plus genuine cane webbing mesh rolls in 1.5 ft × 50 ft and 2 ft × 50 ft — all available right here with retail & wholesale pricing."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-8">
          <Reveal><ShowcaseCard product={lathi} /></Reveal>
          <Reveal delay={120}><ShowcaseCard product={webbing} reverse /></Reveal>
        </div>

        <SizeTable />

        {/* Wholesale CTA */}
        <Reveal className="mt-8">
          <div className="relative flex flex-col items-center justify-between gap-5 overflow-hidden rounded-[1.5rem] border border-gold-400/40 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 p-6 text-center shadow-gold sm:p-8 lg:flex-row lg:text-left">
            <div className="flex items-center gap-4">
              <span className="hidden h-16 w-16 shrink-0 place-items-center rounded-2xl bg-bark-950 text-gold-300 shadow-warm sm:grid">
                <Boxes className="h-8 w-8" />
              </span>
              <div>
                <h3 className="font-display text-xl font-black text-bark-950 sm:text-2xl">Gyms · Akhadas · Architects · Furniture Makers — Bulk Rates Available</h3>
                <p className="mt-1 text-[13.5px] font-bold text-bark-900/80">
                  Special wholesale pricing on lathi cartons and webbing rolls, with steady stock &amp; pan-India transport. Talk directly to owner {`Chandrakant S. Prajapati`}.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setContactPrefill({ subject: "Bulk Trade Quote — Lathi / Webbing Rolls", message: "Namaste Chandrakant Ji,\nI need bulk rates for:\n• Exercise Lathi sizes: 4ft / 5ft / 6ft — quantity: ___\n• Cane Webbing Roll: 1.5×50 ft / 2×50 ft — quantity: ___\nPlease share trade price & transport." });
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn btn-dark"
              >
                Request Trade Quote <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={waLink("Namaste! I want bulk/wholesale rates for Exercise Lathi (4/5/6 ft) and Cane Webbing Rolls (1.5×50, 2×50 ft).")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
              >
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp Owner
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
