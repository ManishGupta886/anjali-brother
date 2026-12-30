/* ============================================================
   Anaji Padmaji & Brothers — Central content & catalog
   All imagery is bundled by Vite (works with single-file build)
   ============================================================ */

// ---- Bespoke generated photography ----
import lathiImg from "../assets/images/exercise-lathi.jpg";
import webbingRollImg from "../assets/images/cane-webbing-roll.jpg";
import ownerImg from "../assets/images/owner-portrait.jpg";
import caneBagsImg from "../assets/images/cane-bags.jpg";

// ---- Curated workshop / product photography ----
import heroCozy from "../assets/photos/hero-cozy.jpg";
import heroPlantsChair from "../assets/photos/hero-plants-chair.jpg";
import heroVintage from "../assets/photos/hero-vintage.jpg";
import heroLounge from "../assets/photos/hero-lounge.jpg";
import diningCane from "../assets/photos/dining-cane.jpg";
import diningSet from "../assets/photos/dining-set.jpg";
import rocking from "../assets/photos/rocking.jpg";
import armchairRattan from "../assets/photos/armchair-rattan.jpg";
import chairWeave from "../assets/photos/chair-weave.jpg";
import outdoor from "../assets/photos/outdoor.jpg";
import outdoor2 from "../assets/photos/outdoor2.jpg";
import swingEgg from "../assets/photos/swing-egg.jpg";
import swing2 from "../assets/photos/swing2.jpg";
import tray from "../assets/photos/tray.jpg";
import wickerGoods from "../assets/photos/wicker-goods.jpg";
import weaveHex from "../assets/photos/weave-hex.jpg";
import weaveBasket from "../assets/photos/weave-basket.jpg";
import artisanHands from "../assets/photos/artisan-hands.jpg";
import craftsman from "../assets/photos/craftsman.jpg";
import caneProcessing from "../assets/photos/cane-processing.jpg";
import caneMarket from "../assets/photos/cane-market.jpg";
import brush1 from "../assets/photos/brush1.jpg";
import brush2 from "../assets/photos/brush2.jpg";
import bagSummer from "../assets/photos/bag-summer.jpg";
import basketDecor from "../assets/photos/basket-decor.jpg";
import trayBreakfast from "../assets/photos/tray-breakfast.jpg";
import gardenChairs from "../assets/photos/garden-chairs.jpg";
import workshop from "../assets/photos/workshop.jpg";

export const IMAGES = {
  lathi: lathiImg,
  webbingRoll: webbingRollImg,
  owner: ownerImg,
  caneBags: caneBagsImg,
  heroCozy,
  heroPlantsChair,
  heroVintage,
  heroLounge,
  diningCane,
  diningSet,
  rocking,
  armchairRattan,
  chairWeave,
  outdoor,
  outdoor2,
  swingEgg,
  swing2,
  tray,
  wickerGoods,
  weaveHex,
  weaveBasket,
  artisanHands,
  craftsman,
  caneProcessing,
  caneMarket,
  brush1,
  brush2,
  bagSummer,
  basketDecor,
  trayBreakfast,
  gardenChairs,
  workshop,
};

/* ---------------- Business constants ---------------- */
export const BUSINESS = {
  name: "Anaji Padmaji & Brothers",
  shortName: "AP Brothers",
  monogram: "AP",
  since: 1956,
  years: 70,
  tagline: "Tradition Today, Legacy Forever.",
  hindiTagline: "हस्तशिल्प की पहचान, गुणवत्ता का वादा!",
  owner: "Chandrakant S. Prajapati",
  ownerFull: "Chandrakant Shankarbhai Prajapati",
  role: "Owner & Master Craftsman",
  phoneDisplay: "+91 87359 34319",
  phoneIntl: "918735934319",
  email: "anajipadmajibrothers@gmail.com",
  addressLine: "Shahibaug, Ahmedabad - 380004",
  region: "Gujarat, India",
  addressFull: "Shahibaug, Ahmedabad - 380004, Gujarat, India",
  hours: "Monday – Sunday · 9:30 AM – 8:30 PM",
  serviceArea: "Across Gujarat · Bulk orders pan-India",
};

export const waLink = (message: string) =>
  `https://wa.me/${BUSINESS.phoneIntl}?text=${encodeURIComponent(message)}`;

