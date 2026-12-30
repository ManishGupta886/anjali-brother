import { useEffect, useState } from "react";
import { Menu, Phone, Search, ShoppingCart, User, X } from "lucide-react";
import { cn } from "../utils/cn";
import { BUSINESS, waLink } from "../data/site";
import { useStore } from "../store/StoreContext";
import { Logo, WhatsAppIcon } from "./ui";

const NAV = [
  { id: "home", label: "Home" },
  { id: "collections", label: "Collections" },
  { id: "special-range", label: "Lathi & Webbing", highlight: true },
  { id: "architects", label: "Architects" },
  { id: "story", label: "Our Story" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

const SPY_IDS = ["home", "collections", "special-range", "architects", "story", "reviews", "brochure", "contact"];

export default function Header() {
  const { cartCount, setCartOpen, setSearchOpen, setAccountOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const y = window.scrollY + 150;
      let current = "home";
      for (const id of SPY_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const go = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="sticky top-0 z-50">
      {/* ===== Top utility row ===== */}
      <div
        className={cn(
          "brown-panel grain relative border-b border-gold-500/25 transition-shadow duration-300",
          scrolled && "shadow-[0_14px_38px_-18px_rgba(0,0,0,0.8)]",
        )}
      >
        <div className="container-x relative flex items-center gap-2.5 py-2.5 sm:gap-4 sm:py-3">
          <Logo light />

          {/* Desktop search trigger */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="group ml-auto hidden h-11 max-w-md flex-1 items-center gap-3 rounded-full border border-gold-200/25 bg-cream-50 px-4 text-left text-sm text-bark-500 shadow-inner transition hover:border-gold-400/70 md:flex lg:ml-10"
            aria-label="Search products"
          >
            <Search className="h-[18px] w-[18px] text-bark-600 transition group-hover:text-gold-700" />
            <span className="flex-1 truncate">Search for cane lathi, webbing roll, chair, bag…</span>
            <kbd className="hidden rounded-md border border-bark-700/20 bg-cream-200/70 px-1.5 py-0.5 text-[10px] font-bold text-bark-600 lg:block">
              ⌘K
            </kbd>
          </button>

          <div className="ml-auto flex items-center gap-2 md:ml-0 sm:gap-2.5">
            <a
              href={waLink("Namaste! I found Anaji Padmaji & Brothers website and want to enquire about cane products.")}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn !border-[#25d366]/50 !bg-[#25d366]/15 text-[#5be08a] hover:!bg-[#25d366]/25 max-sm:hidden"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>

            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              className="hidden items-center gap-2 rounded-full border border-gold-200/25 bg-cream-50/5 px-3.5 py-2.5 text-xs font-bold text-cream-100 transition hover:border-gold-300/60 hover:bg-gold-400/15 sm:inline-flex"
            >
              <User className="h-4 w-4 text-gold-300" />
              <span className="hidden lg:inline">My Account</span>
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-2 rounded-full border border-gold-200/25 bg-cream-50/5 px-3 py-2.5 text-xs font-bold text-cream-100 transition hover:border-gold-300/60 hover:bg-gold-400/15 sm:px-3.5"
              aria-label={`Open cart, ${cartCount} items`}
            >
              <ShoppingCart className="h-[18px] w-[18px] text-gold-300" />
              <span className="hidden lg:inline">Cart</span>
              <span
                className={cn(
                  "grid min-w-[20px] place-items-center rounded-full bg-red-600 px-1 text-[10px] font-extrabold text-white shadow ring-2 ring-bark-950 transition-transform",
                  cartCount > 0 && "scale-100",
                )}
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="icon-btn md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* ===== Desktop nav row ===== */}
        <div className="relative hidden border-t border-gold-500/20 bg-bark-950/45 md:block">
          <nav className="container-x flex items-center justify-between gap-4 py-2.5" aria-label="Primary">
            <ul className="flex items-center gap-5 lg:gap-7">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => go(n.id)}
                    className={cn("nav-link", active === n.id && "active", n.highlight && "!text-gold-300")}
                  >
                    {n.label}
                    {n.highlight && (
                      <span className="ml-1.5 rounded-full bg-gradient-to-b from-gold-300 to-gold-600 px-1.5 py-0.5 text-[8.5px] font-black uppercase tracking-wider text-bark-950">
                        New
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
            <a
              href={`tel:+${BUSINESS.phoneIntl}`}
              className="hidden items-center gap-2 text-xs font-bold text-cream-100/90 transition hover:text-gold-300 xl:inline-flex"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gold-400/15 text-gold-300">
                <Phone className="h-3.5 w-3.5" />
              </span>
              {BUSINESS.phoneDisplay}
            </a>
          </nav>
        </div>
      </div>

      {/* ===== Mobile search row ===== */}
      <div className="border-b border-gold-500/20 bg-bark-900 px-4 py-2 md:hidden">
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="flex h-10 w-full items-center gap-3 rounded-full bg-cream-50 px-4 text-sm text-bark-500"
          aria-label="Search products"
        >
          <Search className="h-4 w-4 text-bark-600" />
          <span className="flex-1 text-left truncate">Search lathi, webbing roll, cane chair…</span>
        </button>
      </div>

      {/* ===== Mobile menu ===== */}
      <div
        className={cn(
          "fixed inset-0 top-[126px] z-40 md:hidden",
          menuOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!menuOpen}
      >
        <div
          className={cn("absolute inset-0 bg-bark-950/70 backdrop-blur-sm transition-opacity", menuOpen ? "opacity-100" : "opacity-0")}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={cn(
            "brown-panel grain relative max-h-[calc(100dvh-126px)] overflow-y-auto rounded-b-[1.75rem] border-b-2 border-gold-500/40 px-5 pb-8 pt-3 shadow-warm transition-all duration-300",
            menuOpen ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0",
          )}
        >
          <nav aria-label="Mobile">
            <ul className="divide-y divide-gold-500/15">
              {NAV.map((n, i) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => go(n.id)}
                    className={cn(
                      "flex w-full items-center justify-between py-3.5 text-left font-display text-lg font-bold transition",
                      active === n.id ? "text-gold-300" : "text-cream-50",
                    )}
                    style={{ transitionDelay: `${i * 20}ms` }}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-[11px] font-sans font-extrabold text-gold-500/80">0{i + 1}</span>
                      {n.label}
                    </span>
                    {n.highlight && <span className="chip chip-gold">4·5·6 ft / 50 ft</span>}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <a href={`tel:+${BUSINESS.phoneIntl}`} className="btn btn-dark btn-sm">
              <Phone className="h-4 w-4 text-gold-300" /> Call Owner
            </a>
            <a
              href={waLink("Namaste! I want to enquire about your cane products.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-sm"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
          </div>
          <p className="mt-5 text-center text-xs leading-relaxed text-cream-200/75">
            {BUSINESS.addressFull}
            <br />
            {BUSINESS.hours}
          </p>
        </div>
      </div>
    </header>
  );
}

/* ================= Mobile bottom dock ================= */
export function MobileDock() {
  const { setSearchOpen, setCartOpen, cartCount, setContactPrefill } = useStore();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-gold-600/30 bg-bark-950/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_30px_-12px_rgba(0,0,0,0.7)] backdrop-blur md:hidden">
      <a href={`tel:+${BUSINESS.phoneIntl}`} className="flex flex-col items-center gap-1 py-2.5 text-[10px] font-bold text-cream-100/85 active:text-gold-300">
        <Phone className="h-5 w-5 text-gold-300" /> Call
      </a>
      <button type="button" onClick={() => setSearchOpen(true)} className="flex flex-col items-center gap-1 py-2.5 text-[10px] font-bold text-cream-100/85 active:text-gold-300">
        <Search className="h-5 w-5 text-gold-300" /> Search
      </button>
      <button type="button" onClick={() => setCartOpen(true)} className="relative flex flex-col items-center gap-1 py-2.5 text-[10px] font-bold text-cream-100/85 active:text-gold-300">
        <ShoppingCart className="h-5 w-5 text-gold-300" /> Cart
        <span className="absolute right-[26%] top-1 grid min-w-[17px] place-items-center rounded-full bg-red-600 px-1 text-[9px] font-black text-white">
          {cartCount}
        </span>
      </button>
      <button
        type="button"
        onClick={() => {
          setContactPrefill({ subject: "WhatsApp Quick Enquiry", message: "" });
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        }}
        className="flex flex-col items-center gap-1 py-2.5 text-[10px] font-bold text-cream-100/85 active:text-gold-300"
      >
        <WhatsAppIcon className="h-5 w-5 text-[#46dd77]" /> Enquire
      </button>
    </div>
  );
}
