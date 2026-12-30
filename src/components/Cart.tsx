import { useEffect, useMemo, useState } from "react";
import {
  BadgeCheck,
  CheckCircle2,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { cn } from "../utils/cn";
import { BUSINESS, inr, waLink, waOrderLink } from "../data/site";
import { useStore, type Order } from "../store/StoreContext";
import { WhatsAppIcon } from "./ui";

const FREE_DELIVERY_AT = 999;

/* ================= Cart drawer ================= */
export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cart,
    subtotal,
    updateQty,
    removeLine,
    setCheckoutOpen,
  } = useStore();

  const remaining = Math.max(0, FREE_DELIVERY_AT - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_AT) * 100);

  return (
    <div className={cn("fixed inset-0 z-[70]", cartOpen ? "pointer-events-auto" : "pointer-events-none")} aria-hidden={!cartOpen}>
      <div
        className={cn("absolute inset-0 bg-bark-950/70 backdrop-blur-sm transition-opacity duration-300", cartOpen ? "opacity-100" : "opacity-0")}
        onClick={() => setCartOpen(false)}
      />
      <aside
        className={cn(
          "absolute right-0 top-0 flex h-[100dvh] w-full max-w-[27rem] flex-col bg-cream-100 shadow-warm transition-transform duration-[400ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]",
          cartOpen ? "translate-x-0" : "translate-x-full",
        )}
        role="dialog"
        aria-label="Shopping cart"
      >
        <div className="brown-panel grain relative flex items-center justify-between px-5 py-4">
          <h3 className="flex items-center gap-2.5 font-display text-xl font-extrabold text-cream-50">
            <ShoppingBag className="h-5 w-5 text-gold-300" />
            Your Cart
            <span className="grid min-w-[26px] place-items-center rounded-full bg-gold-400 px-1.5 py-0.5 text-xs font-black text-bark-950">
              {cart.reduce((n, l) => n + l.qty, 0)}
            </span>
          </h3>
          <button type="button" onClick={() => setCartOpen(false)} aria-label="Close cart" className="icon-btn !h-9 !w-9">
            <X className="h-5 w-5" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="grid h-24 w-24 place-items-center rounded-full bg-gold-100 text-gold-700">
              <ShoppingBag className="h-11 w-11" strokeWidth={1.5} />
            </span>
            <h4 className="font-display text-2xl font-bold text-bark-950">Your cart is empty</h4>
            <p className="text-sm leading-relaxed text-bark-600">
              Add our famous Exercise Lathi (4·5·6 ft), Cane Webbing Rolls (1.5/2 × 50 ft) or handcrafted furniture.
            </p>
            <button type="button" onClick={() => setCartOpen(false)} className="btn btn-gold mt-2">
              Explore Collection
            </button>
            <a
              href={waLink("Namaste! I want to order cane products but need help choosing.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-green-700 hover:underline"
            >
              <WhatsAppIcon className="h-4 w-4" /> Or chat with {BUSINESS.owner.split(" ")[0]} Ji
            </a>
          </div>
        ) : (
          <>
            {/* Free delivery meter */}
            <div className="border-b border-bark-700/10 bg-gold-50 px-5 py-3">
              <p className="flex items-center gap-2 text-xs font-bold text-bark-800">
                <Truck className="h-4 w-4 text-gold-700" />
                {remaining > 0 ? (
                  <>Add <span className="text-gold-800">{inr(remaining)}</span> more for FREE Ahmedabad delivery</>
                ) : (
                  <span className="text-green-800">Yay! You've unlocked FREE delivery in Ahmedabad</span>
                )}
              </p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-bark-700/15">
                <div className="h-full rounded-full bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 transition-all duration-700" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {cart.map((line) => (
                <div key={line.key} className="flex gap-3 rounded-2xl border border-bark-700/10 bg-white/80 p-3 shadow-card">
                  <img src={line.image} alt={line.name} className="h-20 w-20 shrink-0 rounded-xl object-cover" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="line-clamp-2 text-[13px] font-extrabold leading-snug text-bark-950">{line.name}</h4>
                      <button
                        type="button"
                        onClick={() => removeLine(line.key)}
                        aria-label={`Remove ${line.name}`}
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-bark-500 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {line.variantLabel && (
                      <span className="mt-1 inline-flex w-fit rounded-md bg-gold-100 px-1.5 py-0.5 text-[10.5px] font-extrabold text-gold-800">
                        {line.variantLabel}
                      </span>
                    )}
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-full border border-bark-700/20 bg-cream-50">
                        <button type="button" aria-label="Decrease" onClick={() => updateQty(line.key, -1)} className="grid h-8 w-8 place-items-center rounded-full text-bark-800 hover:bg-cream-200 active:scale-90">
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-sm font-black">{line.qty}</span>
                        <button type="button" aria-label="Increase" onClick={() => updateQty(line.key, 1)} className="grid h-8 w-8 place-items-center rounded-full text-bark-800 hover:bg-cream-200 active:scale-90">
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-[15px] font-black text-bark-950">{inr(line.unitPrice * line.qty)}</p>
                        {line.mrp && line.qty > 0 && (
                          <p className="text-[11px] text-bark-500 line-through">{inr(line.mrp * line.qty)}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t border-bark-700/10 bg-white/85 px-5 py-4 backdrop-blur">
              <div className="flex items-center justify-between text-sm font-semibold text-bark-700">
                <span>Subtotal</span>
                <span className="font-display text-2xl font-black text-bark-950">{inr(subtotal)}</span>
              </div>
              <p className="text-[11.5px] text-bark-500">Delivery &amp; custom polishing charges confirmed on call/WhatsApp.</p>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  setCheckoutOpen(true);
                }}
                className="btn btn-gold btn-block"
              >
                <Lock className="h-4 w-4" /> Proceed to Checkout
              </button>
              <a
                href={waLink(
                  `Namaste ${BUSINESS.owner.split(" ")[0]} Ji! My cart at ${BUSINESS.name}:\n\n${cart
                    .map((l) => `• ${l.name}${l.variantLabel ? ` [${l.variantLabel}]` : ""} × ${l.qty} = ${inr(l.unitPrice * l.qty)}`)
                    .join("\n")}\n\nSubtotal: ${inr(subtotal)}\nPlease confirm availability & delivery.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa btn-block"
              >
                <WhatsAppIcon className="h-5 w-5" /> Checkout via WhatsApp
              </a>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

/* ================= Checkout modal ================= */
export function CheckoutModal() {
  const { checkoutOpen, setCheckoutOpen, cart, subtotal, placeOrder, clearCart, profile, pushToast } = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [method, setMethod] = useState("WhatsApp Order Confirmation");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (checkoutOpen) {
      setName(profile.name || "");
      setPhone(profile.phone || "");
      setOrder(null);
      setErrors({});
    }
  }, [checkoutOpen, profile.name, profile.phone]);

  const orderSummary = useMemo(() => {
    if (!order) return "";
    return [
      `Order No: ${order.orderNo}`,
      `Name: ${order.name}`,
      `Phone: ${order.phone}`,
      `Address: ${order.address}`,
      "",
      "Items:",
      ...order.lines.map((l) => `• ${l.name}${l.variantLabel ? ` (${l.variantLabel})` : ""} × ${l.qty} — ${inr(l.unitPrice * l.qty)}`),
      "",
      `Subtotal: ${inr(order.subtotal)}`,
      `Payment: ${order.method}`,
      order.note ? `Note: ${order.note}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }, [order]);

  if (!checkoutOpen) return null;

  const validate = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 3) e.name = "Please enter your full name";
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) e.phone = "Enter a valid 10-digit mobile number";
    if (address.trim().length < 8) e.address = "Please enter complete delivery address";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (cart.length === 0) {
      pushToast("Your cart is empty", "error");
      setCheckoutOpen(false);
      return;
    }
    if (!validate()) {
      pushToast("Please fix the highlighted fields", "error");
      return;
    }
    const finalPhone = phone.replace(/\D/g, "").slice(-10);
    const created = placeOrder({ name: name.trim(), phone: finalPhone, address: address.trim(), method, note: note.trim() });
    setOrder(created);
    clearCart();
    pushToast(`Order ${created.orderNo} placed! Confirm on WhatsApp.`);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label="Checkout">
      <div className="anim-overlay absolute inset-0 bg-bark-950/80 backdrop-blur-sm" onClick={() => setCheckoutOpen(false)} />
      <div className="anim-modal relative flex max-h-[94dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[1.75rem] bg-cream-50 shadow-warm sm:rounded-[1.75rem]">
        <div className="brown-panel grain relative flex items-center justify-between px-6 py-4">
          <h3 className="font-display text-xl font-extrabold text-cream-50 sm:text-2xl">
            {order ? "Order Placed 🎉" : "Complete Your Order"}
          </h3>
          <button type="button" onClick={() => setCheckoutOpen(false)} aria-label="Close checkout" className="icon-btn !h-9 !w-9">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-7">
          {order ? (
            <div className="text-center">
              <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-green-100 text-green-700">
                <CheckCircle2 className="h-11 w-11" />
              </span>
              <h4 className="mt-4 font-display text-2xl font-black text-bark-950">Thank you, {order.name.split(" ")[0]} Ji!</h4>
              <p className="mt-1 text-sm text-bark-700">
                Your order <span className="font-black text-gold-800">{order.orderNo}</span> is saved. Our team will call{" "}
                <span className="font-bold">+91 {order.phone}</span> shortly.
              </p>

              <div className="mt-5 max-h-52 overflow-y-auto rounded-2xl border border-bark-700/15 bg-white p-4 text-left text-[13px]">
                {order.lines.map((l) => (
                  <div key={l.key} className="flex justify-between gap-3 border-b border-dashed border-bark-700/15 py-1.5 last:border-0">
                    <span className="font-semibold text-bark-800">
                      {l.name} {l.variantLabel && <span className="text-gold-800">({l.variantLabel})</span>} × {l.qty}
                    </span>
                    <span className="font-black">{inr(l.unitPrice * l.qty)}</span>
                  </div>
                ))}
                <div className="mt-2 flex justify-between border-t border-bark-700/20 pt-2 text-base font-black">
                  <span>Subtotal</span>
                  <span>{inr(order.subtotal)}</span>
                </div>
              </div>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                <a href={waOrderLink(orderSummary)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                  <WhatsAppIcon className="h-5 w-5" /> Confirm on WhatsApp
                </a>
                <button type="button" onClick={() => setCheckoutOpen(false)} className="btn btn-gold">
                  <BadgeCheck className="h-5 w-5" /> Continue Shopping
                </button>
              </div>
              <p className="mt-4 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-bark-600">
                <ShieldCheck className="h-4 w-4 text-green-700" /> Order details are stored securely and synced to our owner dashboard &amp; MongoDB orders.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              {/* Order summary mini */}
              <div className="mb-5 rounded-2xl border border-gold-300/50 bg-gold-50 p-4">
                <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-gold-800">Order Summary ({cart.length} items)</p>
                <div className="flex max-h-28 flex-wrap gap-x-4 gap-y-1 overflow-y-auto text-[12.5px] font-semibold text-bark-800">
                  {cart.map((l) => (
                    <span key={l.key} className="inline-flex items-center gap-1.5">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-gold-500 text-[10px] font-black text-bark-950">{l.qty}</span>
                      {l.name.split("—")[0]} {l.variantLabel ? `· ${l.variantLabel}` : ""}
                    </span>
                  ))}
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-gold-400/40 pt-2">
                  <span className="text-sm font-bold text-bark-800">Total payable</span>
                  <span className="font-display text-2xl font-black text-bark-950">{inr(subtotal)}</span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="co-name">Full Name *</label>
                  <input id="co-name" className={cn("input", errors.name && "!border-red-500 !ring-2 !ring-red-200")} placeholder="e.g. Ramesh Bhai Prajapati" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                  {errors.name && <p className="mt-1 text-xs font-bold text-red-600">{errors.name}</p>}
                </div>
                <div>
                  <label className="field-label" htmlFor="co-phone">Mobile Number *</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-bark-600">+91</span>
                    <input id="co-phone" inputMode="numeric" maxLength={10} className={cn("input !pl-12", errors.phone && "!border-red-500 !ring-2 !ring-red-200")} placeholder="87359 34319" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} autoComplete="tel" />
                  </div>
                  {errors.phone && <p className="mt-1 text-xs font-bold text-red-600">{errors.phone}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="field-label" htmlFor="co-address">Complete Delivery Address *</label>
                  <textarea id="co-address" className={cn("textarea", errors.address && "!border-red-500 !ring-2 !ring-red-200")} placeholder="House / shop no., street, area, Ahmedabad, Gujarat - 380004" value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" />
                  {errors.address && <p className="mt-1 text-xs font-bold text-red-600">{errors.address}</p>}
                </div>
                <div className="sm:col-span-2">
                  <span className="field-label">Payment Preference</span>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {["WhatsApp Order Confirmation", "Cash on Delivery", "UPI / Bank Transfer"].map((m) => (
                      <button
                        type="button"
                        key={m}
                        onClick={() => setMethod(m)}
                        className={cn(
                          "rounded-xl border-2 px-3 py-2.5 text-[12.5px] font-bold transition",
                          method === m ? "border-gold-600 bg-gold-100 text-bark-950 shadow-card" : "border-bark-700/20 bg-white text-bark-700 hover:border-gold-500/60",
                        )}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="field-label" htmlFor="co-note">Order Note (variant, polish, fabric, delivery date)</label>
                  <input id="co-note" className="input" placeholder="e.g. 6 ft lathi × 2; sofa in beige fabric" value={note} onChange={(e) => setNote(e.target.value)} />
                </div>
              </div>

              <button type="submit" className="btn btn-gold btn-block mt-6 !py-4 text-base">
                <CheckCircle2 className="h-5 w-5" /> Place Order · {inr(subtotal)}
              </button>
              <p className="mt-3 text-center text-[11.5px] font-semibold text-bark-500">
                By placing order you agree to a confirmation call. No advance charged for ready stock.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
