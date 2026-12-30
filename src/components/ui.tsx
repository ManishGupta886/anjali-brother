import { useEffect, useRef, useState, type ReactNode } from "react";
import { Eye, Heart, ShoppingBag, Star } from "lucide-react";
import { cn } from "../utils/cn";
import { inr, type Product } from "../data/site";
import { useStore } from "../store/StoreContext";

/* ================= AP Crest Logo ================= */
export function Logo({
  light = false,
  compact = false,
  className,
  onClick,
}: {
  light?: boolean;
  compact?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href="#home"
      onClick={onClick}
      className={cn("group flex items-center gap-2.5 sm:gap-3", className)}
      aria-label="Anaji Padmaji and Brothers — home"
    >
      <svg
        viewBox="0 0 64 64"
        className="h-12 w-12 shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:rotate-[8deg] sm:h-14 sm:w-14"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="apBadge" cx="50%" cy="38%" r="75%">
            <stop offset="0%" stopColor="#4f2f16" />
            <stop offset="100%" stopColor="#1d0f05" />
          </radialGradient>
          <linearGradient id="apGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f6dc8c" />
            <stop offset="50%" stopColor="#e9ad2c" />
            <stop offset="100%" stopColor="#b97e1f" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="30.5" fill="url(#apBadge)" stroke="url(#apGold)" strokeWidth="2.4" />
        <circle cx="32" cy="32" r="25.5" fill="none" stroke="rgba(246,220,140,0.55)" strokeWidth="1" />
        <text
          x="32"
          y="33"
          textAnchor="middle"
          fontFamily="'Playfair Display', Georgia, serif"
          fontWeight="900"
          fontSize="25"
          fill="url(#apGold)"
        >
          AP
        </text>
        <text
          x="32"
          y="44.5"
          textAnchor="middle"
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="800"
          fontSize="7.4"
          letterSpacing="2.6"
          fill="#f3d98b"
        >
          CANES
        </text>
        <circle cx="12.5" cy="32" r="1.3" fill="#e9ad2c" />
        <circle cx="51.5" cy="32" r="1.3" fill="#e9ad2c" />
      </svg>
      {!compact && (
        <span className="leading-none">
          <span
            className={cn(
              "block font-display text-[16.5px] font-extrabold tracking-[0.01em] sm:text-[21px]",
              light ? "text-cream-50" : "text-bark-950",
            )}
          >
            Anaji Padmaji
          </span>
          <span
            className={cn(
              "mt-0.5 block font-display text-[15px] font-bold sm:text-[18.5px]",
              light ? "text-gold-300" : "text-bark-800",
            )}
          >
            &amp; Brothers
          </span>
          <span
            className={cn(
              "mt-1 block text-[7.5px] font-extrabold uppercase tracking-[0.2em] sm:text-[8.8px]",
              light ? "text-cream-200/75" : "text-bark-600",
            )}
          >
            Estd. 1956 · 70 Years of Excellence
          </span>
        </span>
      )}
    </a>
  );
}

/* ================= Leaf ornament ================= */
export function Leaf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("h-4 w-4", className)} aria-hidden="true">
      <path
        d="M20 4C10 4 4 9.5 4 17.5c0 .8.1 1.6.3 2.3C12 20 18.5 14 20 4Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path d="M4.5 19.5C8 15 12 11.5 17 8.5" stroke="rgba(60,30,8,0.55)" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function LeafDivider({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <span
        className={cn(
          "h-px w-14 sm:w-24",
          light ? "bg-gradient-to-r from-transparent to-gold-300/80" : "bg-gradient-to-r from-transparent to-gold-600/70",
        )}
      />
      <Leaf className={cn("h-4 w-4", light ? "text-gold-300" : "text-gold-700")} />
      <span
        className={cn(
          "h-px w-14 sm:w-24",
          light ? "bg-gradient-to-l from-transparent to-gold-300/80" : "bg-gradient-to-l from-transparent to-gold-600/70",
        )}
      />
    </div>
  );
}

/* ================= Scroll reveal ================= */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn("reveal", visible && "is-visible", className)}
    >
      {children}
    </div>
  );
}

/* ================= Star rating ================= */
export function Stars({ value = 5, size = 14, className }: { value?: number; size?: number; className?: string }) {
  const Row = ({ color }: { color: string }) => (
    <span className="flex shrink-0 gap-[2px]" style={{ color }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} style={{ width: size, height: size }} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  );
  return (
    <span className={cn("relative inline-flex", className)} role="img" aria-label={`Rated ${value} of 5`}>
      <Row color="rgba(120,82,35,0.28)" />
      <span className="absolute inset-0 overflow-hidden" style={{ width: `${(Math.max(0, Math.min(5, value)) / 5) * 100}%` }}>
        <Row color="#f0a91e" />
      </span>
    </span>
  );
}

/* ================= Initials avatar ================= */
export function Avatar({ name, hue = 32, size = 46 }: { name: string; hue?: number; size?: number }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join("");
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full font-display font-bold text-cream-50 shadow-card ring-2 ring-gold-300/70"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        background: `linear-gradient(135deg, hsl(${hue} 48% 42%), hsl(${(hue + 26) % 360} 58% 27%))`,
      }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

