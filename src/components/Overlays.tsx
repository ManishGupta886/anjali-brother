import { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Info,
  LayoutDashboard,
  Phone,
  Search,
  User,
  X,
  XCircle,
} from "lucide-react";
import { cn } from "../utils/cn";
import { BUSINESS, inr } from "../data/site";
import { useStore } from "../store/StoreContext";
import { Logo, WhatsAppIcon } from "./ui";
import { waLink } from "../data/site";

/* ================= Search overlay ================= */
const TRENDING = ["Exercise Lathi 6 Feet", "Cane Webbing Roll 2×50", "Rocking Chair", "Cane Tray", "Cane Bag", "Sofa Set"];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, products, openQuickView, pushToast } = useStore();
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  useEffect(() => {
    if (searchOpen) {
      setQ("");
      window.setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [searchOpen]);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    const tokens = query.split(/\s+/);
    return products
      .filter((p) => {
        const hay = [
          p.name,
          p.hindiName ?? "",
          p.tagline,
          p.category,
          p.badge ?? "",
          ...(p.variants?.map((v) => v.label) ?? []),
          ...p.features,
        ]
          .join(" ")
          .toLowerCase();
        return tokens.every((t) => hay.includes(t));
      })
      .slice(0, 9);
  }, [q, products]);

  if (!searchOpen) return null;

  const goProduct = (id: string) => {
    setSearchOpen(false);
    openQuickView(id);
  };
  const searchInCatalog = (query: string) => {
    setSearchOpen(false);
    window.dispatchEvent(new CustomEvent("ap:catalog-search", { detail: query }));
    document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
    pushToast(`Showing collection results for “${query}”`, "info");
  };

  return (
    <div className="fixed inset-0 z-[78]" role="dialog" aria-modal="true" aria-label="Search products">
      <div className="anim-overlay absolute inset-0 bg-bark-950/75 backdrop-blur-sm" onClick={() => setSearchOpen(false)} />
      <div className="anim-modal relative mx-auto mt-[7vh] w-[calc(100%-1.5rem)] max-w-2xl overflow-hidden rounded-3xl bg-cream-50 shadow-warm">
        <div className="flex items-center gap-3 border-b border-bark-700/12 px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-gold-700" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && q.trim()) searchInCatalog(q.trim());
            }}
            placeholder="Search lathi 4/5/6 ft, webbing 1.5×50 / 2×50, chairs, bags…"
            className="w-full bg-transparent text-[15px] font-medium text-bark-950 outline-none placeholder:text-bark-500/70"
            aria-label="Search products input"
          />
          <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search" className="grid h-9 w-9 place-items-center rounded-full bg-bark-900/5 text-bark-800 transition hover:bg-bark-900/10">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-4 sm:p-5">
          {q.trim() === "" ? (
            <div>
              <p className="mb-2.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-bark-500">Trending searches</p>
              <div className="flex flex-wrap gap-2">
                {TRENDING.map((t) => (
                  <button key={t} type="button" onClick={() => setQ(t)} className="rounded-full border border-gold-600/30 bg-gold-50 px-3.5 py-2 text-xs font-bold text-gold-900 transition hover:border-gold-600 hover:bg-gold-200/70">
                    {t}
                  </button>
                ))}
              </div>
              <p className="mb-2.5 mt-6 text-[11px] font-extrabold uppercase tracking-[0.2em] text-bark-500">Our heroes</p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {products.filter((p) => p.bestseller).slice(0, 4).map((p) => (
                  <button key={p.id} type="button" onClick={() => goProduct(p.id)} className="group overflow-hidden rounded-2xl border border-bark-700/12 bg-white text-left shadow-card transition hover:-translate-y-1 hover:shadow-warm">
                    <span className="block aspect-square overflow-hidden">
                      <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                    </span>
                    <span className="block p-2">
                      <span className="line-clamp-2 text-[11px] font-extrabold leading-tight text-bark-950">{p.name}</span>
                      <span className="mt-0.5 block text-[12px] font-black text-gold-800">{p.price > 0 ? inr(p.price) : "Quote"}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-bark-900/5 text-bark-500">
                <Search className="h-7 w-7" />
              </span>
              <p className="mt-4 font-display text-xl font-bold text-bark-950">No products match “{q}”</p>
              <p className="mt-1 text-sm text-bark-600">Try “lathi”, “webbing”, “rocking chair”, “tray” or “cane bag”.</p>
              <a
                href={waLink(`Namaste! I could not find “${q}” on the website. Please share details & price.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa btn-sm mt-5"
              >
                <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
              </a>
            </div>
          ) : (
            <ul className="space-y-1.5">
              {results.map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => goProduct(p.id)} className="group flex w-full items-center gap-3.5 rounded-2xl p-2 text-left transition hover:bg-gold-50">
                    <img src={p.image} alt="" className="h-16 w-16 shrink-0 rounded-xl object-cover shadow-card" />
                    <span className="min-w-0 flex-1">
                      <span className="line-clamp-1 block text-sm font-extrabold text-bark-950">{p.name}</span>
                      <span className="line-clamp-1 block text-xs text-bark-600">{p.tagline}</span>
                      <span className="mt-0.5 flex items-center gap-2 text-[13px]">
                        <span className="font-black text-gold-800">{p.price > 0 ? inr(p.price) : "Bulk quote"}</span>
                        {p.variants && <span className="rounded bg-gold-100 px-1.5 py-px text-[10px] font-extrabold text-gold-800">{p.variants.length} options</span>}
                      </span>
                    </span>
                    <ChevronRight className="h-5 w-5 shrink-0 text-bark-400 transition group-hover:translate-x-1 group-hover:text-gold-700" />
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <button type="button" onClick={() => searchInCatalog(q.trim())} className="btn btn-dark btn-block btn-sm">
                  See all collection results for “{q.trim()}”
                </button>
              </li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= Account modal ================= */
export function AccountModal() {
  const { accountOpen, setAccountOpen, profile, setProfile, orders, pushToast } = useStore();
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);

  useEffect(() => {
    if (accountOpen) {
      setName(profile.name);
      setPhone(profile.phone);
    }
  }, [accountOpen, profile.name, profile.phone]);

  if (!accountOpen) return null;

  return (
    <div className="fixed inset-0 z-[76] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label="My account">
      <div className="anim-overlay absolute inset-0 bg-bark-950/75 backdrop-blur-sm" onClick={() => setAccountOpen(false)} />
      <div className="anim-modal relative grid max-h-[92dvh] w-full max-w-3xl overflow-hidden rounded-t-[1.75rem] bg-cream-50 shadow-warm sm:rounded-[1.75rem] md:grid-cols-[0.85fr_1.15fr]">
        {/* Brand side */}
        <div className="brown-panel grain relative hidden flex-col justify-between p-7 md:flex">
          <Logo light />
          <div className="relative">
            <p className="font-hindi text-xl font-bold leading-relaxed text-gold-200">{BUSINESS.hindiTagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-cream-200/85">
              Family-run cane workshop since {BUSINESS.since}. Owner <span className="font-bold text-gold-300">{BUSINESS.owner}</span> personally handles custom &amp; bulk orders.
            </p>
            <a href={`tel:+${BUSINESS.phoneIntl}`} className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-gold-300 hover:text-gold-200">
              <Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}
            </a>
          </div>
          <a
            href="#/admin"
            onClick={() => setAccountOpen(false)}
            className="btn btn-outline-gold btn-block relative"
          >
            <LayoutDashboard className="h-4 w-4" /> Owner / Admin Dashboard
          </a>
        </div>

        {/* Account side */}
        <div className="flex max-h-[92dvh] flex-col overflow-y-auto p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2.5 font-display text-2xl font-black text-bark-950">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gold-100 text-gold-800">
                <User className="h-5 w-5" />
              </span>
              My Account
            </h3>
            <button type="button" onClick={() => setAccountOpen(false)} aria-label="Close account" className="grid h-9 w-9 place-items-center rounded-full bg-bark-900/5 text-bark-800 transition hover:bg-bark-900/10">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="field-label" htmlFor="acc-name">Your Name</label>
              <input id="acc-name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
            </div>
            <div>
              <label className="field-label" htmlFor="acc-phone">WhatsApp / Mobile</label>
              <input id="acc-phone" inputMode="numeric" maxLength={10} className="input" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit number" />
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setProfile({ name: name.trim(), phone });
              pushToast("Profile saved on this device");
            }}
            className="btn btn-dark btn-sm mt-3 self-start"
          >
            Save Profile
          </button>

          {/* Mobile admin entry */}
          <a href="#/admin" onClick={() => setAccountOpen(false)} className="btn btn-outline-gold btn-block mt-4 !text-bark-900 !border-gold-700/40 md:hidden">
            <LayoutDashboard className="h-4 w-4" /> Owner / Admin Dashboard
          </a>

          <div className="mt-6">
            <p className="mb-2.5 flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.18em] text-bark-600">
              <ClipboardList className="h-4 w-4 text-gold-700" /> My Orders on This Device ({orders.length})
            </p>
            {orders.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-bark-700/25 bg-white/60 p-6 text-center">
                <p className="text-sm font-semibold text-bark-600">No orders yet. Your checkout orders will appear here with live status.</p>
              </div>
            ) : (
              <ul className="space-y-2.5">
                {orders.map((o) => (
                  <li key={o.id} className="rounded-2xl border border-bark-700/12 bg-white p-3.5 shadow-card">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-black text-bark-950">{o.orderNo}</span>
                      <span
                        className={cn(
                          "chip",
                          o.status === "New" && "chip-gold",
                          o.status === "Confirmed" && "chip-green",
                          o.status === "Delivered" && "chip-brown",
                        )}
                      >
                        {o.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-bark-600">
                      {new Date(o.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })} · {o.lines.reduce((n, l) => n + l.qty, 0)} items ·{" "}
                      <span className="font-black text-bark-900">{inr(o.subtotal)}</span>
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= Toast stack ================= */
export function ToastStack() {
  const { toasts, dismissToast } = useStore();
  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-24 z-[90] flex flex-col items-center gap-2 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:items-end">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="anim-toast pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-gold-500/30 bg-bark-950/95 p-3.5 pr-3 text-cream-50 shadow-warm backdrop-blur"
          role="status"
        >
          {t.type === "success" && <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4ade80]" />}
          {t.type === "info" && <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />}
          {t.type === "error" && <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />}
          <p className="flex-1 text-[13px] font-semibold leading-snug">{t.message}</p>
          <button type="button" onClick={() => dismissToast(t.id)} aria-label="Dismiss notification" className="text-cream-200/70 transition hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
