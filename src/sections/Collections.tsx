import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "../utils/cn";
import { CATEGORIES } from "../data/site";
import { useStore } from "../store/StoreContext";
import { ProductCard, Reveal } from "../components/ui";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

export default function Collections() {
  const { products } = useStore();
  const [cat, setCat] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");

  useEffect(() => {
    const onSearch = (e: Event) => setQuery((e as CustomEvent<string>).detail ?? "");
    const onFilter = (e: Event) => setCat((e as CustomEvent<string>).detail ?? "all");
    window.addEventListener("ap:catalog-search", onSearch);
    window.addEventListener("ap:catalog-filter", onFilter);
    return () => {
      window.removeEventListener("ap:catalog-search", onSearch);
      window.removeEventListener("ap:catalog-filter", onFilter);
    };
  }, []);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: products.length };
    for (const p of products) map[p.category] = (map[p.category] ?? 0) + 1;
    return map;
  }, [products]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => (cat === "all" ? true : p.category === cat));
    if (q) {
      list = list.filter((p) =>
        [p.name, p.tagline, p.badge ?? "", ...(p.variants?.map((v) => v.label) ?? [])]
          .join(" ")
          .toLowerCase()
          .includes(q),
      );
    }
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    if (sort === "featured") sorted.sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false) || b.reviewCount - a.reviewCount);
    return sorted;
  }, [products, cat, query, sort]);

  return (
    <section id="collections" className="scroll-mt-24 bg-cream-100">
      {/* ===== Banner (mock page 2 header) ===== */}
      <div className="brown-panel grain relative overflow-hidden">
        <img
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cg fill='none' stroke='%23e9ad2c' stroke-opacity='0.16' stroke-width='1.4'%3E%3Cpath d='M60 0l60 60-60 60L0 60z'/%3E%3Ccircle cx='60' cy='60' r='30'/%3E%3C/g%3E%3C/svg%3E"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full opacity-60"
        />
        <div className="absolute -right-20 -top-24 hidden h-[420px] w-[420px] rounded-full border-[26px] border-gold-500/25 md:block" aria-hidden />
        <div className="absolute -right-6 top-10 hidden h-72 w-72 overflow-hidden rounded-full border-8 border-gold-400/30 shadow-warm lg:block" aria-hidden>
          <img src={CATEGORIES[2].image} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="container-x relative py-12 sm:py-16 lg:py-20">
          <Reveal>
            <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.24em] text-gold-300">
              <a href="#home" className="transition hover:text-gold-100">Home</a>
              <span className="text-gold-500/70">›</span>
              <span>Collections</span>
            </p>
            <h2 className="mt-3 font-display text-4xl font-black text-cream-50 sm:text-5xl lg:text-6xl">
              Our <span className="text-gold-gradient italic">Collections</span>
            </h2>
            <p className="mt-3 max-w-xl text-base font-medium text-cream-200/90 sm:text-lg">
              Handcrafted with Love. Designed for Life. — cane furniture, accessories, fashion bags, exercise lathi &amp; cane webbing rolls.
            </p>
          </Reveal>
        </div>
      </div>

      {/* ===== Toolbar ===== */}
      <div className="sticky top-[126px] z-30 border-b border-gold-700/20 bg-cream-100/92 backdrop-blur-md md:top-[118px]">
        <div className="container-x py-3.5">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCat(c.id)}
                  aria-pressed={cat === c.id}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-full border-2 px-4 py-2 text-[12.5px] font-extrabold transition-all active:scale-95",
                    cat === c.id
                      ? "border-gold-700 bg-gradient-to-b from-gold-300 to-gold-600 text-bark-950 shadow-gold"
                      : "border-bark-700/18 bg-white/80 text-bark-800 hover:border-gold-600/60 hover:bg-gold-50",
                  )}
                >
                  {c.label}
                  <span className={cn("grid min-w-[20px] place-items-center rounded-full px-1 text-[10px] font-black", cat === c.id ? "bg-bark-950 text-gold-300" : "bg-bark-900/8 text-bark-700")}>
                    {counts[c.id] ?? 0}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 xl:w-64">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bark-600" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter products…"
                  aria-label="Filter collection products"
                  className="h-11 w-full rounded-full border border-bark-700/25 bg-white pl-10 pr-9 text-sm font-medium outline-none transition focus:border-gold-600 focus:ring-4 focus:ring-gold-400/20"
                />
                {query && (
                  <button type="button" onClick={() => setQuery("")} aria-label="Clear filter" className="absolute right-3 top-1/2 -translate-y-1/2 text-bark-500 hover:text-bark-900">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <label className="relative inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-bark-700/25 bg-white px-3.5 text-xs font-extrabold text-bark-800">
                <SlidersHorizontal className="h-4 w-4 text-gold-700" />
                <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} aria-label="Sort products" className="cursor-pointer appearance-none bg-transparent pr-5 outline-none">
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low → High</option>
                  <option value="price-desc">Price: High → Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Grid ===== */}
      <div className="container-x section-pad !pt-10 sm:!pt-12">
        <p className="mb-5 text-sm font-bold text-bark-700">
          Showing <span className="font-black text-gold-800">{visible.length}</span> {visible.length === 1 ? "product" : "products"}
          {cat !== "all" && <> in <span className="font-black text-bark-950">{CATEGORIES.find((c) => c.id === cat)?.label}</span></>}
          {query && <> matching “<span className="font-black text-bark-950">{query}</span>”</>}
        </p>

        {visible.length === 0 ? (
          <div className="paper-card mx-auto max-w-lg rounded-[1.75rem] p-10 text-center">
            <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gold-100 text-gold-700">
              <Search className="h-9 w-9" />
            </span>
            <h3 className="mt-4 font-display text-2xl font-black text-bark-950">No products found</h3>
            <p className="mt-1.5 text-sm text-bark-600">Try a different keyword or category — or ask us directly on WhatsApp for custom sizes.</p>
            <div className="mt-5 flex justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCat("all");
                }}
                className="btn btn-gold btn-sm"
              >
                Reset Filters
              </button>
              <a
                href="https://wa.me/918735934319?text=Namaste!%20I%20could%20not%20find%20a%20specific%20cane%20product%20or%20size."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark btn-sm"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {visible.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 60}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
