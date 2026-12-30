import { ArrowRight, ArrowUpRight, BadgeCheck, Quote } from "lucide-react";
import { CATEGORIES, IMAGES, PRODUCTS, SEED_REVIEWS } from "../data/site";
import { Avatar, LeafDivider, ProductCard, Reveal, SectionHeading, Stars } from "../components/ui";

function byId(id: string) {
  return PRODUCTS.find((p) => p.id === id)!;
}

export function browseCategory(cat: string) {
  window.dispatchEvent(new CustomEvent("ap:catalog-filter", { detail: cat }));
  document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
}

const HOME_ROW_1 = [
  "round-cane-tray-small",
  "round-cane-tray-large",
  "natural-cane-sticks",
  "wooden-brush-set-3",
  "handmade-cane-tote-bag",
];
const FURNITURE_ROW = ["royal-cane-sofa-set", "cane-dining-set-6", "classic-cane-rocking-chair", "outdoor-cane-furniture-set"];

export default function HomePreview() {
  const stripReviews = SEED_REVIEWS.slice(0, 4);
  return (
    <section className="relative scroll-mt-24 bg-cream-100 py-14 sm:py-20" aria-label="Collections preview">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Crafted with Care · Designed for Timelessness"
            title="Our"
            highlight="Collections"
            subtitle="From ₹100 everyday handwoven accessories to heirloom cane furniture — plus the exercise lathi and cane webbing rolls artisans and gyms ask for by name."
          />
        </Reveal>

        {/* Row 1 — exact mock home row */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:mt-12 lg:grid-cols-5">
          {HOME_ROW_1.map((id, i) => (
            <Reveal key={id} delay={i * 70}>
              <ProductCard product={byId(id)} />
            </Reveal>
          ))}
        </div>

        {/* Category tiles */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-14 lg:grid-cols-4">
          {CATEGORIES.filter((c) => c.id !== "all").map((c, i) => (
            <Reveal key={c.id} delay={i * 90}>
              <button
                type="button"
                onClick={() => browseCategory(c.id)}
                className="group relative block h-40 w-full overflow-hidden rounded-[1.4rem] text-left shadow-card sm:h-52"
                aria-label={`Browse ${c.label}`}
              >
                <img src={c.image} alt={c.label} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-[1.1s] group-hover:scale-110" />
                <span className="absolute inset-0 bg-gradient-to-t from-bark-950/92 via-bark-950/35 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-4">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-display text-[15px] font-extrabold leading-tight text-cream-50 sm:text-lg">{c.label}</span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold-400 text-bark-950 opacity-0 transition-all duration-300 group-hover:opacity-100 max-md:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                  <span className="mt-0.5 block text-[10.5px] font-bold text-gold-200/90 sm:text-[11.5px]">{c.blurb}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Cane furniture row */}
        <div className="mt-14 lg:mt-20">
          <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow"><span className="h-px w-6 bg-gold-700" /> Cane Furniture</span>
              <h3 className="mt-2 font-display text-3xl font-black text-bark-950 sm:text-4xl">
                Elegant, Durable &amp; <span className="text-gold-gradient italic">Timeless</span>
              </h3>
            </div>
            <button type="button" onClick={() => browseCategory("furniture")} className="btn btn-dark btn-sm">
              View All Furniture <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {FURNITURE_ROW.map((id, i) => (
              <Reveal key={id} delay={i * 80}>
                <ProductCard product={byId(id)} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* Featured project + imagery */}
        <div className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-12 lg:gap-5">
          <Reveal className="lg:col-span-4">
            <div className="brown-panel grain relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[1.75rem] p-7 shadow-warm sm:p-9">
              <img src={IMAGES.weaveHex} alt="" aria-hidden className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full object-cover opacity-20" />
              <span className="chip chip-gold relative w-fit">Featured Project</span>
              <div className="relative mt-8">
                <h3 className="font-display text-3xl font-black leading-[1.08] text-cream-50 sm:text-[2.6rem]">
                  Preserving Tradition in <span className="text-gold-gradient italic">Modern Spaces</span>
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-cream-200/85">
                  From heritage homes to cafés, resorts and architect-designed spaces — our cane work brings warmth,
                  sustainability and 70 years of Ahmedabad craft.
                </p>
                <button
                  type="button"
                  onClick={() => document.getElementById("architects")?.scrollIntoView({ behavior: "smooth" })}
                  className="btn btn-gold mt-6"
                >
                  Explore Projects <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {[
              { img: IMAGES.swingEgg, label: "Handwoven Jhulas & Swings", cat: "furniture" },
              { img: IMAGES.rocking, label: "Signature Rocking Chairs", cat: "furniture" },
              { img: IMAGES.weaveHex, label: "Cane Webbing & Raw Craft", cat: "raw" },
            ].map((t, i) => (
              <Reveal key={t.label} delay={i * 100} className="h-full">
                <button
                  type="button"
                  onClick={() => browseCategory(t.cat)}
                  className="group relative block h-60 w-full overflow-hidden rounded-[1.75rem] shadow-card sm:h-full sm:min-h-[300px]"
                >
                  <img src={t.img} alt={t.label} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-[1.1s] group-hover:scale-110" />
                  <span className="absolute inset-0 bg-gradient-to-t from-bark-950/85 via-transparent to-transparent" />
                  <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 text-left">
                    <span className="font-display text-lg font-extrabold leading-snug text-cream-50">{t.label}</span>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold-400 text-bark-950 transition group-hover:rotate-45">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Customer say strip */}
        <Reveal className="mt-12">
          <div className="paper-card flex flex-col items-center gap-5 rounded-[1.75rem] px-6 py-7 shadow-warm sm:px-10 lg:flex-row lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {stripReviews.map((r) => (
                  <Avatar key={r.id} name={r.name} hue={r.hue} size={46} />
                ))}
              </div>
              <div>
                <p className="flex items-center gap-2 text-[15px] font-black text-bark-950">
                  What Our Customers Say
                  <BadgeCheck className="h-5 w-5 text-gold-700" />
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <Stars value={4.8} size={16} />
                  <span className="text-sm font-black text-bark-900">4.8/5</span>
                  <span className="text-xs font-semibold text-bark-600">(Based on 1000+ Reviews)</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Quote className="hidden h-8 w-8 text-gold-600/60 sm:block" />
              <button
                type="button"
                onClick={() => document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" })}
                className="btn btn-gold"
              >
                View More Reviews <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 text-center">
          <LeafDivider className="mb-7" />
          <button
            type="button"
            onClick={() => document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" })}
            className="btn btn-dark !px-9 !py-4 text-base"
          >
            Browse Full Collection — 24+ Products <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
