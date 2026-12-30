import { useState } from "react";
import { Download, Globe, Loader2, MapPin, Phone, ShoppingCart, User } from "lucide-react";
import { BUSINESS, IMAGES } from "../data/site";
import { downloadBrochure } from "../utils/brochure";
import { useStore } from "../store/StoreContext";
import { Leaf, Reveal } from "../components/ui";

const TILES = [
  { img: IMAGES.diningCane, title: "Dining Tables & Chairs", sub: "Elegant dining sets" },
  { img: IMAGES.heroCozy, title: "Luxury Sofas & Daybeds", sub: "Premium cane sets" },
  { img: IMAGES.outdoor, title: "Bamboo Gazebos & Pavilions", sub: "Resorts & gardens" },
  { img: IMAGES.swingEgg, title: "Jhulas, Swings & Balcony", sub: "Egg swings & sets" },
  { img: IMAGES.armchairRattan, title: "Custom Handcrafted Pieces", sub: "Made to your design" },
  { img: IMAGES.caneProcessing, title: "Raw Cane & Bamboo Supply", sub: "Wholesale material" },
];

export default function Brochure() {
  const { pushToast } = useStore();
  const [busy, setBusy] = useState(false);

  const onDownload = () => {
    setBusy(true);
    const ok = downloadBrochure();
    window.setTimeout(() => setBusy(false), 900);
    if (!ok) pushToast("Please allow pop-ups to download the brochure", "error");
    else pushToast("Brochure opened — choose “Save as PDF” in print dialog");
  };

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="brochure" className="relative scroll-mt-24 overflow-hidden bg-cream-200/60 py-14 sm:py-20" aria-label="Brand brochure">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(138,85,31,0.16) 1.1px, transparent 1.1px), radial-gradient(rgba(138,85,31,0.1) 1.1px, transparent 1.1px)",
          backgroundSize: "26px 26px, 26px 26px",
          backgroundPosition: "0 0, 13px 13px",
        }}
        aria-hidden
      />
      <div className="container-x relative">
        <Reveal className="mb-9 flex flex-col items-center justify-between gap-5 text-center lg:flex-row lg:text-left">
          <div>
            <span className="eyebrow"><Leaf className="h-3.5 w-3.5" /> Printable · Shareable · 2 Pages</span>
            <h2 className="mt-2 font-display text-3xl font-black text-bark-950 sm:text-5xl">
              Our Brand <span className="text-gold-gradient">Brochure</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm font-semibold text-bark-700 sm:text-base">
              A brochure-style overview of our handcrafted collections, the exercise lathi size chart and cane webbing roll rates — download as PDF or print instantly.
            </p>
          </div>
          <button type="button" onClick={onDownload} className="btn btn-gold !px-7 !py-4 text-base" disabled={busy}>
            {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <Download className="h-5 w-5" />}
            Download Brochure (PDF)
          </button>
        </Reveal>

        {/* ===== Brochure sheet (mock page 7) ===== */}
        <Reveal>
          <div className="overflow-hidden rounded-[1.5rem] border-[3px] border-bark-950/85 bg-cream-50 shadow-warm sm:rounded-[2.25rem]">
            {/* top bar */}
            <div className="brown-panel grain relative flex items-center justify-between gap-3 px-4 py-3 sm:px-7 sm:py-4">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-gold-400 bg-bark-950 font-display text-lg font-black text-gold-300 sm:h-13 sm:w-13">AP</span>
                <div className="leading-none">
                  <p className="font-display text-[15px] font-extrabold text-cream-50 sm:text-xl">Anaji Padmaji <span className="text-gold-300">&amp; Brothers</span></p>
                  <p className="mt-1 text-[7.5px] font-extrabold uppercase tracking-[0.22em] text-cream-200/75 sm:text-[9px]">Estd. 1956 · 70 Years of Excellence</p>
                </div>
              </div>
              <nav className="hidden items-center gap-6 text-[11px] font-extrabold uppercase tracking-[0.18em] text-cream-100/85 md:flex">
                {["Home", "Collections", "Architects", "Contact"].map((n) => (
                  <button key={n} type="button" onClick={() => scrollTo(n.toLowerCase())} className="transition hover:text-gold-300">
                    {n}
                  </button>
                ))}
              </nav>
              <button type="button" onClick={onDownload} aria-label="Download brochure" className="icon-btn !h-10 !w-10">
                <Download className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* main grid */}
            <div className="grid lg:grid-cols-12">
              {/* hero image */}
              <div className="relative min-h-[280px] lg:col-span-5 lg:min-h-[560px]">
                <img src={IMAGES.heroCozy} alt="Anaji Padmaji and Brothers handwoven cane living collection" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-bark-950/45 to-transparent lg:bg-gradient-to-r" />
                <span className="absolute bottom-4 left-4 chip chip-gold shadow-lg">Since 1956 · Ahmedabad</span>
              </div>

              {/* title block */}
              <div className="flex flex-col items-center justify-center px-6 py-9 text-center lg:col-span-3 lg:py-0">
                <span className="grid h-16 w-16 place-items-center rounded-full border-[2.5px] border-gold-600 bg-cream-100 font-display text-2xl font-black text-bark-900 shadow-card">AP</span>
                <p className="mt-2 text-[10px] font-extrabold tracking-[0.34em] text-gold-700">ESTD. 1956</p>
                <h3 className="mt-2 font-display text-4xl font-black leading-[1.02] text-bark-950 sm:text-[2.9rem]">
                  Anaji Padmaji
                </h3>
                <p className="mt-1.5 font-display text-lg font-bold tracking-[0.42em] text-gold-700 sm:text-xl">&amp; BROTHERS</p>
                <p className="mt-3 text-[9.5px] font-extrabold uppercase tracking-[0.24em] text-bark-700">Since 1956 · 70 Years of Excellence</p>
                <p className="font-hindi mt-4 text-[19px] font-bold leading-relaxed text-bark-800">
                  हस्तशिल्प की पहचान,
                  <br />
                  गुणवत्ता का वादा!
                </p>
              </div>

              {/* collection tiles */}
              <div className="flex flex-col gap-3 bg-cream-100/70 p-5 sm:p-7 lg:col-span-4">
                <div className="rounded-2xl bg-bark-950 px-5 py-3.5 text-center shadow-card">
                  <p className="font-display text-[15px] font-extrabold text-cream-50 sm:text-base">Premium Cane, Bamboo &amp; Handcrafted Furniture</p>
                  <p className="mt-0.5 text-[10.5px] font-bold text-gold-300">For Homes, Resorts, Cafés &amp; Luxury Spaces</p>
                </div>
                <p className="text-center text-[11px] font-black uppercase tracking-[0.26em] text-gold-800">Our Handcrafted Collections</p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                  {TILES.map((t) => (
                    <button key={t.title} type="button" onClick={() => scrollTo("collections")} className="group relative h-24 overflow-hidden rounded-xl text-left shadow-card sm:h-20 lg:h-24" title={t.title}>
                      <img src={t.img} alt={t.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                      <span className="absolute inset-0 bg-gradient-to-t from-bark-950/92 via-bark-950/25 to-transparent" />
                      <span className="absolute inset-x-1.5 bottom-1.5">
                        <span className="block text-[9.5px] font-black leading-tight text-cream-50 sm:text-[10px]">{t.title}</span>
                        <span className="block text-[8px] font-bold text-gold-300">{t.sub}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* action bar */}
            <div className="grid grid-cols-1 divide-y divide-gold-400/20 bg-gradient-to-r from-bark-950 via-bark-800 to-bark-950 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <button type="button" onClick={() => scrollTo("home")} className="group flex items-center justify-center gap-2.5 px-4 py-4 text-[12px] font-extrabold uppercase tracking-[0.14em] text-gold-200 transition hover:bg-gold-400/10 hover:text-gold-100">
                <Globe className="h-4.5 w-4.5 text-gold-400" /> Visit Website
              </button>
              <button type="button" onClick={() => scrollTo("collections")} className="group flex items-center justify-center gap-2.5 px-4 py-4 text-[12px] font-extrabold uppercase tracking-[0.14em] text-gold-200 transition hover:bg-gold-400/10 hover:text-gold-100">
                <ShoppingCart className="h-4.5 w-4.5 text-gold-400" /> Shop Collections
              </button>
              <button type="button" onClick={onDownload} className="group flex items-center justify-center gap-2.5 px-4 py-4 text-[12px] font-extrabold uppercase tracking-[0.14em] text-gold-200 transition hover:bg-gold-400/10 hover:text-gold-100">
                <Download className="h-4.5 w-4.5 text-gold-400" /> Download Brochure
              </button>
            </div>

            {/* values line */}
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 bg-cream-100 px-4 py-3 text-center text-[11px] font-extrabold text-bark-700 sm:text-[12.5px]">
              <span>100% Natural</span><Leaf className="h-3.5 w-3.5 text-gold-600" />
              <span>Eco-Friendly</span><Leaf className="h-3.5 w-3.5 text-gold-600" />
              <span>Sustainable</span><Leaf className="h-3.5 w-3.5 text-gold-600" />
              <span>Handcrafted with Pride in India</span>
            </div>

            {/* contact row */}
            <div className="grid gap-4 border-t-2 border-gold-700/30 bg-cream-50 px-6 py-6 sm:grid-cols-3 sm:px-10">
              <div className="flex items-center gap-3.5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-bark-900 text-gold-300 shadow-card"><User className="h-5 w-5" /></span>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gold-700">Owner</p>
                  <p className="text-[14px] font-black leading-tight text-bark-950">Chandrakant S. Prajapati</p>
                </div>
              </div>
              <a href={`tel:+${BUSINESS.phoneIntl}`} className="flex items-center gap-3.5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_24px_-10px_rgba(37,211,102,0.9)]"><Phone className="h-5 w-5" /></span>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gold-700">Call / WhatsApp</p>
                  <p className="text-[15px] font-black leading-tight text-bark-950">{BUSINESS.phoneDisplay}</p>
                </div>
              </a>
              <div className="flex items-center gap-3.5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-bark-900 text-gold-300 shadow-card"><MapPin className="h-5 w-5" /></span>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gold-700">Visit Our Showroom</p>
                  <p className="text-[13px] font-black leading-tight text-bark-950">Shahibaug, Ahmedabad - 380004, Gujarat, India</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