export const waOrderLink = (orderSummary: string) =>
  waLink(`Namaste ${BUSINESS.owner} Ji! I want to place an order at ${BUSINESS.name}.\n\n${orderSummary}`);

export const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/* ---------------- Catalog types ---------------- */
export type CategoryId = "furniture" | "accessories" | "bags" | "raw";

export interface Variant {
  label: string;
  detail?: string;
  price: number;
  mrp?: number;
  sku: string;
}

export interface Product {
  id: string;
  name: string;
  hindiName?: string;
  category: CategoryId;
  tagline: string;
  description: string;
  price: number; // display / starting price
  mrp?: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery?: string[];
  badge?: string;
  bestseller?: boolean;
  isNew?: boolean;
  featured?: boolean; // show on home preview
  quoteOnly?: boolean;
  unit?: string;
  variants?: Variant[];
  features: string[];
  leadTime?: string;
}

export const CATEGORIES: { id: CategoryId | "all"; label: string; blurb: string; image: string }[] = [
  { id: "all", label: "All Collection", blurb: "Every handcrafted piece", image: IMAGES.heroCozy },
  { id: "furniture", label: "Cane Furniture", blurb: "Elegant, Durable & Timeless", image: IMAGES.rocking },
  { id: "raw", label: "Lathi & Cane Rolls", blurb: "Exercise lathi 4·5·6 ft · Webbing 1.5/2 × 50 ft", image: IMAGES.webbingRoll },
  { id: "accessories", label: "Handwoven Accessories", blurb: "Small Touches, Big Elegance", image: IMAGES.tray },
  { id: "bags", label: "Bags & Fashion", blurb: "Stylish. Sustainable. Handcrafted.", image: IMAGES.caneBags },
];

