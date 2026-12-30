import { ArrowRight, Calendar, Gem, Leaf, Quote, Star } from "lucide-react";
import { BUSINESS, IMAGES, STATS, waLink } from "../data/site";
import { Reveal, SectionHeading, WhatsAppIcon } from "../components/ui";

const STAT_ICONS = { leaf: Leaf, diamond: Gem, calendar: Calendar, star: Star } as const;

export default function OwnerStory() {
  return (
    <section id="story" className="brown-panel grain relative scroll-mt-24 overflow-hidden py-14 sm:py-20 lg:py-24" aria-label="Our story and owner">
      <img src={IMAGES.craftsman} alt="" aria-hidden className="pointer-events-none absolute -left-32 top-24 h-[420px] w-[420px] rounded-full object-cover opacity-[0.12] [mask-image:radial-gradient(circle,#000,transparent_70%)]" />
      <img src={IMAGES.weaveBasket} alt="" aria-hidden className="pointer-events-none absolute -right-28 bottom-10 h-[380px] w-[380px] rounded-full object-cover opacity-[0.12] [mask-image:radial-gradient(circle,#000,transparent_70%)]" />

      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            light
            eyebrow="Owner · Workshop · Heritage"
            title="Our Story &"
            highlight="Legacy"
            subtitle="Over 70 Years of Craftsmanship · Established in 1956. From a small workshop in 1956 to a trusted name across Gujarat — Anaji Padmaji & Brothers has been a symbol of quality, heritage and dedication in handwoven cane."
          />
        </Reveal>

        {/* Owner card */}
        <Reveal className="mt-12">
          <div className="paper-card grid overflow-hidden rounded-[2rem] shadow-warm lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative min-h-[380px] lg:min-h-[560px]">
              <img src={IMAGES.owner} alt={`${BUSINESS.ownerFull}, Owner of Anaji Padmaji & Brothers, in the cane workshop`} className="absolute inset-0 h-full w-full object-cover object-top" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-bark-950/70 via-transparent to-transparent lg:bg-gradient-to-r" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                <div className="rounded-2xl border border-gold-300/40 bg-bark-950/70 px-4 py-3 backdrop-blur">
                  <p className="font-display text-2xl font-black leading-none text-gold-300">Since 1956</p>
                  <p className="mt-1 text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-cream-200/90">Ahmedabad · Gujarat</p>
                </div>
                <span className="chip chip-gold shadow-lg">3rd Generation Craft</span>
              </div>
            </div>

            <div className="p-6 sm:p-10 lg:p-12">
              <span className="eyebrow"><Quote className="h-4 w-4" /> Meet the Owner</span>
              <h3 className="mt-2 font-display text-3xl font-black text-bark-950 sm:text-4xl">{BUSINESS.ownerFull}</h3>
              <p className="mt-1 text-sm font-extrabold uppercase tracking-[0.16em] text-gold-700">{BUSINESS.role}</p>

              <div className="mt-5 space-y-4 text-[14.5px] leading-relaxed text-bark-800/95">
                <p>
                  Ahmedabad &amp; Gujarat&apos;s premier cane furniture manufacturer — we prepare premium cane goods including
                  <strong className="text-bark-950"> cane sofa sets, cane rocking chairs, cane chairs, dining sets, jhulas (swings)</strong>, and raw materials such as
                  <strong className="text-bark-950"> rattan webbing rolls and shital pati rolls</strong>.
                </p>
                <p>
                  Every masterpiece is meticulously handcrafted from the highest quality <strong className="text-bark-950">JAT and RADAING Cane material</strong> right here in Ahmedabad.
                  Today the workshop also supplies gyms and akhadas with balanced exercise lathi in 4 ft, 5 ft and 6 ft sizes, and architects &amp; manufacturers with
                  <strong className="text-bark-950"> 1.5 ft × 50 ft and 2 ft × 50 ft cane webbing rolls</strong>.
                </p>
                <p className="font-display text-lg italic text-bark-800">
                  “हस्तशिल्प की पहचान, गुणवत्ता का वादा!” — our craft is our identity, quality is our promise.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href={`tel:+${BUSINESS.phoneIntl}`} className="btn btn-dark">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gold-400 text-bark-950">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  Call {BUSINESS.phoneDisplay}
                </a>
                <a
                  href={waLink(`Namaste ${BUSINESS.owner.split(" ")[0]} Ji! I would like to visit the Shahibaug showroom/workshop. What time are you available?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-wa"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Fix a Showroom Visit
                </a>
              </div>

              <p className="mt-7 font-display text-3xl font-bold italic text-gold-700/90">— C. S. Prajapati</p>
            </div>
          </div>
        </Reveal>

        {/* Workshop strip + stats */}
        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="relative h-64 overflow-hidden rounded-[2rem] shadow-warm sm:h-80">
              <img src={IMAGES.artisanHands} alt="Senior artisan hands weaving a cane basket in the workshop" className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-r from-bark-950/80 via-bark-950/25 to-transparent" />
              <div className="absolute inset-y-0 left-0 flex max-w-md flex-col justify-center p-7 sm:p-10">
                <p className="font-display text-2xl font-black leading-snug text-cream-50 sm:text-3xl">
                  “Every cane passes through skilled hands — bending, weaving, polishing, testing.”
                </p>
                <p className="mt-3 text-xs font-extrabold uppercase tracking-[0.22em] text-gold-300">Our Workshop · Shahibaug, Ahmedabad</p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {STATS.map((s, i) => {
              const Icon = STAT_ICONS[s.icon as keyof typeof STAT_ICONS];
              return (
                <Reveal key={s.label} delay={i * 90} className="h-full">
                  <div className="flex h-full flex-col items-center justify-center gap-2 rounded-[1.5rem] border border-gold-400/25 bg-cream-50/[0.06] p-5 text-center backdrop-blur transition hover:-translate-y-1 hover:border-gold-400/60 hover:bg-cream-50/[0.1]">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-b from-gold-300 to-gold-600 text-bark-950 shadow-gold">
                      <Icon className="h-6 w-6" />
                    </span>
                    <p className="font-display text-3xl font-black text-gold-gradient sm:text-4xl">{s.value}</p>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-cream-200/85">{s.label}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
