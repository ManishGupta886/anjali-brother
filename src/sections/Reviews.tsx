import { useState } from "react";
import { CheckCircle2, Send, Star } from "lucide-react";
import { cn } from "../utils/cn";
import { useStore } from "../store/StoreContext";
import { Avatar, Reveal, SectionHeading, Stars } from "../components/ui";

function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
    </svg>
  );
}

function ReviewForm() {
  const { addReview, pushToast } = useStore();
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || text.trim().length < 8) {
      pushToast("Please add your name and a few words about the product", "error");
      return;
    }
    addReview({ name: name.trim(), area: area.trim() || "Ahmedabad, Gujarat", rating, text: text.trim() });
    setDone(true);
    pushToast("Thank you! Your review has been published.");
    setName("");
    setArea("");
    setText("");
    setRating(5);
    window.setTimeout(() => setDone(false), 5000);
  };

  return (
    <form onSubmit={submit} className="paper-card rounded-[1.75rem] p-6 shadow-warm sm:p-8">
      <h3 className="font-display text-2xl font-black text-bark-950">Share Your Experience</h3>
      <p className="mt-1 text-[13px] font-semibold text-bark-600">Your review appears instantly and is saved to our MongoDB reviews collection.</p>

      {done && (
        <div className="anim-modal mt-4 flex items-center gap-2.5 rounded-2xl border border-green-300 bg-green-50 p-3.5 text-sm font-bold text-green-800">
          <CheckCircle2 className="h-5 w-5" /> Dhanyavaad! Your review is now live on this page.
        </div>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="rv-name">Your Name *</label>
          <input id="rv-name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Meena Ben" maxLength={40} />
        </div>
        <div>
          <label className="field-label" htmlFor="rv-area">Area / City</label>
          <input id="rv-area" className="input" value={area} onChange={(e) => setArea(e.target.value)} placeholder="e.g. Shahibaug, Ahmedabad" maxLength={48} />
        </div>
      </div>

      <div className="mt-4">
        <span className="field-label">Your Rating</span>
        <div className="flex items-center gap-1.5" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              aria-label={`${n} star`}
              onClick={() => setRating(n)}
              onMouseEnter={() => setHover(n)}
              className="p-0.5 transition-transform hover:scale-125 active:scale-95"
            >
              <Star className={cn("h-8 w-8 transition-colors", (hover || rating) >= n ? "fill-gold-500 text-gold-600 drop-shadow" : "fill-bark-700/15 text-bark-700/25")} />
            </button>
          ))}
          <span className="ml-2 text-sm font-black text-gold-800">{rating}.0 / 5</span>
        </div>
      </div>

      <div className="mt-4">
        <label className="field-label" htmlFor="rv-text">Your Review *</label>
        <textarea id="rv-text" className="textarea" value={text} onChange={(e) => setText(e.target.value)} placeholder="Tell us about the lathi finish, webbing quality, furniture comfort, delivery…" maxLength={400} />
        <p className="mt-1 text-right text-[11px] font-semibold text-bark-500">{text.length}/400</p>
      </div>

      <button type="submit" className="btn btn-gold btn-block !py-3.5">
        <Send className="h-4 w-4" /> Publish Review
      </button>
    </form>
  );
}

export default function Reviews() {
  const { reviews } = useStore();
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? reviews : reviews.slice(0, 6);

  return (
    <section id="reviews" className="brown-panel grain relative scroll-mt-24 overflow-hidden py-14 sm:py-20 lg:py-24" aria-label="Customer reviews">
      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            light
            eyebrow="Ratings & Testimonials"
            title="What Ahmedabad Says"
            highlight="About Us"
            subtitle="Real reviews from our owner admin dashboard & Google — and from customers who bought the exercise lathi, webbing rolls, furniture and bags."
          />
          <div className="mt-5 flex flex-col items-center justify-center gap-2">
            <Stars value={5} size={34} />
            <p className="text-sm font-bold text-cream-200/85">
              <span className="font-display text-2xl font-black text-gold-300">4.8 / 5</span> · Based on 1000+ Reviews
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {visible.map((r, i) => (
                <Reveal key={r.id} delay={(i % 2) * 90}>
                  <article className="flex h-full flex-col rounded-[1.5rem] border border-gold-400/22 bg-cream-50 p-5 shadow-warm transition hover:-translate-y-1 hover:border-gold-400/55 sm:p-6">
                    <div className="flex items-center gap-3">
                      <Avatar name={r.name} hue={r.hue} size={48} />
                      <div className="min-w-0">
                        <h3 className="truncate text-[15.5px] font-black text-bark-950">{r.name}</h3>
                        <p className="truncate text-[11.5px] font-bold text-bark-600">{r.area}</p>
                      </div>
                      <span className={cn("ml-auto inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[9.5px] font-black uppercase tracking-wide", r.source === "Google" ? "bg-blue-50 text-blue-700" : "bg-gold-100 text-gold-800")}>
                        {r.source === "Google" ? <GoogleG className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3 w-3" />}
                        {r.source}
                      </span>
                    </div>
                    <Stars value={r.rating} size={15} className="mt-3" />
                    <p className="mt-2.5 flex-1 text-[13.5px] font-medium leading-relaxed text-bark-800/95">“{r.text}”</p>
                    <p className="mt-3 text-[10.5px] font-bold uppercase tracking-wider text-bark-500">{r.date}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            {reviews.length > 6 && (
              <div className="mt-7 text-center">
                <button type="button" onClick={() => setShowAll((v) => !v)} className="btn btn-outline-gold">
                  {showAll ? "Show Fewer Reviews" : `Show All ${reviews.length} Reviews`}
                </button>
              </div>
            )}
          </div>

          <Reveal delay={120}>
            <div className="lg:sticky lg:top-32">
              <ReviewForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
