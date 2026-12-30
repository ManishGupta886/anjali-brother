import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Gem, Leaf, ShieldCheck, Star, Truck } from "lucide-react";
import { cn } from "../utils/cn";
import { BUSINESS, FEATURE_STRIP, HERO_SLIDES, waLink } from "../data/site";
import { Avatar, Stars, WhatsAppIcon } from "../components/ui";

const ICONS = { leaf: Leaf, diamond: Gem, truck: Truck, shield: ShieldCheck } as const;

function goSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | null>(null);
  const count = HERO_SLIDES.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  useEffect(() => {
    if (paused) return;
    timer.current = window.setInterval(next, 6500);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [next, paused, index]);

  return (
    <>
      <section
        id="home"
        className="relative isolate overflow-hidden bg-bark-950"
        aria-label="Welcome to Anaji Padmaji and Brothers"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Slides */}
        {HERO_SLIDES.map((slide, i) => (
          <div
            key={slide.id}
            className={cn(
              "relative transition-opacity duration-[1100ms] ease-out",
              i === index ? "relative z-10 opacity-100" : "absolute inset-0 z-0 opacity-0",
            )}
            aria-hidden={i !== index}
          >
            <div className="relative h-[660px] w-full sm:h-[620px] lg:h-[min(80vh,740px)]">
              <img
                src={slide.image}
                alt={slide.titleTop}
                className={cn("absolute inset-0 h-full w-full object-cover object-center", i === index && "animate-kenburns")}
                fetchPriority={i === 0 ? "high" : "auto"}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-bark-950/92 via-bark-950/62 to-bark-950/15" />
              <div className="absolute inset-0 bg-gradient-to-t from-bark-950/85 via-transparent to-bark-950/25" />

              <div className="container-x relative z-10 flex h-full items-center">
                <div className="max-w-2xl pb-10 pt-14 sm:pb-16">
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold-300/40 bg-bark-950/45 px-4 py-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.24em] text-gold-200 backdrop-blur sm:text-[11.5px]">
                    <Leaf className="h-3.5 w-3.5 text-gold-400" />
                    {slide.eyebrow}
                  </span>

                  <h1 className="mt-4 font-display text-[2.35rem] font-black leading-[1.04] text-shadow-warm sm:text-6xl lg:text-[4.35rem]">
                    <span className="block text-cream-50">{slide.titleTop}</span>
                    <span className="text-gold-gradient mt-1 block italic">{slide.titleAccent}</span>
                  </h1>

                  <p className="mt-4 max-w-xl text-[14px] font-medium leading-relaxed text-cream-100/90 sm:mt-5 sm:text-lg">
                    {slide.subtitle}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button type="button" onClick={() => goSection(slide.ctaPrimary.target)} className="btn btn-gold !px-6 !py-3.5 text-[15px]">
                      {slide.ctaPrimary.label}
                      <ArrowRight className="h-5 w-5" />
                    </button>
                    {slide.ctaSecondary.wa ? (
                      <a
                        href={waLink("Namaste! I want to know more about your cane products, exercise lathi and webbing rolls.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-wa !px-6 !py-3.5 text-[15px]"
                      >
                        <WhatsAppIcon className="h-5 w-5" /> {slide.ctaSecondary.label}
                      </a>
                    ) : (
                      <button type="button" onClick={() => goSection(slide.ctaSecondary.target!)} className="btn btn-outline-gold !px-6 !py-3.5 text-[15px]">
                        {slide.ctaSecondary.label}
                      </button>
                    )}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <div className="flex -space-x-2.5">
                      {["Neha Desai", "Amit Mehta", "Priya Patel", "Rahul Sharma"].map((n, k) => (
                        <Avatar key={n} name={n} hue={[28, 205, 340, 150][k]} size={38} />
                      ))}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <Stars value={4.8} size={16} />
                        <span className="text-sm font-black text-gold-300">4.8/5</span>
                      </div>
                      <p className="text-[11.5px] font-semibold text-cream-200/85">Based on 1000+ Google &amp; store reviews</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-gold-200/30 bg-bark-950/45 text-cream-50 backdrop-blur transition hover:bg-gold-500 hover:text-bark-950 md:grid"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-gold-200/30 bg-bark-950/45 text-cream-50 backdrop-blur transition hover:bg-gold-500 hover:text-bark-950 md:grid"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Dots + counter */}
        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={cn(
                "h-2.5 rounded-full transition-all duration-500",
                i === index ? "w-9 bg-gradient-to-r from-gold-300 to-gold-600 shadow-gold" : "w-2.5 bg-cream-100/55 hover:bg-cream-100",
              )}
            />
          ))}
        </div>
        <div className="absolute bottom-5 right-5 z-20 hidden items-center gap-1.5 rounded-full bg-bark-950/55 px-3 py-1.5 text-xs font-extrabold text-gold-200 backdrop-blur lg:flex">
          <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </div>
      </section>

      {/* ===== Feature strip ===== */}
      <div className="relative z-20 border-b border-gold-700/15 bg-cream-100">
        <div className="container-x grid grid-cols-2 gap-2.5 py-5 sm:gap-3 lg:grid-cols-4 lg:py-7">
          {FEATURE_STRIP.map((f) => {
            const Icon = ICONS[f.icon];
            return (
              <div
                key={f.title}
                className="hover-lift flex items-center gap-3 rounded-2xl border border-gold-700/15 bg-gradient-to-b from-cream-50 to-cream-100 p-3 shadow-card sm:p-4"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-b from-gold-300 to-gold-600 text-bark-950 shadow-gold sm:h-12 sm:w-12">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.1} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] font-black leading-tight text-bark-950 sm:text-[14px]">{f.title}</span>
                  <span className="mt-0.5 hidden truncate text-[11px] font-semibold text-bark-600 sm:block">{f.text}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Announcement marquee */}
      <div className="overflow-hidden border-b border-gold-700/30 bg-gradient-to-r from-bark-950 via-bark-800 to-bark-950 py-2.5">
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex items-center gap-10" aria-hidden={dup === 1}>
              {[
                "🪵 Exercise Cane Lathi — 4 Feet · 5 Feet · 6 Feet",
                "🧺 Cane Webbing Roll — 1.5 ft × 50 ft & 2 ft × 50 ft",
                "🚚 Safe Delivery Across Gujarat",
                "🛠️ Custom Cane Furniture Orders Welcome",
                "★ 4.8/5 Rated by 1000+ Customers",
                `📞 Order on WhatsApp ${BUSINESS.phoneDisplay}`,
              ].map((t) => (
                <span key={t} className="flex items-center gap-10 text-[12px] font-extrabold uppercase tracking-[0.16em] text-gold-200/90">
                  {t}
                  <Leaf className="h-3.5 w-3.5 text-gold-500" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
