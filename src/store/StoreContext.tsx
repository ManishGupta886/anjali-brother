import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { PRODUCTS, SEED_REVIEWS, type Product, type Review, type Variant } from "../data/site";
import { api, syncToBackend } from "../services/api";

/* ---------------- Types ---------------- */
export interface CartLine {
  key: string;
  productId: string;
  name: string;
  image: string;
  variantLabel?: string;
  unitPrice: number;
  mrp?: number;
  qty: number;
}

export interface OrderCustomer {
  name: string;
  phone: string;
  address: string;
  method: string;
  note?: string;
}
export interface Order extends OrderCustomer {
  id: string;
  orderNo: string;
  lines: CartLine[];
  subtotal: number;
  createdAt: string;
  status: "New" | "Confirmed" | "Delivered";
}

export interface ToastItem {
  id: number;
  message: string;
  type: "success" | "info" | "error";
}

export interface ContactPrefill {
  subject: string;
  message?: string;
}

interface StoreValue {
  products: Product[];
  updateProductPrice: (id: string, price: number) => void;
  resetProductPrices: () => void;

  cart: CartLine[];
  cartCount: number;
  subtotal: number;
  addItem: (product: Product, variant?: Variant, qty?: number) => void;
  updateQty: (key: string, delta: number) => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;

  reviews: Review[];
  addReview: (r: { name: string; area: string; rating: number; text: string }) => Review;

  orders: Order[];
  placeOrder: (customer: OrderCustomer) => Order;
  updateOrderStatus: (id: string, status: Order["status"]) => void;

  profile: { name: string; phone: string };
  setProfile: (p: { name: string; phone: string }) => void;

  contactPrefill: ContactPrefill | null;
  setContactPrefill: (c: ContactPrefill | null) => void;

  cartOpen: boolean;
  setCartOpen: (b: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (b: boolean) => void;
  accountOpen: boolean;
  setAccountOpen: (b: boolean) => void;
  checkoutOpen: boolean;
  setCheckoutOpen: (b: boolean) => void;
  quickViewId: string | null;
  openQuickView: (id: string) => void;
  closeQuickView: () => void;

  toasts: ToastItem[];
  pushToast: (message: string, type?: ToastItem["type"]) => void;
  dismissToast: (id: number) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

/* ---------------- Storage helpers ---------------- */
function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full / private mode */
  }
}

const KEYS = {
  cart: "apb_cart_v1",
  orders: "apb_orders_v1",
  reviews: "apb_user_reviews_v1",
  prices: "apb_price_overrides_v1",
  profile: "apb_profile_v1",
};

