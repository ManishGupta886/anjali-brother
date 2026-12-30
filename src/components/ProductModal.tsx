import { useEffect, useMemo, useState } from "react";
import { Check, ChevronRight, Minus, Plus, ShieldCheck, Truck, X } from "lucide-react";
import { cn } from "../utils/cn";
import { inr, waLink, type Variant } from "../data/site";
import { useStore } from "../store/StoreContext";
import { Stars, WhatsAppIcon } from "./ui";

export default function ProductModal() {
  const { quickViewId, closeQuickView, products, addItem, setCheckoutOpen, setCartOpen, setContactPrefill } =
    useStore();
  const product = useMemo(() => products.find((p) => p.id === quickViewId) ?? null, [products, quickViewId]);

  const [variant, setVariant] = useState<Variant | undefined>(undefined);
  const [qty, setQty] = useState(1);
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    if (product) {
      setVariant(product.variants?.[0]);
      setQty(1);
      setImgIndex(0);
    }
  }, [product?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!product) return null;

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const price = variant?.price ?? product.price;
  const mrp = variant?.mrp ?? product.mrp;
  const discount = mrp && price > 0 ? Math.round((1 - price / mrp) * 100) : 0;

  const handleAdd = (openCart = false) => {
    addItem(product, variant, qty);
    if (openCart) {
      closeQuickView();
      setCartOpen(true);
    }
  };
  const handleBuyNow = () => {
    addItem(product, variant, qty);
    closeQuickView();
    setCheckoutOpen(true);
  };
  const handleQuote = () => {
    setContactPrefill({
      subject: `Bulk / Custom Quote — ${product.name}${variant ? ` (${variant.label})` : ""}`,
      message: `Namaste Chandrakant Ji,\nI am interested in ${product.name}${
        variant ? ` — ${variant.label}` : ""
      }. Please share the best bulk/wholesale price and delivery details.`,
    });
    closeQuickView();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="anim-overlay absolute inset-0 bg-bark-950/75 backdrop-blur-sm" onClick={closeQuickView} />

      <div className="anim-modal relative grid max-h-[92dvh] w-full max-w-5xl grid-rows-[auto_1fr] overflow-hidden rounded-t-[1.75rem] bg-cream-50 shadow-warm sm:rounded-[1.75rem] md:grid-cols-2 md:grid-rows-none md:max-h-[88vh]">
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close product details"
          className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-bark-950/70 text-cream-50 backdrop-blur transition hover:rotate-90 hover:bg-bark-950"
        >
          <X className="h-5 w-5" />
        </button>

        {/* ===== Gallery ===== */}
        <div className="relative min-h-[300px] bg-gradient-to-br from-cream-200 to-cream-300 md:min-h-full">
          <img
            src={gallery[imgIndex]}
            alt={`${product.name} — view ${imgIndex + 1}`}
            className="h-[320px] w-full object-cover sm:h-[420px] md:h-full md:max-h-[88vh]"
          />
          <div className="absolute left-4 top-4 flex flex-col gap-1.5">
            {product.badge && <span className="chip chip-gold shadow-lg">{product.badge}</span>}
            {discount > 0 && <span className="chip chip-red shadow-lg">{discount}% OFF</span>}
          </div>
          {gallery.length > 1 && (
            <div className="absolute inset-x-3 bottom-3 flex gap-2 overflow-x-auto no-scrollbar">
              {gallery.map((g, i) => (
                <button
                  key={g + i}
                  type="button"
                  onClick={() => setImgIndex(i)}
                  aria-label={`Show image ${i + 1}`}
                  className={cn(
                    "h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-cream-100 shadow transition",
                    imgIndex === i ? "border-gold-500 scale-105" : "border-white/70 opacity-85 hover:opacity-100",
                  )}
                >
                  <img src={g} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ===== Details ===== */}
        <div className="overflow-y-auto p-5 sm:p-8">
          <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-gold-700">
            <span>{product.category === "raw" ? "Lathi · Webbing · Raw Cane" : product.category}</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-bark-500">Anaji Padmaji &amp; Brothers</span>
          </div>

          <h3 className="mt-2 font-display text-2xl font-black leading-tight text-bark-950 sm:text-[1.75rem]">
            {product.name}
          </h3>
          {product.hindiName && <p className="font-hindi mt-1 text-base font-bold text-gold-700">{product.hindiName}</p>}

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <Stars value={product.rating} size={16} />
            <span className="text-sm font-extrabold text-bark-800">{product.rating.toFixed(1)}</span>
            <span className="text-xs font-semibold text-bark-500">· {product.reviewCount} verified reviews</span>
          </div>

          {/* Price */}
          <div className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-1 rounded-2xl border border-gold-300/50 bg-gradient-to-r from-gold-50 to-cream-100 p-4">
            <span className="font-display text-4xl font-black text-bark-950">{product.quoteOnly ? "Quote" : inr(price)}</span>
            {mrp && price > 0 && <span className="pb-1 text-base font-semibold text-bark-500 line-through">{inr(mrp)}</span>}
            {discount > 0 && (
              <span className="chip chip-green mb-1.5">Save {discount}%</span>
            )}
            {product.unit && <span className="w-full text-[11px] font-bold uppercase tracking-wide text-bark-600">{product.unit} · Inclusive of all taxes</span>}
          </div>

          <p className="mt-4 text-[14.5px] leading-relaxed text-bark-800/90">{product.description}</p>

          {/* Variants */}
          {product.variants && (
            <div className="mt-5">
              <p className="field-label">
                Select {product.id === "exercise-cane-lathi" ? "Length (Feet)" : product.id === "cane-webbing-roll" ? "Roll Size (Width × Length)" : "Option"}
              </p>
              <div className={cn("grid gap-2", product.variants.length >= 3 ? "grid-cols-3" : "grid-cols-2")}>
                {product.variants.map((v) => (
                  <button
                    key={v.sku}
                    type="button"
                    onClick={() => setVariant(v)}
                    className={cn("size-pill", variant?.sku === v.sku && "active")}
                    aria-pressed={variant?.sku === v.sku}
                  >
                    <span className="block text-[13px] sm:text-sm">{v.label}</span>
                    {v.detail && <small className="hidden sm:block">{v.detail}</small>}
                    <small className="!mt-1 font-extrabold !text-gold-800">{inr(v.price)}</small>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Qty + assurance */}
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full border-2 border-bark-700/20 bg-white">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-11 w-11 place-items-center rounded-l-full text-bark-800 transition hover:bg-cream-200 active:scale-90"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center font-display text-lg font-black">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                className="grid h-11 w-11 place-items-center rounded-r-full text-bark-800 transition hover:bg-cream-200 active:scale-90"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            {product.leadTime && (
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-bark-700">
                <Check className="h-4 w-4 text-green-700" /> {product.leadTime}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {product.quoteOnly ? (
              <>
                <button type="button" onClick={handleQuote} className="btn btn-gold">
                  Request Bulk Quote
                </button>
                <a
                  href={waLink(`Namaste! I want a wholesale quote for ${product.name}. My requirement is…`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-wa"
                >
                  <WhatsAppIcon /> WhatsApp Us
                </a>
              </>
            ) : (
              <>
                <button type="button" onClick={() => handleAdd(true)} className="btn btn-dark">
                  Add to Cart
                </button>
                <button type="button" onClick={handleBuyNow} className="btn btn-gold">
                  Buy Now · {inr(price * qty)}
                </button>
                <a
                  href={waLink(
                    `Namaste ${BUSINESS_OWNER}! I want to order: ${product.name}${variant ? ` (${variant.label})` : ""} × ${qty} — ${inr(
                      price * qty,
                    )}. Please confirm availability & delivery.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-wa sm:col-span-2"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Order instantly on WhatsApp
                </a>
              </>
            )}
          </div>

          {/* Features */}
          <ul className="mt-6 grid gap-2 border-t border-bark-700/10 pt-5 sm:grid-cols-2">
            {product.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-[13px] font-semibold text-bark-800">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-green-100 text-green-800">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl bg-bark-900/[0.04] p-3 text-[11.5px] font-bold text-bark-700">
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-gold-700" /> Quality checked before dispatch</span>
            <span className="inline-flex items-center gap-1.5"><Truck className="h-4 w-4 text-gold-700" /> Safe packing · Gujarat &amp; pan-India</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const BUSINESS_OWNER = "Chandrakant Ji";
