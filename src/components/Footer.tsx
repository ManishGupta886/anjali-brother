import { useState } from "react";
import { ArrowRight, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { BUSINESS, waLink } from "../data/site";
import { useStore } from "../store/StoreContext";
import { Leaf, Logo, SocialLinks, WhatsAppIcon } from "./ui";
import { browseCategory } from "../sections/HomePreview";

const QUICK_LINKS = [
  { label: "Home", target: "home" },
  { label: "Collections", target: "collections" },
  { label: "Lathi & Webbing Special", target: "special-range" },
  { label: "Architects", target: "architects" },
  { label: "Our Story & Owner", target: "story" },
  { label: "Customer Reviews", target: "reviews" },
  { label: "Brand Brochure", target: "brochure" },
  { label: "Contact / Order", target: "contact" },
];

const SHOP_LINKS = [
  { label: "Exercise Lathi (4·5·6 ft)", cat: "raw" },
  { label: "Cane Webbing Rolls (50 ft)", cat: "raw" },
  { label: "Cane Furniture", cat: "furniture" },
  { label: "Handwoven Accessories", cat: "accessories" },
  { label: "Cane Bags & Fashion", cat: "bags" },
];

export default function Footer() {
  const { pushToast, openQuickView } = useStore();
  const [email, setEmail] = useState("");

  const scroll = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      pushToast("Please enter a valid email address", "error");
      return;
    }
    pushToast("Dhanyavaad! You are subscribed to new cane designs & offers.");
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden bg-[#1c0e05] text-cream-100">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-700 via-gold-300 to-gold-700" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "radial-gradient(#e9ad2c 1px, transparent 1px)", backgroundSize: "22px 22px" }}
        aria-hidden
      />

      <div className="container-x relative grid gap-11 py-14 sm:py-16 lg:grid-cols-12">
        {/* Brand + newsletter */}
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-cream-200/80">
            Ahmedabad&apos;s family cane workshop since 1956 — handwoven furniture, exercise lathi in 4/5/6 ft and cane webbing rolls in 1.5×50 &amp; 2×50 ft.
            Tradition today, legacy forever.
          </p>
          <SocialLinks className="mt-5" />

          <form onSubmit={subscribe} className="mt-6">
            <label className="field-label !text-gold-200" htmlFor="ft-email">Get New Designs &amp; Bulk Offers</label>
            <div className="flex overflow-hidden rounded-full border border-gold-400/30 bg-bark-950/60 p-1.5 focus-within:border-gold-400/70">
              <Mail className="ml-3 h-4.5 w-4.5 self-center text-gold-400" />
              <input
                id="ft-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-transparent px-2.5 text-sm text-cream-50 outline-none placeholder:text-cream-200/45"
              />
              <button type="submit" aria-label="Subscribe" className="grid h-10 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-b from-gold-300 to-gold-600 text-bark-950 transition hover:scale-105 active:scale-95">
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>

        {/* Quick links */}
        <nav className="lg:col-span-2" aria-label="Footer quick links">
          <h3 className="font-display text-lg font-extrabold text-gold-300">Explore</h3>
          <span className="mt-2 block h-0.5 w-10 rounded bg-gold-500/70" />
          <ul className="mt-4 space-y-2.5">
            {QUICK_LINKS.map((l) => (
              <li key={l.label}>
                <button type="button" onClick={() => scroll(l.target)} className="group inline-flex items-center gap-2 text-[13.5px] font-semibold text-cream-200/80 transition hover:text-gold-300">
                  <ArrowRight className="h-3.5 w-3.5 text-gold-600 transition-transform group-hover:translate-x-1" />
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Shop links */}
        <nav className="lg:col-span-3" aria-label="Footer shop links">
          <h3 className="font-display text-lg font-extrabold text-gold-300">Shop by Category</h3>
          <span className="mt-2 block h-0.5 w-10 rounded bg-gold-500/70" />
          <ul className="mt-4 space-y-2.5">
            {SHOP_LINKS.map((l) => (
              <li key={l.label}>
                <button type="button" onClick={() => browseCategory(l.cat)} className="group inline-flex items-center gap-2 text-left text-[13.5px] font-semibold text-cream-200/80 transition hover:text-gold-300">
                  <Leaf className="h-3.5 w-3.5 text-gold-600" />
                  {l.label}
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => openQuickView("exercise-cane-lathi")} className="group inline-flex items-center gap-2 text-[13.5px] font-semibold text-gold-300 transition hover:text-gold-200">
                <ArrowRight className="h-3.5 w-3.5" /> Quick order: Lathi Sizes
              </button>
            </li>
            <li>
              <button type="button" onClick={() => openQuickView("cane-webbing-roll")} className="group inline-flex items-center gap-2 text-[13.5px] font-semibold text-gold-300 transition hover:text-gold-200">
                <ArrowRight className="h-3.5 w-3.5" /> Quick order: Webbing Rolls
              </button>
            </li>
          </ul>
        </nav>

        {/* Contact */}
        <div className="lg:col-span-3">
          <h3 className="font-display text-lg font-extrabold text-gold-300">Contact the Workshop</h3>
          <span className="mt-2 block h-0.5 w-10 rounded bg-gold-500/70" />
          <ul className="mt-4 space-y-3.5 text-[13.5px]">
            <li>
              <a href={`tel:+${BUSINESS.phoneIntl}`} className="group flex items-start gap-3 font-semibold text-cream-200/85 transition hover:text-gold-300">
                <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-400" />
                <span>{BUSINESS.phoneDisplay}<span className="block text-[11.5px] text-cream-200/60">Call / WhatsApp · Owner direct</span></span>
              </a>
            </li>
            <li>
              <a href={`mailto:${BUSINESS.email}`} className="group flex items-start gap-3 break-all font-semibold text-cream-200/85 transition hover:text-gold-300">
                <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-400" />
                {BUSINESS.email}
              </a>
            </li>
            <li className="flex items-start gap-3 font-semibold text-cream-200/85">
              <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-400" />
              {BUSINESS.addressFull}
            </li>
            <li className="flex items-start gap-3 font-semibold text-cream-200/85">
              <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-400" />
              {BUSINESS.hours}
            </li>
          </ul>
          <a
            href={waLink("Namaste! I want to visit the Anaji Padmaji & Brothers cane showroom in Shahibaug, Ahmedabad.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa btn-sm mt-5"
          >
            <WhatsAppIcon className="h-4 w-4" /> Get Location on WhatsApp
          </a>
        </div>
      </div>

      {/* bottom legal bar */}
      <div className="relative border-t border-gold-500/20 bg-bark-950/70">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-center md:flex-row md:text-left">
          <p className="text-[12px] font-semibold text-cream-200/70">
            © 2026 <span className="font-black text-cream-100">{BUSINESS.name}</span> · Estd. {BUSINESS.since}, Ahmedabad. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-[12px] font-bold text-cream-200/70">
            <a href="#/admin" className="transition hover:text-gold-300">Owner / Admin</a>
            <span className="h-3 w-px bg-gold-500/30" />
            <span>Digital Architecture &amp; Development by <span className="text-gold-300">AP Digital Studio</span></span>
          </div>
        </div>
      </div>

      {/* legacy strip */}
      <div className="relative border-t border-gold-500/35 bg-gradient-to-r from-[#2a1708] via-[#6b4413]/55 to-[#2a1708] py-3">
        <div className="container-x flex items-center justify-center gap-3 text-center">
          <Leaf className="h-4 w-4 shrink-0 text-gold-400" />
          <p className="font-display text-[13px] font-bold italic tracking-[0.08em] text-gold-200 sm:text-[15px]">
            Tradition Today, Legacy Forever.
          </p>
          <Leaf className="h-4 w-4 shrink-0 -scale-x-100 text-gold-400" />
        </div>
      </div>
    </footer>
  );
}
