import { ArrowRight, Armchair, Boxes, Check, PenTool, Ruler } from "lucide-react";
import { ARCHITECT_SERVICES, IMAGES, PROCESS_STEPS, waLink } from "../data/site";
import { useStore } from "../store/StoreContext";
import { Reveal, SectionHeading, WhatsAppIcon } from "../components/ui";

const ICONS = { ruler: Ruler, armchair: Armchair, roll: Boxes, pen: PenTool } as const;
const CLIENT_TYPES = ["Luxury Homes", "Boutique Resorts", "Cafés & Restaurants", "Hotels", "Corporate Offices", "Heritage Renovation", "Event & Wedding Décor", "Interior Studios"];

export default function Architects() {
  const { setContactPrefill } = useStore();
  const goContact = () => {
    setContactPrefill({
      subject: "Architect / Designer Collaboration",
      message:
        "Namaste Chandrakant Ji,\nI am an architect/interior designer working on a project. Please share your cane panel, furniture & webbing-roll trade catalogue and rates.",
    });
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="architects" className="scroll-mt-24 bg-cream-100" aria-label="Architects and interior designers">
      {/* Hero split (mock page 3 top) */}
      <div className="brown-panel grain relative overflow-hidden">
        <div className="container-x relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <Reveal>
            <span className="eyebrow-light">
              <Ruler className="h-4 w-4" /> For Architects · Interior Designers · Builders
            </span>
            <h2 className="mt-4 font-display text-4xl font-black leading-[1.05] text-cream-50 sm:text-5xl lg:text-[3.6rem]">
              Collaborate with <span className="text-gold-gradient">Anaji Padmaji &amp; Brothers</span>
            </h2>
            <p className="mt-4 max-w-xl text-lg font-medium text-cream-200/90">
              Timeless cane craftsmanship for inspired spaces — custom weaving, bulk furniture and steady webbing-roll supply, all from one Ahmedabad workshop since 1956.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={goContact} className="btn btn-gold !px-7 !py-3.5 text-[15px]">
                Contact Us <ArrowRight className="h-5 w-5" />
              </button>
              <a
                href={waLink("Namaste! I am an architect/interior designer and want to collaborate on cane work for my project.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-gold !px-7 !py-3.5 text-[15px]"
              >
                <WhatsAppIcon className="h-5 w-5" /> Project WhatsApp
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {["Trade pricing", "Custom drawings", "PAN-India dispatch"].map((t) => (
                <span key={t} className="inline-flex items-center gap-2 text-[13px] font-bold text-gold-200">
                  <Check className="h-4 w-4 text-gold-400" strokeWidth={3} /> {t}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150} className="relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-4 rounded-[2.5rem] border-2 border-dashed border-gold-400/40" aria-hidden />
              <div className="relative overflow-hidden rounded-[2rem] shadow-warm">
                <img src={IMAGES.heroPlantsChair} alt="Heritage cane armchair in a plant-filled architect space" className="aspect-[4/4.4] w-full object-cover sm:aspect-[4/3.6]" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-bark-950/55 to-transparent" />
              </div>
              <div className="anim-float-y absolute -bottom-5 -left-3 rounded-2xl border border-gold-400/40 bg-cream-50 px-5 py-3.5 shadow-warm sm:-left-8">
                <p className="font-display text-3xl font-black text-gold-700">100+</p>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-bark-700">Projects Furnished</p>
              </div>
              <div className="anim-float-y absolute -right-2 -top-5 rounded-2xl bg-bark-950/85 px-4 py-3 text-center shadow-warm backdrop-blur sm:-right-6" style={{ animationDelay: "1.4s" }}>
                <p className="font-display text-2xl font-black text-gold-300">70 yrs</p>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-cream-200/85">of Cane Legacy</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* client marquee */}
        <div className="relative border-t border-gold-500/20 bg-bark-950/55 py-3.5">
          <div className="flex w-max animate-marquee items-center gap-12 whitespace-nowrap">
            {[...CLIENT_TYPES, ...CLIENT_TYPES].map((t, i) => (
              <span key={t + i} className="flex items-center gap-12 text-[12px] font-extrabold uppercase tracking-[0.22em] text-gold-200/75">
                {t} <span className="text-gold-500">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Split content (mock page 3 lower) */}
      <div className="container-x section-pad">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="eyebrow">Design · Supply · Craft</span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-bark-950 sm:text-[2.7rem]">
              Let&apos;s create spaces that celebrate <span className="text-gold-gradient italic">tradition, craftsmanship and design together.</span>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-bark-700">
              We collaborate with architecture studios, interior designers, café owners and hospitality brands as a
              dedicated cane-craft partner — from a single custom chair to full fit-outs and continuous webbing-roll supply.
              Share your floor plans, mood boards or BOQ and our owner will respond with feasibility, timelines and honest pricing.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {ARCHITECT_SERVICES.map((s) => {
                const Icon = ICONS[s.icon as keyof typeof ICONS];
                return (
                  <div key={s.title} className="hover-lift rounded-2xl border border-gold-700/18 bg-white/80 p-5 shadow-card">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-b from-gold-300 to-gold-600 text-bark-950 shadow-gold">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3 text-[15px] font-black text-bark-950">{s.title}</h3>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-bark-600">{s.text}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] shadow-warm">
                <img src={IMAGES.diningCane} alt="Cane webbing dining chair at a designer dining table" className="aspect-[4/3.4] w-full object-cover" loading="lazy" />
              </div>
              <div className="absolute -bottom-6 -left-3 hidden max-w-[240px] rounded-2xl border border-gold-600/25 bg-cream-50 p-5 shadow-warm sm:block lg:-left-10">
                <p className="font-display text-lg font-black leading-snug text-bark-950">“The best cane-work partner for restoration &amp; new builds.”</p>
                <p className="mt-2 text-[11px] font-extrabold uppercase tracking-wider text-gold-700">— Ahmedabad Interior Studio</p>
              </div>
              <img src={IMAGES.weaveHex} alt="Cane hex mesh detail" className="absolute -right-4 -top-6 hidden h-28 w-28 rounded-2xl border-4 border-cream-100 object-cover shadow-warm lg:block" loading="lazy" />
            </div>
          </Reveal>
        </div>

        {/* Process */}
        <div className="mt-16 lg:mt-24">
          <Reveal>
            <SectionHeading eyebrow="How We Work Together" title="From Drawing to" highlight="Delivery in 4 Steps" />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((s, i) => (
              <Reveal key={s.no} delay={i * 90}>
                <div className="group relative h-full overflow-hidden rounded-[1.5rem] border border-gold-700/18 bg-gradient-to-b from-cream-50 to-cream-100 p-6 shadow-card transition hover:-translate-y-1.5 hover:shadow-warm">
                  <span className="font-display text-5xl font-black text-gold-300/70 transition group-hover:text-gold-400">{s.no}</span>
                  <h3 className="mt-2 text-lg font-black text-bark-950">{s.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-bark-600">{s.text}</p>
                  <span className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-gold-400 to-gold-700 transition-all duration-500 group-hover:w-full" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