/* ---------------- Products ---------------- */
export const PRODUCTS: Product[] = [
  /* ===== STAR RANGE — Exercise Lathi & Webbing Rolls (user request) ===== */
  {
    id: "exercise-cane-lathi",
    name: "Premium Cane Exercise Lathi (Cane Danda)",
    hindiName: "व्यायाम केन लाठी",
    category: "raw",
    tagline: "Traditional exercise & yoga cane stick — 4 ft, 5 ft & 6 ft",
    description:
      "Hand-selected mature rattan lathi, naturally sun-dried, straight and balanced, then sanded to a smooth splinter-free finish. Trusted by akhadas, yoga teachers, physiotherapists and fitness trainers across Gujarat for danda exercises, mobility drills, stretching and balance training. Available in three lengths — 4 Feet, 5 Feet and 6 Feet — each sold as a single stick.",
    price: 249,
    mrp: 349,
    rating: 4.9,
    reviewCount: 412,
    image: IMAGES.lathi,
    gallery: [IMAGES.lathi, IMAGES.craftsman, IMAGES.caneProcessing],
    badge: "4 · 5 · 6 Feet",
    bestseller: true,
    featured: true,
    unit: "per piece",
    leadTime: "Ready stock · Same-day dispatch in Ahmedabad",
    variants: [
      { label: "4 Feet", detail: "≈122 cm · kids / light exercise", price: 249, mrp: 349, sku: "AP-LATHI-4F" },
      { label: "5 Feet", detail: "≈152 cm · standard exercise", price: 299, mrp: 399, sku: "AP-LATHI-5F" },
      { label: "6 Feet", detail: "≈183 cm · akhada / advanced", price: 349, mrp: 459, sku: "AP-LATHI-6F" },
    ],
    features: [
      "Pure natural rattan cane — no plastic or fibre",
      "Three sizes: 4 ft, 5 ft & 6 ft",
      "Smooth sanded finish with rounded safe ends",
      "Strong, lightweight & perfectly balanced",
      "Ideal for exercise, yoga, martial arts & defence training",
      "Bulk & gym/akhada supply at special wholesale rates",
    ],
  },
  {
    id: "cane-webbing-roll",
    name: "Cane Webbing Roll — Hexagonal Mesh (50 ft Roll)",
    hindiName: "केन वेबिंग रोल",
    category: "raw",
    tagline: "Rattan cane webbing mesh roll — 1.5 ft × 50 ft & 2 ft × 50 ft",
    description:
      "Factory-woven natural rattan cane webbing with the classic hexagonal (radio/cane) mesh — the same premium JAT & RADAING cane material used in our own furniture. Each roll is 50 feet long and available in two widths: 1.5 feet × 50 feet and 2 feet × 50 feet. Perfect for chair back & seat restoration, cabinet and door inserts, headboards, partitions, lamps and DIY cane projects. Bulk rolls for architects, interior designers and furniture makers supplied across India.",
    price: 4250,
    mrp: 4999,
    rating: 4.8,
    reviewCount: 186,
    image: IMAGES.webbingRoll,
    gallery: [IMAGES.webbingRoll, IMAGES.weaveHex, IMAGES.chairWeave],
    badge: "1.5×50 & 2×50 ft",
    bestseller: true,
    featured: true,
    unit: "per 50 ft roll",
    leadTime: "Ready stock · Courier across India",
    variants: [
      { label: '1.5 ft × 50 ft', detail: "18 inch width · 50 feet length", price: 4250, mrp: 4999, sku: "AP-WEB-15-50" },
      { label: '2 ft × 50 ft', detail: "24 inch width · 50 feet length", price: 5499, mrp: 6299, sku: "AP-WEB-20-50" },
    ],
    features: [
      "Genuine machine-woven rattan cane webbing",
      "Two sizes: 1.5 ft × 50 ft & 2 ft × 50 ft",
      "Classic 1/2 inch hexagonal open mesh",
      "Tight, uniform weave — easy to stretch & fit",
      "For chairs, sofas, cabinets, doors & décor",
      "Trade & bulk pricing for architects & manufacturers",
    ],
  },
  {
    id: "natural-cane-sticks",
    name: "Natural Cane Sticks / Rattan Poles (Bundle)",
    category: "raw",
    tagline: "Raw cane poles for weaving, craft & construction",
    description:
      "Straight, dried and treated natural cane sticks sold by the bundle — ideal for weaving, furniture repair, mandaps, craft work and garden supports. Multiple diameters and lengths available; wholesale supply to workshops and decorators.",
    price: 149,
    mrp: 199,
    rating: 4.7,
    reviewCount: 98,
    image: IMAGES.caneProcessing,
    gallery: [IMAGES.caneProcessing, IMAGES.craftsman, IMAGES.caneMarket],
    badge: "Wholesale",
    featured: true,
    unit: "per bundle",
    variants: [
      { label: "3 ft Bundle", detail: "10 sticks · thin craft grade", price: 149, mrp: 199, sku: "AP-STICK-3" },
      { label: "6 ft Bundle", detail: "10 sticks · furniture grade", price: 299, mrp: 399, sku: "AP-STICK-6" },
      { label: "8 ft Pole", detail: "single thick pole · construction", price: 129, mrp: 169, sku: "AP-POLE-8" },
    ],
    features: ["Sun-dried & termite treated", "Multiple diameters", "Bulk mandap/decor supply", "Ahmedabad same-day delivery"],
  },
  {
    id: "raw-cane-bamboo-supply",
    name: "Raw Cane & Bamboo Supply (Wholesale)",
    category: "raw",
    tagline: "Raw cane, bamboo & rattan for manufacturers",
    description:
      "We supply high-quality JAT and RADAING cane, bamboo poles and rattan skin to furniture manufacturers, architects, event decorators and exporters. Share your requirement for a bulk quote with transport across Gujarat and pan-India dispatch.",
    price: 0,
    rating: 4.9,
    reviewCount: 64,
    image: IMAGES.caneMarket,
    gallery: [IMAGES.caneMarket, IMAGES.caneProcessing, IMAGES.workshop],
    badge: "Bulk Quote",
    quoteOnly: true,
    unit: "bulk order",
    features: ["JAT & RADAING cane material", "Bamboo poles & rattan skin", "Container / truck loads", "Pan-India transport"],
  },

  /* ===== CANE FURNITURE ===== */
  {
    id: "royal-cane-sofa-set",
    name: "Royal Handwoven Cane Sofa Set (3+1+1)",
    category: "furniture",
    tagline: "Luxury cane sofa with plush cushions for living rooms",
    description:
      "Our signature 5-seater cane sofa set — a three-seater sofa plus two lounge chairs, built on a seasoned hardwood frame with fully handwoven rattan and premium foam cushions in your choice of fabric. A centrepiece for homes, resorts, cafés and lobbies.",
    price: 38999,
    mrp: 46000,
    rating: 4.9,
    reviewCount: 231,
    image: IMAGES.heroCozy,
    gallery: [IMAGES.heroCozy, IMAGES.heroLounge, IMAGES.outdoor],
    badge: "Bestseller",
    bestseller: true,
    featured: true,
    unit: "3+1+1 set",
    leadTime: "Made to order · 2–3 weeks",
    features: ["Seasoned teak-wood frame", "Handwoven premium rattan", "Custom cushion fabric & colour", "5-year frame warranty"],
  },
  {
    id: "cane-dining-set-6",
    name: "6-Seater Cane Dining Table & Chairs",
    category: "furniture",
    tagline: "Elegant cane-back dining set for family & cafés",
    description:
      "A solid-wood dining table with six cane-webbing back chairs, blending mid-century elegance with Gujarati handcraft. Comfortable, breathable cane backs and easy-clean cushions. Sizes and chair counts can be customized for homes, restaurants and hotels.",
    price: 24500,
    mrp: 29999,
    rating: 4.8,
    reviewCount: 174,
    image: IMAGES.diningCane,
    gallery: [IMAGES.diningCane, IMAGES.diningSet, IMAGES.heroLounge],
    badge: "Popular",
    bestseller: true,
    featured: true,
    unit: "table + 6 chairs",
    leadTime: "Made to order · 2–3 weeks",
    features: ["Solid wood & cane webbing", "Seats 6 comfortably", "Custom polish & upholstery", "Café/restaurant bulk orders"],
  },
  {
    id: "classic-cane-rocking-chair",
    name: "Classic Cane Rocking Chair",
    category: "furniture",
    tagline: "Relax in timeless handwoven comfort",
    description:
      "The beloved cane rocking chair of Gujarati homes — perfectly balanced rockers, a breathable woven back and seat, and a smooth honey polish. Each chair is hand-built and load-tested to 120 kg. Optional cushion set available.",
    price: 9999,
    mrp: 12999,
    rating: 4.9,
    reviewCount: 358,
    image: IMAGES.rocking,
    gallery: [IMAGES.rocking, IMAGES.armchairRattan, IMAGES.chairWeave],
    badge: "Bestseller",
    bestseller: true,
    featured: true,
    unit: "per chair",
    leadTime: "Ready / made to order · 7–10 days",
    features: ["Load tested up to 120 kg", "Ergonomic balanced rocking", "Hand-polished honey finish", "Optional cushion"],
  },
  {
    id: "outdoor-cane-furniture-set",
    name: "Outdoor Cane Garden Furniture Set",
    category: "furniture",
    tagline: "Weather-ready cane sofa, chairs & centre table",
    description:
      "A resort-style outdoor set with a three-seater cane sofa, two lounge chairs and a woven glass-top centre table. Treated rattan and powder-coated frame options make it ideal for balconies, gardens, poolside cafés and farmhouses.",
    price: 18499,
    mrp: 22999,
    rating: 4.7,
    reviewCount: 121,
    image: IMAGES.outdoor,
    gallery: [IMAGES.outdoor, IMAGES.outdoor2, IMAGES.gardenChairs],
    featured: true,
    unit: "4-piece set",
    leadTime: "Made to order · 2 weeks",
    features: ["Weather-treated cane", "Glass-top woven table", "Balcony & garden sizes", "Resort/café bulk supply"],
  },
  {
    id: "hanging-cane-swing-jhula",
    name: "Hanging Cane Swing / Egg Jhula with Stand",
    category: "furniture",
    tagline: "Cozy rattan egg swing for balcony & garden",
    description:
      "A beautiful handwoven cane egg swing with plush cushions, heavy-duty chain and a stable metal stand. A favourite for balconies, kids' rooms, resorts and café corners. Ceiling-hung jhula variants also available.",
    price: 8750,
    mrp: 11500,
    rating: 4.8,
    reviewCount: 209,
    image: IMAGES.swingEgg,
    gallery: [IMAGES.swingEgg, IMAGES.swing2, IMAGES.basketDecor],
    badge: "Trending",
    isNew: true,
    featured: true,
    unit: "swing + stand",
    leadTime: "Ready stock · 3–5 days",
    features: ["Free-standing heavy frame", "Thick soft cushions", "Indoor / outdoor use", "Ceiling jhula option"],
  },
  {
    id: "heritage-cane-armchair",
    name: "Heritage Cane Armchair with Cushion",
    category: "furniture",
    tagline: "Colonial-style cane lounge chair",
    description:
      "A heritage cane armchair with a carved wood frame, intricate woven back and plush seat — faithful to the vintage Ahmedabad workshop originals. Sold singly or as a pair with a centre table.",
    price: 7499,
    mrp: 9499,
    rating: 4.8,
    reviewCount: 87,
    image: IMAGES.armchairRattan,
    gallery: [IMAGES.armchairRattan, IMAGES.heroPlantsChair, IMAGES.chairWeave],
    unit: "per chair",
    features: ["Carved seasoned frame", "Detailed cane weaving", "Custom cushion fabric", "Pair + table option"],
  },
  {
    id: "balcony-cane-chair-pair",
    name: "Balcony Cane Chair Pair with Table",
    category: "furniture",
    tagline: "Compact 2-chair + table set for balconies",
    description:
      "A space-saving pair of handwoven cane chairs with a matching round cane-top table — perfect for morning chai on the balcony or a cozy café corner.",
    price: 12999,
    mrp: 15999,
    rating: 4.7,
    reviewCount: 143,
    image: IMAGES.gardenChairs,
    gallery: [IMAGES.gardenChairs, IMAGES.outdoor2, IMAGES.heroLounge],
    unit: "2 chairs + table",
    features: ["Compact urban sizing", "Matching woven table", "Custom polish", "Quick 1-week delivery"],
  },
  {
    id: "cane-pendant-lampshade",
    name: "Cane Pendant Lampshade / Hanging Lamp",
    category: "furniture",
    tagline: "Warm handwoven cane lighting",
    description:
      "A sculptural pendant lampshade handwoven from natural cane — casts beautiful woven shadows and warm ambience in living rooms, cafés, resorts and verandas. Multiple shapes and sizes.",
    price: 1899,
    mrp: 2499,
    rating: 4.8,
    reviewCount: 66,
    image: IMAGES.heroVintage,
    gallery: [IMAGES.heroVintage, IMAGES.wickerGoods, IMAGES.weaveHex],
    isNew: true,
    unit: "per lamp",
    features: ["Handwoven natural cane", "Includes fitting & wire", "Café/restaurant bulk rates", "Custom diameters"],
  },

  /* ===== HANDWOVEN ACCESSORIES ===== */
  {
    id: "round-cane-tray-small",
    name: "Round Cane Tray — Small (10 inch)",
    category: "accessories",
    tagline: "Handwoven serving & décor tray",
    description:
      "A compact round cane tray tightly woven by our artisans — perfect for chai cups, keys, puja items and table décor. Food-safe natural finish.",
    price: 200,
    mrp: 260,
    rating: 4.8,
    reviewCount: 502,
    image: IMAGES.tray,
    gallery: [IMAGES.tray, IMAGES.trayBreakfast, IMAGES.weaveBasket],
    featured: true,
    unit: "10 inch diameter",
    features: ["Tight durable weave", "Food-safe polish", "Multi-use décor tray", "Gift packing available"],
  },
  {
    id: "round-cane-tray-large",
    name: "Round Cane Tray — Large (14 inch)",
    category: "accessories",
    tagline: "Grand serving tray for breakfast & hospitality",
    description:
      "The large 14-inch version of our best-selling round cane tray — generous enough for a full breakfast, thali service or centre-table styling. A favourite gift and café supply item.",
    price: 300,
    mrp: 399,
    rating: 4.9,
    reviewCount: 438,
    image: IMAGES.trayBreakfast,
    gallery: [IMAGES.trayBreakfast, IMAGES.tray, IMAGES.wickerGoods],
    featured: true,
    unit: "14 inch diameter",
    features: ["Generous 14 inch size", "Raised woven rim", "Café & hotel supply", "Bulk gifting orders"],
  },
  {
    id: "wooden-brush-set-3",
    name: "Wooden Cleaning Brushes — Set of 3",
    category: "accessories",
    tagline: "Natural wooden brushes · 3 pieces only ₹100",
    description:
      "A value set of three natural-wood cleaning brushes with sturdy bristles for kitchen, sink and household cleaning. Plastic-free and long-lasting — the famous ₹100 three-piece set.",
    price: 100,
    mrp: 150,
    rating: 4.6,
    reviewCount: 681,
    image: IMAGES.brush1,
    gallery: [IMAGES.brush1, IMAGES.brush2],
    badge: "3 Pc ₹100",
    featured: true,
    unit: "set of 3",
    features: ["Set of 3 brushes", "Natural wood & bristles", "Plastic-free home", "Bulk kirana supply"],
  },
  {
    id: "cane-coaster-set-6",
    name: "Cane Coaster Set of 6 with Holder",
    category: "accessories",
    tagline: "Elegant woven coasters for every table",
    description:
      "Six intricately woven cane coasters with a matching holder — protect furniture in style. A popular return-gift and corporate-gifting choice; custom tags and bulk branding available.",
    price: 349,
    mrp: 499,
    rating: 4.7,
    reviewCount: 214,
    image: IMAGES.wickerGoods,
    gallery: [IMAGES.wickerGoods, IMAGES.weaveBasket, IMAGES.tray],
    unit: "set of 6",
    features: ["6 coasters + holder", "Heat & moisture resistant", "Gift box option", "Bulk event gifting"],
  },
  {
    id: "handwoven-cane-storage-basket",
    name: "Handwoven Cane Storage Basket",
    category: "accessories",
    tagline: "Baskets for laundry, toys & organization",
    description:
      "Sturdy cylindrical cane baskets in multiple sizes for laundry, toys, towels and shop display. Each basket is hand-finished with reinforced rims and optional lids.",
    price: 499,
    mrp: 699,
    rating: 4.8,
    reviewCount: 176,
    image: IMAGES.basketDecor,
    gallery: [IMAGES.basketDecor, IMAGES.wickerGoods, IMAGES.weaveBasket],
    unit: "per basket",
    variants: [
      { label: "Small", detail: "10 × 8 inch", price: 499, mrp: 699, sku: "AP-BSK-S" },
      { label: "Medium", detail: "14 × 12 inch", price: 749, mrp: 999, sku: "AP-BSK-M" },
      { label: "Large + Lid", detail: "18 × 16 inch", price: 1099, mrp: 1399, sku: "AP-BSK-L" },
    ],
    features: ["Reinforced rim & base", "Optional fitted lid", "Natural honey finish", "Custom sizes for shops"],
  },

  /* ===== BAGS & FASHION ===== */
  {
    id: "handmade-cane-tote-bag",
    name: "Handmade Cane Tote Bag with Leather Handles",
    category: "bags",
    tagline: "Spacious woven cane tote for daily elegance",
    description:
      "A structured rectangular cane tote with premium tan leather handles and a soft cotton lining — roomy enough for a laptop, tiffin and daily essentials. Handwoven by our women artisans.",
    price: 1250,
    mrp: 1699,
    rating: 4.8,
    reviewCount: 142,
    image: IMAGES.caneBags,
    gallery: [IMAGES.caneBags, IMAGES.bagSummer],
    badge: "Bestseller",
    bestseller: true,
    featured: true,
    unit: "per bag",
    features: ["Genuine cane weaving", "Leather-look handles", "Cotton lining & pocket", "Lightweight & durable"],
  },
  {
    id: "round-cane-sling-bag",
    name: "Round Cane Sling Bag with Strap",
    category: "bags",
    tagline: "The iconic round rattan crossbody",
    description:
      "The instagram-famous round cane sling with a spiral-woven face, secure closure and adjustable leather-look strap. Fits phone, wallet and essentials — perfect for outings and gifting.",
    price: 999,
    mrp: 1399,
    rating: 4.9,
    reviewCount: 268,
    image: IMAGES.caneBags,
    gallery: [IMAGES.caneBags, IMAGES.bagSummer],
    badge: "Trending",
    bestseller: true,
    featured: true,
    unit: "per bag",
    features: ["Iconic circular design", "Adjustable crossbody strap", "Cotton-lined interior", "Secure zip/button closure"],
  },
  {
    id: "cane-handbag-dome",
    name: "Dome Cane Handbag with Top Handle",
    category: "bags",
    tagline: "Graceful dome-shaped woven handbag",
    description:
      "A vintage-inspired dome cane handbag with an arched top handle and twist clasp. Elegant for weddings, festivals and gifting, with a lined interior.",
    price: 1450,
    mrp: 1899,
    rating: 4.7,
    reviewCount: 96,
    image: IMAGES.caneBags,
    gallery: [IMAGES.caneBags, IMAGES.bagSummer],
    featured: true,
    unit: "per bag",
    features: ["Dome silhouette", "Comfort top handle", "Twist-lock closure", "Festive & gift ready"],
  },
  {
    id: "classic-cane-box-bag",
    name: "Classic Cane Box Handbag",
    category: "bags",
    tagline: "Structured box bag with brass clasp",
    description:
      "A structured rectangular cane box bag with a polished brass clasp and top handle — a timeless accessory that pairs with both ethnic and western wear.",
    price: 1100,
    mrp: 1499,
    rating: 4.8,
    reviewCount: 118,
    image: IMAGES.caneBags,
    gallery: [IMAGES.caneBags, IMAGES.bagSummer],
    featured: true,
    unit: "per bag",
    features: ["Rigid box structure", "Brass-finish clasp", "Roomy lined interior", "Includes sling option"],
  },
  {
    id: "cane-clutch-purse",
    name: "Cane Clutch Purse — Floral Weave",
    category: "bags",
    tagline: "Compact floral-woven party clutch",
    description:
      "An exquisite small cane clutch with an open floral weave and twin wooden-knob clasp. The perfect return gift or festive accessory for weddings and garba nights.",
    price: 750,
    mrp: 999,
    rating: 4.9,
    reviewCount: 187,
    image: IMAGES.caneBags,
    gallery: [IMAGES.caneBags, IMAGES.bagSummer],
    badge: "Gift Favourite",
    featured: true,
    unit: "per clutch",
    features: ["Intricate floral cane weave", "Twin knob clasp", "Includes chain strap", "Bulk wedding gifting"],
  },
];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

