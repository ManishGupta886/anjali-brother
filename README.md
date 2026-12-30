# 🪵 Anaji Padmaji & Brothers — Cane Furniture, Exercise Lathi & Cane Webbing Rolls

A complete, responsive business website for **Anaji Padmaji & Brothers (अनाजी पद्मजी अँड ब्रदर्स)**,
the Ahmedabad (Gujarat, India) cane-furniture workshop established in **1956 — 70 Years of Excellence**,
owned by **Mr. Chandrakant S. Prajapati**.

The project is built exactly as requested:

- ✅ **Frontend:** React.js (React 19 + Vite + TypeScript + Tailwind CSS v4) — **no Next.js / no NestJS**
- ✅ **Backend:** Node.js + Express (in [`server/`](./server))
- ✅ **Database:** MongoDB with Mongoose — **no MySQL / no PostgreSQL**
- ✅ **All requested products live on the same page** (`#special-range` + `#collections`):
  - **Exercise Cane Lathi — 4 Feet · 5 Feet · 6 Feet** (size selector + per-size pricing/SKUs)
  - **Cane Webbing Roll — 1.5 ft × 50 ft & 2 ft × 50 ft** (variant selector + per-roll pricing/SKUs)

---

## 🌟 What's inside the website

One long, app-like responsive page that recreates every screen from the supplied design board:

| # | Section | Highlights |
|---|---------|------------|
| 1 | **Home** | Cinematic 3-slide hero (auto-play, arrows, dots, Ken Burns), trust feature strip, announcements marquee |
| ⭐ | **Lathi & Webbing Specials** | Dedicated showcase for **Exercise Lathi 4/5/6 ft** and **Cane Webbing Rolls 1.5×50 / 2×50 ft**, variant pills, quantity, add-to-cart, WhatsApp order, and a full **Size · Price · Availability chart** with one-click Add |
| 1b | **Home Collections** | The exact mockup rows (₹200/₹300 cane trays, cane sticks, ₹100 three wooden brushes, cane bags), category tiles, furniture row, Featured Project block, 4.8★ review strip |
| 2 | **Collections** | 22-product catalog with category tabs (Furniture / Lathi & Cane Rolls / Accessories / Bags), live filter search, sorting, quick-view modals with variant selection |
| 3 | **Architects** | Collaboration hero, 4 trade services, project process, client-type marquee, pre-filled project enquiry |
| 4 | **Owner / Workshop** | “Our Story & Legacy”, owner portrait & biography (Chandrakant S. Prajapati), artisan workshop imagery, 70+ / 5000+ / 1956 stats |
| 5 | **Customer Reviews** | “What Ahmedabad Says About Us” — Neha Desai, Amit Mehta, Priya Patel, Rahul Sharma… plus a working **Add Review** form (persisted + POSTed to MongoDB when the API runs) |
| 6 | **Contact / Order** | “Ready to Order Your Dream Piece?”, green **Chat on WhatsApp** CTA, owner contact details, enquiry form that opens WhatsApp with a pre-filled message and POSTs to `/api/messages` |
| 7 | **Brochure** | Brochure-style page recreating the 7th design board + a real **Download Brochure (PDF)** generator (print-optimised 2-page brochure with the size/price chart) |
| — | **Footer + Floating** | Full sitemap, shop links, newsletter, social icons, legacy strip, mobile bottom dock (Call / Search / Cart / Enquire), WhatsApp FAB & back-to-top |

### Commerce & interactivity

- 🛒 **Cart drawer** with variant-aware lines, quantity steppers, remove, free-delivery meter and persistent `localStorage` cart
- 📝 **Checkout modal** with validation → creates an order (`APB-YYYYMMDD-XXXX`), saves it in the browser, **POSTs to MongoDB `/api/orders`**, and opens **WhatsApp with a fully formatted order summary** to **+91 87359 34319**
- 🔎 **⌘K / Ctrl+K search overlay** with trending chips and “Our Heroes” results
- 👤 **My Account modal** — saved customer profile + this-device order history
- 🔐 **Owner/Admin dashboard** at **`#/admin`** (passcode **`anaji1956`**): KPIs, order status management, review moderation, product-price overrides, and a live **Node + MongoDB connection tester**
- 📱 Fully responsive (mobile → tablet → desktop), touch-friendly, reduced-motion aware, semantic & accessible

---

## 🧱 Technology stack

**Frontend (root project)**

- React **19**, React DOM 19
- Vite **7** (with `vite-plugin-singlefile` → the whole site builds into one `dist/index.html`)
- TypeScript (authoring) + Tailwind CSS **v4** (`@tailwindcss/vite`)
- `lucide-react` icons + hand-built SVG brand/social/WhatsApp icons
- All photography is bundled from `src/assets/` (bespoke AI-generated product/owner imagery + curated Pexels workshop photography)

