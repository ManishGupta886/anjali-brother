import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Database,
  LayoutDashboard,
  Lock,
  Package,
  RefreshCw,
  Star,
  Trash2,
  Users,
} from "lucide-react";
import { cn } from "../utils/cn";
import { BUSINESS, PRODUCTS, SEED_REVIEWS, inr } from "../data/site";
import { api, API_BASE, type ApiHealth } from "../services/api";
import { Logo } from "../components/ui";

const AUTH_KEY = "apb_admin_auth";
const ORDERS_KEY = "apb_orders_v1";
const REVIEWS_KEY = "apb_user_reviews_v1";
const PRICES_KEY = "apb_price_overrides_v1";
const ADMIN_PASSWORD = "anaji1956";

function readLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

type Tab = "overview" | "orders" | "reviews" | "products" | "backend";

interface StoredOrder {
  id: string;
  orderNo: string;
  name: string;
  phone: string;
  address: string;
  method: string;
  subtotal: number;
  status: "New" | "Confirmed" | "Delivered";
  createdAt: string;
  lines: { key: string; name: string; variantLabel?: string; qty: number; unitPrice: number }[];
}
interface StoredReview {
  id: string;
  name: string;
  area: string;
  rating: number;
  text: string;
  date: string;
  source: string;
}

/* ---------------- Login gate ---------------- */
function Login({ onOk }: { onOk: () => void }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState(false);
  return (
    <div className="brown-panel grain relative flex min-h-screen items-center justify-center p-5">
      <div className="w-full max-w-md rounded-[2rem] border border-gold-400/30 bg-cream-50 p-8 text-center shadow-warm">
        <div className="flex justify-center"><Logo compact={false} /></div>
        <h1 className="mt-6 font-display text-2xl font-black text-bark-950">Owner / Admin Dashboard</h1>
        <p className="mt-1 text-sm font-semibold text-bark-600">Enter the owner passcode to manage orders, reviews &amp; prices.</p>
        <form
          className="mt-6"
          onSubmit={(e) => {
            e.preventDefault();
            if (pw === ADMIN_PASSWORD) {
              sessionStorage.setItem(AUTH_KEY, "1");
              onOk();
            } else setErr(true);
          }}
        >
          <div className="relative">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-bark-500" />
            <input
              type="password"
              value={pw}
              onChange={(e) => {
                setPw(e.target.value);
                setErr(false);
              }}
              placeholder="Passcode (hint: anaji1956)"
              className={cn("input !py-3.5 !pl-11 text-center font-bold tracking-widest", err && "!border-red-500 !ring-2 !ring-red-200")}
            />
          </div>
          {err && <p className="mt-2 flex items-center justify-center gap-1.5 text-xs font-bold text-red-600"><AlertCircle className="h-4 w-4" /> Incorrect passcode. Try again.</p>}
          <button type="submit" className="btn btn-gold btn-block mt-4 !py-3.5">Unlock Dashboard</button>
          <a href="#/" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-bark-700 hover:text-gold-800">
            <ArrowLeft className="h-4 w-4" /> Back to website
          </a>
        </form>
      </div>
    </div>
  );
}