/* ---------------- Reviews ---------------- */
export interface Review {
  id: string;
  name: string;
  area: string;
  rating: number;
  text: string;
  date: string;
  source: "Google" | "Store";
  hue: number;
}

export const SEED_REVIEWS: Review[] = [
  {
    id: "rv-neha",
    name: "Neha Desai",
    area: "Satellite, Ahmedabad",
    rating: 5,
    text: "Exceptional quality and beautiful craftsmanship. The cane sofa set transformed our living room — guests keep asking where we got it!",
    date: "2 months ago",
    source: "Google",
    hue: 28,
  },
  {
    id: "rv-amit",
    name: "Amit Mehta",
    area: "Prahlad Nagar, Ahmedabad",
    rating: 5,
    text: "Timeless designs and superb finish. Ordered 40 cane chairs for our café and the whole batch was consistent, sturdy and delivered on time.",
    date: "1 month ago",
    source: "Google",
    hue: 205,
  },
  {
    id: "rv-priya",
    name: "Priya Patel",
    area: "Chandkheda, Ahmedabad",
    rating: 5,
    text: "A true blend of tradition and elegance. I bought the 5 ft exercise lathi and two webbing rolls for my father's old chair restoration — perfect quality.",
    date: "3 weeks ago",
    source: "Store",
    hue: 340,
  },
  {
    id: "rv-rahul",
    name: "Rahul Sharma",
    area: "Maninagar, Ahmedabad",
    rating: 5,
    text: "Highly recommended for handcrafted cane furniture. Chandrakant ji personally helped with custom dining dimensions. Very fair pricing.",
    date: "2 weeks ago",
    source: "Google",
    hue: 150,
  },
  {
    id: "rv-kavita",
    name: "Kavita Shah",
    area: "C.G. Road, Ahmedabad",
    rating: 5,
    text: "Ordered cane clutches and coasters in bulk for my daughter's wedding return gifts. Premium finishing and safe packing. Everyone loved them!",
    date: "1 week ago",
    source: "Store",
    hue: 45,
  },
  {
    id: "rv-imran",
    name: "Imran Sheikh",
    area: "Kalupur, Ahmedabad",
    rating: 5,
    text: "Best rate for cane webbing rolls in whole Ahmedabad. The 2×50 ft roll I purchased had a clean uniform mesh. Genuine wholesale dealer since decades.",
    date: "5 days ago",
    source: "Google",
    hue: 265,
  },
];

