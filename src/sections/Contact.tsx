import { useEffect, useState } from "react";
import { Clock, Mail, MapPin, Phone, Send, User } from "lucide-react";
import { BUSINESS, IMAGES, waLink } from "../data/site";
import { api, syncToBackend } from "../services/api";
import { useStore } from "../store/StoreContext";
import { Reveal, WhatsAppIcon } from "../components/ui";

const SUBJECTS = [
  "General Enquiry",
  "Exercise Lathi — 4 ft / 5 ft / 6 ft",
  "Cane Webbing Roll — 1.5×50 ft / 2×50 ft",
  "Cane Furniture — Sofa / Dining / Rocking / Jhula",
  "Cane Bags & Handwoven Accessories",
  "Architect / Designer Collaboration",
  "Bulk / Wholesale Trade Order",
  "Showroom & Workshop Visit",
];

export default function Contact() {
  const { contactPrefill, setContactPrefill, pushToast } = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [message, setMessage] = useState("");
  const [sentHref, setSentHref] = useState<string | null>(null);

  useEffect(() => {
    if (contactPrefill) {
      setSubject(contactPrefill.subject || SUBJECTS[0]);
      setMessage(contactPrefill.message ?? "");
      setSentHref(null);
      setContactPrefill(null);
    }
  }, [contactPrefill, setContactPrefill]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || phone.replace(/\D/g, "").length < 10) {
      pushToast("Please enter your name and a valid 10-digit mobile number", "error");
      return;
    }
    const text = `Namaste ${BUSINESS.owner.split(" ")[0]} Ji!\n\n*New enquiry from website*\nName: ${name.trim()}\nPhone: +91 ${phone}\nInterest: ${subject}\nMessage: ${message.trim() || "Please call me with details & price."}`;
    const href = waLink(text);
    setSentHref(href);
    syncToBackend(() =>
      api.createMessage({
        name: name.trim(),
        phone,
        subject,
        message: message.trim(),
        createdAt: new Date().toISOString(),
      }),
    );
    pushToast("Enquiry ready — tap the WhatsApp button to send it to owner");
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const infoRows = [
    { icon: User, label: "Owner / Master Craftsman", value: BUSINESS.ownerFull },
    { icon: Phone, label: "Call / WhatsApp", value: BUSINESS.phoneDisplay, href: `tel:+${BUSINESS.phoneIntl}` },
    { icon: Mail, label: "Email", value: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
    { icon: MapPin, label: "Showroom & Workshop", value: BUSINESS.addressFull },
    { icon: Clock, label: "Timings", value: BUSINESS.hours },
  ];

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-bark-950" aria-label="Contact and order">
      {/* background chair image (mock page 6) */}
      <img src={IMAGES.rocking} alt="Handwoven cane rocking chair" aria-hidden className="absolute inset-y-0 right-0 hidden h-full w-[46%] object-cover opacity-40 lg:block" />
      <div className="absolute inset-0 bg-gradient-to-r from-bark-950 via-bark-950/92 to-bark-950/55" />

      <div className="container-x relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        {/* Left copy + info */}
        <Reveal>
          <span className="eyebrow-light"><WhatsAppIcon className="h-4 w-4" /> Contact · Orders · Bulk Quotes</span>
          <h2 className="mt-4 font-display text-4xl font-black leading-[1.04] text-cream-50 sm:text-5xl lg:text-[3.7rem]">
            Ready to Order <br />
            Your <span className="text-gold-gradient italic">Dream Piece?</span>
          </h2>
          <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-cream-200/90">
            Chat with <strong className="text-gold-300">Chandrakant Sir</strong> directly for custom orders, bulk pricing on Exercise Lathi (4·5·6 ft) and Cane Webbing Rolls (1.5×50 / 2×50 ft), and delivery details across Gujarat.
          </p>

          <a
            href={waLink(`Namaste ${BUSINESS.owner.split(" ")[0]} Ji! I want to order a cane product / enquire about Lathi & Webbing Rolls.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa mt-7 !rounded-2xl !px-7 !py-4 text-base shadow-[0_20px_50px_-14px_rgba(37,211,102,0.8)]"
            style={{ animation: "pulseRing 2.4s infinite" }}
          >
            <WhatsAppIcon className="h-6 w-6" /> Chat on WhatsApp · {BUSINESS.phoneDisplay}
          </a>

          <ul className="mt-10 space-y-4">
            {infoRows.map((r) => {
              const Icon = r.icon;
              const inner = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-gold-400/30 bg-gold-400/12 text-gold-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-gold-400/85">{r.label}</span>
                    <span className="mt-0.5 block text-[14.5px] font-bold leading-snug text-cream-50">{r.value}</span>
                  </span>
                </>
              );
              return (
                <li key={r.label}>
                  {r.href ? (
                    <a href={r.href} className="group flex items-center gap-4 transition hover:translate-x-1">
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        {/* Right form */}
        <Reveal delay={140}>
          <div className="paper-card rounded-[2rem] p-6 shadow-warm sm:p-8">
            <h3 className="font-display text-2xl font-black text-bark-950 sm:text-[1.7rem]">Send Your Enquiry</h3>
            <p className="mt-1 text-[13px] font-semibold text-bark-600">Fill this and your WhatsApp app opens with everything pre-filled — no login needed.</p>

            {sentHref && (
              <div className="anim-modal mt-4 rounded-2xl border border-green-300 bg-green-50 p-4">
                <p className="text-sm font-bold text-green-900">Your enquiry is ready. If WhatsApp didn’t open, use the button below:</p>
                <a href={sentHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-sm mt-3">
                  <WhatsAppIcon className="h-4 w-4" /> Continue to WhatsApp
                </a>
              </div>
            )}

            <form onSubmit={submit} className="mt-5 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="ct-name">Your Name *</label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bark-500" />
                    <input id="ct-name" className="input !pl-10" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                  </div>
                </div>
                <div>
                  <label className="field-label" htmlFor="ct-phone">Mobile *</label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bark-500" />
                    <input id="ct-phone" inputMode="numeric" maxLength={10} className="input !pl-10" placeholder="10-digit number" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} autoComplete="tel" />
                  </div>
                </div>
              </div>
              <div>
                <label className="field-label" htmlFor="ct-subject">I’m interested in…</label>
                <select id="ct-subject" className="select" value={subject} onChange={(e) => setSubject(e.target.value)}>
                  {SUBJECTS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label" htmlFor="ct-message">Message / Requirement</label>
                <textarea id="ct-message" className="textarea" placeholder="e.g. Need 2 rolls of 2×50 ft webbing and 4 lathi of 5 ft; delivery to…" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={600} />
              </div>
              <button type="submit" className="btn btn-gold btn-block !py-4 text-[15px]">
                <Send className="h-4.5 w-4.5" /> Send Enquiry via WhatsApp
              </button>
              <p className="text-center text-[11.5px] font-semibold text-bark-500">
                Prefer calling? Reach the owner directly at <a className="font-black text-gold-800 hover:underline" href={`tel:+${BUSINESS.phoneIntl}`}>{BUSINESS.phoneDisplay}</a>
              </p>
            </form>
          </div>
        </Reveal>
      </div>

      {/* bottom split bar (mock page 6 footer strip) */}
      <div className="relative border-t border-gold-500/25 bg-bark-950/80">
        <div className="container-x grid divide-y divide-gold-500/15 py-0 text-center sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <a href="#story" className="group py-5 text-[13px] font-extrabold uppercase tracking-[0.18em] text-cream-100/90 transition hover:text-gold-300">
            Visit Showroom &amp; Meet the Owner
          </a>
          <a href="#brochure" className="group py-5 text-[13px] font-extrabold uppercase tracking-[0.18em] text-cream-100/90 transition hover:text-gold-300">
            View &amp; Download Brand Brochure
          </a>
        </div>
      </div>
    </section>
  );
}