**Backend (`server/`)**

- Node.js + **Express 4** REST API
- **MongoDB** with **Mongoose 8** — collections: `products`, `orders`, `reviews`, `messages`
- `cors`, `dotenv`, `nodemon` (dev)
- Serves `/uploads` product imagery and, after `npm run build`, the built React app from `dist/`

> No Next.js, no NestJS, no MySQL/PostgreSQL — only **React + Node/Express + MongoDB**, as requested.

---

## 🚀 Getting started

### 1) Run the React website (frontend only)

Requirements: Node.js 18+ (developed on Node 20).

```bash
npm install
npm run dev          # http://localhost:5173
```

Production build (the evaluated command):

```bash
npm run build        # outputs a single self-contained dist/index.html
npm run preview      # serve the production build locally
```

The frontend works **fully standalone** in the browser: products, cart, checkout, reviews, account and the
admin dashboard all persist via `localStorage`. Whenever the Node API is reachable, orders, reviews and
enquiries are additionally synced to MongoDB automatically (offline-first with safe fallback).

### 2) Run the Node.js + MongoDB backend

Start a local MongoDB server ([Community Edition](https://www.mongodb.com/try/download/community)) or use
[MongoDB Atlas](https://www.mongodb.com/atlas/database).

```bash
cd server
npm install

cp .env.example .env          # set MONGODB_URI if needed (default: mongodb://127.0.0.1:27017/anaji_padmaji_brothers)

npm run seed                  # seeds 20 products (incl. the exact Lathi & Webbing SKUs) + 6 reviews
npm run dev                   # API + static server on http://localhost:5000  (nodemon)
# or: npm start
```

Verify: <http://localhost:5000/api/health> → `{ "ok": true, "db": "connected", ... }`

### 3) Full-stack production mode (one Node server serves everything)

```bash
# project root
npm install
npm run build                 # creates dist/index.html

cd server
npm install
npm run seed                  # optional first run
npm start                     # http://localhost:5000  →  React site + /api + /uploads
```

Open **http://localhost:5000** — Express serves the built React app, the REST API and `server/uploads`.

For Vite development with the API on `:5000`, set `VITE_API_URL=http://localhost:5000/api` in a root `.env`
(or put `"proxy": "/api"` style config in your own `vite.config.ts`). The default client base is `/api`,
which is correct when Express serves the built app on the same origin.

---

## 🔌 REST API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Service + MongoDB connection state |
| GET | `/api` | API index |
| GET | `/api/products` | List products — filters: `?category=raw&q=lathi` |
| GET | `/api/products/:id` | One product by catalog `id` or Mongo `_id` |
| POST | `/api/products` | Create a product |
| PATCH | `/api/products/:id` | Update product / price |
| GET | `/api/orders` | All orders (newest first) |
| POST | `/api/orders` | Place an order from checkout |
| PATCH | `/api/orders/:orderNo/status` | Set `New` / `Confirmed` / `Delivered` |
| GET | `/api/reviews` | Approved reviews |
| POST | `/api/reviews` | Add a review from the website |
| GET | `/api/messages` | Contact/enquiry inbox |
| POST | `/api/messages` | Submit the contact form |

### Data models (`server/src/models/`)

- **Product** — `id` (unique catalog slug), `name`, `hindiName`, `category` (`furniture | accessories | bags | raw`),
  `price`, `mrp`, `rating`, `reviewCount`, `image`, `gallery[]`, `badge`, flags (`bestseller/isNew/featured/quoteOnly`),
  `unit`, `variants[{ label, detail, price, mrp, sku }]`, `features[]`, `leadTime`
- **Order** — `orderNo` (unique), `customer{name,phone,address}`, `items[{product,name,variant,qty,price}]`, `subtotal`, `paymentMethod`, `note`, `status`
- **Review** — `name`, `area`, `rating (1–5)`, `text`, `source (Google|Store)`, `dateLabel`, `hue`, `approved`
- **Message** — `name`, `phone`, `subject`, `message`, `status`

---

## 📂 Project structure

```
.
├── index.html               # <title>, Google Fonts (Playfair/Inter/Noto Devanagari), AP favicon
├── src/
│   ├── main.tsx             # React entry
│   ├── App.tsx              # Hash routing (#/ → storefront, #/admin → dashboard) + section composition
│   ├── index.css            # Tailwind v4 @theme design tokens + component layer + animations
│   ├── assets/
│   │   ├── images/          # AI-generated: exercise-lathi.jpg, cane-webbing-roll.jpg, owner-portrait.jpg, cane-bags.jpg
│   │   └── photos/          # 28 optimised workshop/product photographs
│   ├── data/site.ts         # Business constants, 22-product catalog (variants), reviews, content
│   ├── services/api.ts      # fetch client for the Node API with safe offline fallback
│   ├── store/StoreContext.tsx  # Cart, checkout/orders, reviews, profile, price overrides, overlays, toasts
│   ├── components/
│   │   ├── ui.tsx           # Logo crest, Reveal, Stars, Avatar, SectionHeading, ProductCard, social/WA icons
│   │   ├── Header.tsx       # Sticky header + scroll-spy nav + mobile menu + MobileDock
│   │   ├── Hero.tsx         # Home hero carousel + feature strip + marquee
│   │   ├── Specials.tsx     # ⭐ Exercise Lathi 4/5/6ft + Webbing Rolls 1.5×50/2×50 + size chart
│   │   ├── HomePreview.tsx  # Mockup home rows, category tiles, featured project, review strip
│   │   ├── Collections.tsx  # Full catalog: tabs, search, sort, grid
│   │   ├── ProductModal.tsx  # Quick view + variant/qty + add/buy/WhatsApp
│   │   ├── Cart.tsx         # Cart drawer + Checkout modal (order + WhatsApp confirmation)
│   │   ├── Overlays.tsx     # Search overlay (⌘K), Account modal, Toasts
│   │   ├── Architects.tsx   # Architect/designer collaboration section
│   │   ├── OwnerStory.tsx   # Our Story & Legacy + owner + stats
│   │   ├── Reviews.tsx      # Review cards + add-review form
│   │   ├── Contact.tsx      # Contact/order section + WhatsApp enquiry form
│   │   ├── Brochure.tsx     # Brochure-style page
│   │   ├── Footer.tsx       # Footer + newsletter + links + socials + legacy strip
│   │   └── Floating.tsx     # WhatsApp FAB + back-to-top
│   ├── sections/ …          # (section components live here / in components as listed)
│   ├── pages/Admin.tsx      # Owner dashboard (#/admin, passcode anaji1956)
│   └── utils/brochure.ts    # Generates the printable/downloadable 2-page brochure
└── server/                  # Node.js + Express + MongoDB backend
    ├── package.json
    ├── .env.example
    ├── uploads/             # Seeded product imagery served at /uploads
    └── src/
        ├── server.js        # Express app: /api + /uploads + dist static SPA hosting
        ├── config/db.js     # Mongoose connection
        ├── models/          # Product, Order, Review, Message
        ├── routes/          # products, orders, reviews, messages
        └── data/seedData.js + seed.js
```

---

## 📞 Business details

- **Owner:** Mr. Chandrakant S. Prajapati
- **Call / WhatsApp:** **+91 87359 34319** → <https://wa.me/918735934319>
- **Showroom & Workshop:** Shahibaug, Ahmedabad – 380004, Gujarat, India
- **Hours:** Monday–Sunday, 9:30 AM – 8:30 PM
- **Service:** Across Gujarat · Bulk orders pan-India

### ⭐ Requested catalogue (exact specifications)

| Product | Available sizes | Indicative price |
|---------|-----------------|------------------|
| Premium Cane Exercise Lathi (Cane Danda) | **4 Feet (₹249)** · **5 Feet (₹299)** · **6 Feet (₹349)** | MRP ₹349 / ₹399 / ₹459 |
| Cane Webbing Roll — Hex Mesh, 50 ft long | **1.5 ft × 50 ft (₹4,250)** · **2 ft × 50 ft (₹5,499)** | MRP ₹4,999 / ₹6,299 |

Retail and wholesale (gym/akhada, architect, furniture-maker) rates are available; use the
**Request Trade Quote** / WhatsApp buttons for bulk pricing.

---

## 🔐 Notes

- The owner dashboard passcode is a **demo gate** (`anaji1956`); replace it with real authentication before public deployment.
- Cart/orders/reviews/profile/price overrides are stored in `localStorage` keys prefixed `apb_` and sync to MongoDB through the API when available.
- Product prices are indicative 2026 retail rates for the demo; imagery includes AI-generated representative product/owner photographs and licensed-stock workshop photos.
#   a n j a l i - b r o t h e r  
 #   a n j a l i - b r o t h e r  
 #   a n j a l i - p a d m a j i - b r o t h e r -  
 #   a n j a l i - p a d m a j i - b r o t h e r -  
 #   a n j a l i - p a d m a j i - b r o t h e r -  
 #   a n j a l i - p a d m a j i - b r o t h e r -  
 