/* ---------------- Home content ---------------- */
export const HERO_SLIDES = [
  {
    id: "h1",
    image: IMAGES.heroCozy,
    eyebrow: "Estd. 1956 · 70 Years of Excellence",
    titleTop: "Timeless Craftsmanship",
    titleAccent: "in Handwoven Cane",
    subtitle: "Sofas · Dining Sets · Rocking Chairs · Exercise Lathi · Cane Webbing Rolls",
    ctaPrimary: { label: "Explore Collection", target: "collections" },
    ctaSecondary: { label: "WhatsApp Order", wa: true },
  },
  {
    id: "h2",
    image: IMAGES.rocking,
    eyebrow: "Ahmedabad's Cane Heritage",
    titleTop: "Relax in a",
    titleAccent: "Handwoven Classic",
    subtitle: "Rocking chairs, jhulas & lounge pieces made by master artisans — built to last generations.",
    ctaPrimary: { label: "Shop Cane Furniture", target: "collections" },
    ctaSecondary: { label: "Visit Our Story", target: "story" },
  },
  {
    id: "h3",
    image: IMAGES.webbingRoll,
    eyebrow: "Exercise & Raw Cane Specials",
    titleTop: "Exercise Lathi 4·5·6 ft",
    titleAccent: "Webbing Rolls 1.5/2 × 50 ft",
    subtitle: "Ready stock of premium cane danda and hexagonal cane webbing rolls — retail & wholesale across Gujarat.",
    ctaPrimary: { label: "View Lathi & Rolls", target: "special-range" },
    ctaSecondary: { label: "Get Bulk Rate on WhatsApp", wa: true },
  },
];