/* ================= Section heading ================= */
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  hindi,
  light = false,
  center = true,
  className,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  hindi?: string;
  light?: boolean;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", center ? "mx-auto text-center" : "text-left", className)}>
      {eyebrow && (
        <span className={light ? "eyebrow-light" : "eyebrow"}>
          <Leaf className="h-3.5 w-3.5" />
          {eyebrow}
          <Leaf className="h-3.5 w-3.5 -scale-x-100" />
        </span>
      )}
      <h2
        className={cn(
          "mt-3 font-display text-[1.85rem] font-black leading-[1.1] text-balance sm:text-4xl lg:text-[2.85rem]",
          light ? "text-cream-50" : "text-bark-950",
        )}
      >
        {title} {highlight && <span className="text-gold-gradient">{highlight}</span>}
      </h2>
      {hindi && <p className="font-hindi mt-2 text-lg font-bold text-gold-600 sm:text-xl">{hindi}</p>}
      {subtitle && (
        <p className={cn("mx-auto mt-4 max-w-2xl text-[14.5px] leading-relaxed sm:text-[15.5px]", light ? "text-cream-200/85" : "text-bark-700/90")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ================= Product card ================= */
export function ProductCard({ product }: { product: Product }) {
  const { addItem, openQuickView } = useStore();
  const [liked, setLiked] = useState(false);
  const hasVariants = !!product.variants?.length;
  const discount = product.mrp && product.price > 0 ? Math.round((1 - product.price / product.mrp) * 100) : 0;

  const onMainAction = () => {
    if (hasVariants || product.quoteOnly) openQuickView(product.id);
    else addItem(product);
  };

  return (
    <article className="product-card group h-full">
      <div className="product-thumb cursor-pointer" onClick={() => openQuickView(product.id)}>
        <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
        <div className="absolute left-2.5 top-2.5 z-10 flex flex-col items-start gap-1.5">
          {product.badge && <span className="chip chip-gold shadow-md">{product.badge}</span>}
          {discount > 0 && <span className="chip chip-red shadow-md">{discount}% OFF</span>}
          {product.isNew && <span className="chip chip-green shadow-md">New</span>}
        </div>
        <button
          type="button"
          aria-label={liked ? "Remove from favourites" : "Save to favourites"}
          aria-pressed={liked}
          onClick={(e) => {
            e.stopPropagation();
            setLiked((v) => !v);
          }}
          className={cn(
            "absolute right-2.5 top-2.5 z-10 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition active:scale-90",
            liked ? "bg-red-500 text-white shadow-lg" : "bg-bark-950/45 text-cream-50 hover:bg-bark-950/75",
          )}
        >
          <Heart className="h-4 w-4" fill={liked ? "currentColor" : "none"} />
        </button>
        <div className="absolute inset-x-2.5 bottom-2.5 z-10 flex translate-y-2 gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-md:translate-y-0 max-md:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openQuickView(product.id);
            }}
            className="btn btn-dark btn-sm flex-1 !bg-bark-950/85 backdrop-blur hover:!bg-bark-950"
          >
            <Eye className="h-4 w-4" /> Quick View
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="mb-1 flex items-center gap-1.5 text-[11px]">
          <Stars value={product.rating} size={12} />
          <span className="font-extrabold text-bark-700">{product.rating.toFixed(1)}</span>
          <span className="truncate text-bark-500">({product.reviewCount})</span>
        </div>
        <h3
          onClick={() => openQuickView(product.id)}
          className="line-clamp-2 min-h-[2.55em] cursor-pointer font-display text-[15px] font-bold leading-snug text-bark-950 transition-colors hover:text-gold-700 sm:text-base"
        >
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-1 text-[11.5px] text-bark-600 sm:text-xs">{product.tagline}</p>

        {product.variants && (
          <p className="mt-2 inline-flex w-fit max-w-full items-center gap-1 truncate rounded-md border border-gold-300/60 bg-gold-100/70 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-gold-800">
            {product.variants.map((v) => v.label).join("  ·  ")}
          </p>
        )}

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-1.5">
              <span className="font-display text-[19px] font-black leading-none text-bark-950 sm:text-xl">
                {product.quoteOnly ? "Bulk Quote" : inr(product.price)}
              </span>
              {!product.quoteOnly && product.unit && (
                <span className="text-[10px] font-semibold text-bark-500">{product.unit}</span>
              )}
            </div>
            {product.mrp && product.price > 0 && (
              <span className="mt-0.5 block text-xs font-medium text-bark-500 line-through">{inr(product.mrp)}</span>
            )}
          </div>
          <button
            type="button"
            onClick={onMainAction}
            aria-label={hasVariants || product.quoteOnly ? `Choose options for ${product.name}` : `Add ${product.name} to cart`}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold-700/40 bg-gradient-to-b from-gold-300 to-gold-600 text-bark-950 shadow-gold transition hover:scale-105 active:scale-95"
          >
            {hasVariants || product.quoteOnly ? <Eye className="h-[18px] w-[18px]" /> : <ShoppingBag className="h-[18px] w-[18px]" />}
          </button>
        </div>
      </div>
    </article>
  );
}

/* ================= Brand / social icons ================= */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("h-5 w-5", className)} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
];

export function SocialLinks({ dark = true, className }: { dark?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      {SOCIALS.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Anaji Padmaji & Brothers on ${s.label}`}
          className={cn(
            "grid h-9 w-9 place-items-center rounded-full border transition-all duration-300 hover:-translate-y-1",
            dark
              ? "border-gold-300/30 bg-cream-50/5 text-cream-100 hover:border-gold-300 hover:bg-gold-400 hover:text-bark-950"
              : "border-bark-700/20 bg-bark-900/5 text-bark-800 hover:border-gold-600 hover:bg-gold-500 hover:text-bark-950",
          )}
        >
          <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden="true">
            <path d={s.path} />
          </svg>
        </a>
      ))}
    </div>
  );
}
