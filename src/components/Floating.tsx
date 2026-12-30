import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "../utils/cn";
import { BUSINESS, waLink } from "../data/site";
import { WhatsAppIcon } from "./ui";

export default function Floating() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 650);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* WhatsApp FAB */}
      <a
        href={waLink(`Namaste ${BUSINESS.owner.split(" ")[0]} Ji! I am messaging from the ${BUSINESS.name} website.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with owner on WhatsApp"
        className="group fixed bottom-[5.1rem] left-4 z-40 hidden h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_16px_38px_-10px_rgba(37,211,102,0.85)] transition hover:scale-110 active:scale-95 max-md:hidden md:bottom-6 md:left-6 md:grid"
        style={{ animation: "pulseRing 2.6s infinite" }}
      >
        <WhatsAppIcon className="h-7 w-7" />
        <span className="pointer-events-none absolute left-[4.25rem] hidden whitespace-nowrap rounded-full bg-bark-950 px-3.5 py-2 text-xs font-extrabold text-cream-50 opacity-0 shadow-warm transition-all duration-300 group-hover:opacity-100 md:block">
          Chat with owner
        </span>
      </a>

      {/* Back to top */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={cn(
          "fixed bottom-[5.1rem] right-4 z-40 grid h-12 w-12 place-items-center rounded-full border border-gold-400/50 bg-bark-950/90 text-gold-300 shadow-warm backdrop-blur transition-all duration-300 hover:bg-gold-500 hover:text-bark-950 md:bottom-6 md:right-6",
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
        )}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}