export const FEATURE_STRIP = [
  { icon: "leaf", title: "100% Natural Materials", text: "Certified fine cane & rattan" },
  { icon: "diamond", title: "Premium Quality Craftsmanship", text: "70 years of master handwork" },
  { icon: "truck", title: "Safe Delivery Across Gujarat", text: "Careful packing · pan-India" },
  { icon: "shield", title: "Custom Orders Welcome", text: "Sizes, polish & fabric of choice" },
] as const;

export const STATS = [
  { value: "70+", label: "Years of Heritage", icon: "leaf" },
  { value: "5000+", label: "Pieces Crafted", icon: "diamond" },
  { value: "1956", label: "Established in Ahmedabad", icon: "calendar" },
  { value: "1000+", label: "Happy Reviews", icon: "star" },
];

export const ARCHITECT_SERVICES = [
  {
    icon: "ruler",
    title: "Custom Cane Panels & Webbing",
    text: "Made-to-measure cane webbing panels, door & cabinet inserts and partitions for residential and commercial projects.",
  },
  {
    icon: "armchair",
    title: "Hospitality & Café Furniture",
    text: "Bulk supply of durable cane chairs, sofas and outdoor sets for hotels, resorts, cafés, restaurants and offices.",
  },
  {
    icon: "roll",
    title: "Webbing Rolls & Raw Cane",
    text: "Trade supply of 1.5×50 ft and 2×50 ft cane webbing rolls plus raw cane poles — steady stock for manufacturers.",
  },
  {
    icon: "pen",
    title: "Design & CAD Support",
    text: "Share drawings or reference images; our workshop helps with sizing, material selection and finish development.",
  },
];

export const PROCESS_STEPS = [
  { no: "01", title: "Share Your Idea", text: "Send measurements, reference photos or a BOQ on WhatsApp / email." },
  { no: "02", title: "Material & Quote", text: "We suggest cane, webbing and finish options with transparent pricing." },
  { no: "03", title: "Handcrafting", text: "Our artisans build, weave and polish your order with progress photos." },
  { no: "04", title: "Safe Delivery & Fit", text: "Careful packaging, transport across India and fitting support on request." },
];