/* ---------------- Provider ---------------- */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [priceOverrides, setPriceOverrides] = useState<Record<string, number>>(() =>
    load(KEYS.prices, {} as Record<string, number>),
  );
  const [products, setProducts] = useState<Product[]>(() =>
    PRODUCTS.map((p) =>
      priceOverrides[p.id] != null ? { ...p, price: priceOverrides[p.id] } : p,
    ),
  );

  const [cart, setCart] = useState<CartLine[]>(() => load(KEYS.cart, [] as CartLine[]));
  const [orders, setOrders] = useState<Order[]>(() => load(KEYS.orders, [] as Order[]));
  const [userReviews, setUserReviews] = useState<Review[]>(() =>
    load(KEYS.reviews, [] as Review[]),
  );
  const [profile, setProfileState] = useState(() =>
    load(KEYS.profile, { name: "", phone: "" } as { name: string; phone: string }),
  );

  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(null);

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  /* persist */
  useEffect(() => save(KEYS.cart, cart), [cart]);
  useEffect(() => save(KEYS.orders, orders), [orders]);
  useEffect(() => save(KEYS.reviews, userReviews), [userReviews]);
  useEffect(() => save(KEYS.prices, priceOverrides), [priceOverrides]);
  useEffect(() => save(KEYS.profile, profile), [profile]);

  /* body scroll lock for overlays */
  useEffect(() => {
    const anyOpen = cartOpen || searchOpen || accountOpen || checkoutOpen || quickViewId != null;
    document.body.style.overflow = anyOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, searchOpen, accountOpen, checkoutOpen, quickViewId]);

  /* escape closes top-most overlay */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (quickViewId) setQuickViewId(null);
      else if (checkoutOpen) setCheckoutOpen(false);
      else if (cartOpen) setCartOpen(false);
      else if (searchOpen) setSearchOpen(false);
      else if (accountOpen) setAccountOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quickViewId, checkoutOpen, cartOpen, searchOpen, accountOpen]);

  const pushToast = useCallback((message: string, type: ToastItem["type"] = "success") => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((t) => [...t.slice(-2), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 3600);
  }, []);
  const dismissToast = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  /* ---- products ---- */
  const updateProductPrice = useCallback((id: string, price: number) => {
    setPriceOverrides((ov) => ({ ...ov, [id]: price }));
    setProducts((ps) => ps.map((p) => (p.id === id ? { ...p, price } : p)));
  }, []);
  const resetProductPrices = useCallback(() => {
    setPriceOverrides({});
    setProducts(PRODUCTS);
  }, []);

  /* ---- cart ---- */
  const addItem = useCallback(
    (product: Product, variant?: Variant, qty = 1) => {
      const variantLabel = variant?.label;
      const key = `${product.id}::${variantLabel ?? "default"}`;
      const unitPrice = variant?.price ?? product.price;
      const mrp = variant?.mrp ?? product.mrp;
      setCart((prev) => {
        const existing = prev.find((l) => l.key === key);
        if (existing) {
          return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));
        }
        const line: CartLine = {
          key,
          productId: product.id,
          name: product.name,
          image: product.image,
          variantLabel,
          unitPrice,
          mrp,
          qty,
        };
        return [...prev, line];
      });
      pushToast(`${product.name}${variantLabel ? ` · ${variantLabel}` : ""} added to cart`);
    },
    [pushToast],
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((l) => (l.key === key ? { ...l, qty: Math.max(0, l.qty + delta) } : l))
        .filter((l) => l.qty > 0),
    );
  }, []);
  const setQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((l) => l.key !== key)
        : prev.map((l) => (l.key === key ? { ...l, qty } : l)),
    );
  }, []);
  const removeLine = useCallback((key: string) => {
    setCart((prev) => prev.filter((l) => l.key !== key));
  }, []);
  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = useMemo(() => cart.reduce((n, l) => n + l.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((n, l) => n + l.unitPrice * l.qty, 0), [cart]);

  /* ---- reviews ---- */
  const addReview = useCallback(
    (r: { name: string; area: string; rating: number; text: string }) => {
      const review: Review = {
        ...r,
        id: `ur-${Date.now()}`,
        date: "Just now",
        source: "Store",
        hue: Math.floor(Math.random() * 360),
      };
      setUserReviews((prev) => [review, ...prev]);
      syncToBackend(() => api.createReview({ ...review, createdAt: new Date().toISOString() }));
      return review;
    },
    [],
  );
  const reviews = useMemo(() => [...userReviews, ...SEED_REVIEWS], [userReviews]);

  /* ---- orders ---- */
  const placeOrder = useCallback(
    (customer: OrderCustomer) => {
      const now = new Date();
      const orderNo = `APB-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
        now.getDate(),
      ).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
      const order: Order = {
        ...customer,
        id: `ord-${Date.now()}`,
        orderNo,
        lines: cart,
        subtotal,
        createdAt: now.toISOString(),
        status: "New",
      };
      setOrders((prev) => [order, ...prev]);
      setProfileState({ name: customer.name, phone: customer.phone });
      syncToBackend(() =>
        api.createOrder({
          orderNo,
          customer: { name: customer.name, phone: customer.phone, address: customer.address },
          items: cart.map((l) => ({
            product: l.productId,
            name: l.name,
            variant: l.variantLabel,
            qty: l.qty,
            price: l.unitPrice,
          })),
          subtotal,
          paymentMethod: customer.method,
          note: customer.note,
          createdAt: order.createdAt,
        }),
      );
      return order;
    },
    [cart, subtotal],
  );

  const updateOrderStatus = useCallback((id: string, status: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  }, []);

  const setProfile = useCallback((p: { name: string; phone: string }) => setProfileState(p), []);

  const openQuickView = useCallback((id: string) => setQuickViewId(id), []);
  const closeQuickView = useCallback(() => setQuickViewId(null), []);

  const value: StoreValue = {
    products,
    updateProductPrice,
    resetProductPrices,
    cart,
    cartCount,
    subtotal,
    addItem,
    updateQty,
    setQty,
    removeLine,
    clearCart,
    reviews,
    addReview,
    orders,
    placeOrder,
    updateOrderStatus,
    profile,
    setProfile,
    contactPrefill,
    setContactPrefill,
    cartOpen,
    setCartOpen,
    searchOpen,
    setSearchOpen,
    accountOpen,
    setAccountOpen,
    checkoutOpen,
    setCheckoutOpen,
    quickViewId,
    openQuickView,
    closeQuickView,
    toasts,
    pushToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