/* ---------------- Admin app ---------------- */
export default function Admin() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(AUTH_KEY) === "1");
  const [tab, setTab] = useState<Tab>("overview");
  const [orders, setOrders] = useState<StoredOrder[]>(() => readLS(ORDERS_KEY, []));
  const [reviews, setReviews] = useState<StoredReview[]>(() => readLS(REVIEWS_KEY, []));
  const [overrides, setOverrides] = useState<Record<string, number>>(() => readLS(PRICES_KEY, {}));
  const [health, setHealth] = useState<ApiHealth | null>(null);
  const [apiResult, setApiResult] = useState<string>("");
  const [testing, setTesting] = useState(false);

  useEffect(() => {
    const onStorage = () => {
      setOrders(readLS(ORDERS_KEY, []));
      setReviews(readLS(REVIEWS_KEY, []));
      setOverrides(readLS(PRICES_KEY, {}));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const totalRevenue = useMemo(() => orders.reduce((n, o) => n + o.subtotal, 0), [orders]);

  if (!authed) return <Login onOk={() => setAuthed(true)} />;

  const persistOrders = (next: StoredOrder[]) => {
    setOrders(next);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(next));
  };
  const setStatus = (id: string, status: StoredOrder["status"]) => persistOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)));

  const deleteReview = (id: string) => {
    const next = reviews.filter((r) => r.id !== id);
    setReviews(next);
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(next));
  };

  const savePrice = (id: string, value: number) => {
    const next = { ...overrides, [id]: value };
    setOverrides(next);
    localStorage.setItem(PRICES_KEY, JSON.stringify(next));
  };
  const resetPrices = () => {
    setOverrides({});
    localStorage.removeItem(PRICES_KEY);
  };

  const testApi = async () => {
    setTesting(true);
    setApiResult("Calling Node/Express API…");
    try {
      const h = await api.health();
      setHealth(h);
      let productCount = 0;
      try {
        const pr = await api.getProducts();
        productCount = pr.count ?? pr.data?.length ?? 0;
      } catch {
        /* products endpoint optional */
      }
      setApiResult(`✓ MongoDB backend connected.\nGET ${API_BASE}/health → ${JSON.stringify(h, null, 2)}\nProducts in MongoDB: ${productCount}\n\nRun: cd server && npm run seed`);
    } catch (e) {
      setHealth(null);
      setApiResult(
        `✗ Node API not reachable at ${API_BASE}.\nThe website is running in offline mode (localStorage).\n\nTo start the MERN backend:\n1) cd server\n2) npm install\n3) Start MongoDB (mongod)\n4) cp .env.example .env\n5) npm run seed\n6) npm run dev  (API on http://localhost:5000)\n\nOr build the site (npm run build) then run the server — Express serves dist/ + /api together.`,
      );
    } finally {
      setTesting(false);
    }
  };

  const tabs: { id: Tab; label: string; icon: typeof Package; badge?: number }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "orders", label: "Orders", icon: ClipboardList, badge: orders.length },
    { id: "reviews", label: "Reviews", icon: Star, badge: reviews.length + SEED_REVIEWS.length },
    { id: "products", label: "Products & Prices", icon: Package, badge: PRODUCTS.length },
    { id: "backend", label: "Node + MongoDB", icon: Database },
  ];

  const stats = [
    { label: "Catalog Products", value: PRODUCTS.length, icon: Package, tint: "from-amber-300 to-amber-600" },
    { label: "Orders Received", value: orders.length, icon: ClipboardList, tint: "from-emerald-300 to-emerald-600" },
    { label: "Total Order Value", value: inr(totalRevenue), icon: Users, tint: "from-gold-300 to-gold-600" },
    { label: "Published Reviews", value: reviews.length + SEED_REVIEWS.length, icon: Star, tint: "from-orange-300 to-orange-600" },
  ];

  return (
    <div className="min-h-screen bg-cream-100">
      {/* Top bar */}
      <header className="brown-panel grain sticky top-0 z-40 border-b border-gold-500/30">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <a href="#/" className="flex items-center gap-3">
            <Logo light compact />
            <div className="hidden sm:block">
              <p className="font-display text-lg font-black leading-none text-cream-50">Owner Dashboard</p>
              <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-gold-300">{BUSINESS.name} · MERN Admin</p>
            </div>
          </a>
          <span className={cn("ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-black", health ? "bg-green-500/20 text-green-300" : "bg-gold-400/15 text-gold-300")}>
            <span className={cn("h-2 w-2 rounded-full", health ? "bg-green-400" : "bg-gold-400")} />
            {health ? "MongoDB API Live" : "Offline · localStorage"}
          </span>
          <a href="#/" className="btn btn-outline-gold btn-sm">
            <ArrowLeft className="h-4 w-4" /> View Site
          </a>
          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem(AUTH_KEY);
              setAuthed(false);
            }}
            className="btn btn-dark btn-sm"
          >
            Lock
          </button>
        </div>
        {/* Tabs */}
        <div className="mx-auto flex max-w-7xl gap-1.5 overflow-x-auto px-4 pb-2.5 no-scrollbar sm:px-6">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[12.5px] font-extrabold transition",
                  tab === t.id ? "bg-gradient-to-b from-gold-300 to-gold-600 text-bark-950 shadow-gold" : "text-cream-100/80 hover:bg-cream-50/10 hover:text-gold-200",
                )}
              >
                <Icon className="h-4 w-4" /> {t.label}
                {t.badge != null && <span className={cn("rounded-full px-1.5 text-[10px] font-black", tab === t.id ? "bg-bark-950 text-gold-300" : "bg-gold-400/20 text-gold-200")}>{t.badge}</span>}
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {tab === "overview" && (
          <div className="space-y-7">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="paper-card flex items-center gap-4 rounded-3xl p-5 shadow-card">
                    <span className={cn("grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-b text-bark-950 shadow-gold", s.tint)}>
                      <Icon className="h-7 w-7" />
                    </span>
                    <div>
                      <p className="font-display text-2xl font-black text-bark-950">{s.value}</p>
                      <p className="text-[11.5px] font-extrabold uppercase tracking-wide text-bark-600">{s.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="paper-card rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-black text-bark-950">Quick actions</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href="#/collections" onClick={() => (window.location.hash = "/")} className="btn btn-gold btn-sm">Open Storefront</a>
                <button type="button" onClick={() => setTab("orders")} className="btn btn-dark btn-sm">Manage Orders ({orders.length})</button>
                <button type="button" onClick={() => setTab("products")} className="btn btn-dark btn-sm">Edit Prices</button>
                <button type="button" onClick={testApi} className="btn btn-dark btn-sm" disabled={testing}>
                  <RefreshCw className={cn("h-4 w-4", testing && "animate-spin")} /> Test Node + MongoDB API
                </button>
              </div>
              <div className="mt-6 grid gap-3 rounded-2xl border border-gold-600/25 bg-gold-50 p-5 text-[13.5px] leading-relaxed text-bark-800 md:grid-cols-3">
                <p><b className="text-bark-950">Frontend:</b> React 19 + Vite + Tailwind CSS (single-page, fully responsive).</p>
                <p><b className="text-bark-950">Backend:</b> Node.js + Express REST API in <code className="rounded bg-bark-900/10 px-1.5 py-0.5 font-bold">/server</code>.</p>
                <p><b className="text-bark-950">Database:</b> MongoDB via Mongoose — products, orders, reviews, messages collections.</p>
              </div>
            </div>

            {orders[0] && (
              <div className="paper-card rounded-3xl p-6">
                <h2 className="font-display text-xl font-black text-bark-950">Latest order</h2>
                <div className="mt-3 rounded-2xl bg-white p-4 text-sm">
                  <p className="font-black">{orders[0].orderNo} · {orders[0].name} · {inr(orders[0].subtotal)}</p>
                  <p className="mt-1 text-bark-600">{orders[0].lines.map((l) => `${l.name}${l.variantLabel ? ` (${l.variantLabel})` : ""} × ${l.qty}`).join(", ")}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "orders" && (
          <div className="space-y-4">
            {orders.length === 0 && <EmptyState title="No orders on this browser yet" text="Place a test order from the storefront checkout — it appears here instantly and is POSTed to /api/orders (MongoDB when the server runs)." />}
            {orders.map((o) => (
              <div key={o.id} className="paper-card rounded-3xl p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-bark-700/10 pb-3">
                  <div>
                    <h3 className="font-display text-lg font-black text-bark-950">{o.orderNo}</h3>
                    <p className="text-xs font-bold text-bark-600">{new Date(o.createdAt).toLocaleString("en-IN")} · {o.method}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select value={o.status} onChange={(e) => setStatus(o.id, e.target.value as StoredOrder["status"])} className="select !w-auto !py-2 text-xs font-black">
                      {["New", "Confirmed", "Delivered"].map((s) => <option key={s}>{s}</option>)}
                    </select>
                    <span className={cn("chip", o.status === "New" && "chip-gold", o.status === "Confirmed" && "chip-green", o.status === "Delivered" && "chip-brown")}>{o.status}</span>
                  </div>
                </div>
                <div className="mt-3 grid gap-3 md:grid-cols-[1.4fr_1fr_auto]">
                  <ul className="space-y-1 text-[13px] font-semibold text-bark-800">
                    {o.lines.map((l) => (
                      <li key={l.key}>• {l.name} {l.variantLabel && <span className="text-gold-800">({l.variantLabel})</span>} × {l.qty} — {inr(l.unitPrice * l.qty)}</li>
                    ))}
                  </ul>
                  <div className="text-[13px] font-semibold text-bark-700">
                    <p className="font-black text-bark-950">{o.name} · +91 {o.phone}</p>
                    <p className="mt-0.5">{o.address}</p>
                  </div>
                  <p className="font-display text-2xl font-black text-bark-950 md:text-right">{inr(o.subtotal)}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "reviews" && (
          <div className="grid gap-4 md:grid-cols-2">
            {reviews.length === 0 && (
              <div className="md:col-span-2">
                <EmptyState title="No customer reviews submitted from this browser yet" text="Seed reviews (Neha, Amit, Priya, Rahul…) are shown on the website from the React catalog and also exist in server seed data." />
              </div>
            )}
            {reviews.map((r) => (
              <div key={r.id} className="paper-card rounded-3xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-black text-bark-950">{r.name} <span className="text-xs font-bold text-bark-600">· {r.area}</span></h3>
                    <p className="mt-1 flex gap-0.5">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-600" />)}</p>
                  </div>
                  <button type="button" onClick={() => deleteReview(r.id)} aria-label="Delete review" className="grid h-9 w-9 place-items-center rounded-full bg-red-50 text-red-600 transition hover:bg-red-600 hover:text-white">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-[13.5px] font-medium text-bark-800">“{r.text}”</p>
              </div>
            ))}
          </div>
        )}

        {tab === "products" && (
          <div className="paper-card overflow-hidden rounded-3xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bark-700/10 p-5">
              <h2 className="font-display text-xl font-black text-bark-950">Catalog Prices (this device override)</h2>
              <button type="button" onClick={resetPrices} className="btn btn-dark btn-sm"><RefreshCw className="h-4 w-4" /> Reset to catalog</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm">
                <thead className="bg-gold-100/70 text-left text-[11px] uppercase tracking-wider text-bark-700">
                  <tr>
                    <th className="px-5 py-3">Product</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Catalog Price</th>
                    <th className="px-5 py-3 text-right">Override Price (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {PRODUCTS.map((p) => (
                    <tr key={p.id} className="border-t border-bark-700/10">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <img src={p.image} alt="" className="h-11 w-11 rounded-xl object-cover" />
                          <span className="max-w-[300px] text-[13px] font-black text-bark-950">{p.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs font-bold uppercase text-bark-600">{p.category}</td>
                      <td className="px-4 py-3 font-bold text-bark-700">{p.price > 0 ? inr(p.price) : "Quote"}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <input
                            type="number"
                            min={0}
                            defaultValue={overrides[p.id] ?? p.price}
                            key={overrides[p.id] ?? p.price}
                            onBlur={(e) => {
                              const v = Number(e.target.value);
                              if (v > 0 && v !== p.price) savePrice(p.id, v);
                            }}
                            className="input !w-28 !py-2 text-right font-black"
                          />
                          {overrides[p.id] != null && <CheckCircle2 className="h-4.5 w-4.5 text-green-700" />}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "backend" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="paper-card rounded-3xl p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-2xl font-black text-bark-950"><Database className="h-6 w-6 text-gold-700" /> Node.js + MongoDB Backend</h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-bark-700">
                The complete MERN-style backend (React + Node/Express + MongoDB; no Next.js/Nest, no MySQL/PostgreSQL) is included in the{" "}
                <code className="rounded bg-bark-900/10 px-1.5 py-0.5 font-bold">server/</code> folder with Mongoose models and REST routes.
              </p>
              <div className="mt-4 rounded-2xl bg-bark-950 p-4 font-mono text-[12px] leading-relaxed text-gold-200">
                <p>server/</p>
                <p>├─ package.json&nbsp;&nbsp;<span className="text-cream-200/60"># express · mongoose · cors · dotenv</span></p>
                <p>├─ .env.example&nbsp;&nbsp;<span className="text-cream-200/60"># MONGODB_URI · PORT</span></p>
                <p>└─ src/</p>
                <p>&nbsp;&nbsp;&nbsp;├─ server.js&nbsp;&nbsp;<span className="text-cream-200/60"># API + serves dist/</span></p>
                <p>&nbsp;&nbsp;&nbsp;├─ config/db.js</p>
                <p>&nbsp;&nbsp;&nbsp;├─ models/&nbsp;&nbsp;<span className="text-cream-200/60"># Product · Order · Review · Message</span></p>
                <p>&nbsp;&nbsp;&nbsp;├─ routes/&nbsp;&nbsp;<span className="text-cream-200/60"># /api/products /orders /reviews /messages</span></p>
                <p>&nbsp;&nbsp;&nbsp;└─ seed.js + data/seedData.js</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button type="button" onClick={testApi} className="btn btn-gold btn-sm" disabled={testing}><RefreshCw className={cn("h-4 w-4", testing && "animate-spin")} /> Test API connection</button>
                <a href="https://www.mongodb.com/try/download/community" target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm">Get MongoDB</a>
              </div>
            </div>
            <div className="paper-card rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-black text-bark-950">Connection result</h3>
              <pre className="mt-3 max-h-[420px] overflow-auto whitespace-pre-wrap rounded-2xl bg-bark-950 p-4 font-mono text-[11.5px] leading-relaxed text-green-200">{apiResult || "Click “Test API connection” after starting cd server (npm install → npm run seed → npm run dev)."}</pre>
              <div className="mt-4 grid grid-cols-2 gap-2 text-[12px] font-bold text-bark-700">
                {["GET /api/health", "GET /api/products", "POST /api/orders", "POST /api/reviews", "POST /api/messages", "PATCH /api/orders/:id/status"].map((r) => (
                  <span key={r} className="rounded-xl border border-bark-700/15 bg-white px-3 py-2 font-mono text-[11px]">{r}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="paper-card rounded-3xl p-10 text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold-100 text-gold-700"><ClipboardList className="h-8 w-8" /></span>
      <h3 className="mt-4 font-display text-xl font-black text-bark-950">{title}</h3>
      <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-bark-600">{text}</p>
    </div>
  );
}
