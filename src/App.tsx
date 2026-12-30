import { useEffect, useState } from "react";
import { StoreProvider } from "./store/StoreContext";
import Header, { MobileDock } from "./components/Header";
import Floating from "./components/Floating";
import ProductModal from "./components/ProductModal";
import { AccountModal, SearchOverlay, ToastStack } from "./components/Overlays";
import { CartDrawer, CheckoutModal } from "./components/Cart";

import Hero from "./sections/Hero";
import Specials from "./sections/Specials";
import HomePreview from "./sections/HomePreview";
import Collections from "./sections/Collections";
import Architects from "./sections/Architects";
import OwnerStory from "./sections/OwnerStory";
import Reviews from "./sections/Reviews";
import Contact from "./sections/Contact";
import Brochure from "./sections/Brochure";
import Footer from "./components/Footer";
import Admin from "./pages/Admin";

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash;
}

function Site() {
  return (
    <div className="min-h-screen overflow-x-clip bg-cream-100 font-sans text-bark-900">
      <a
        href="#collections"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold-400 focus:px-5 focus:py-3 focus:text-sm focus:font-black focus:text-bark-950"
      >
        Skip to products
      </a>

      <Header />

      <main>
        {/* 1. Home — hero, trust strip, marquee */}
        <Hero />
        {/* ⭐ Requested products on the same page: Exercise Lathi 4/5/6 ft & Cane Webbing Rolls 1.5×50 / 2×50 ft */}
        <Specials />
        {/* Home collection rows, featured project, review strip */}
        <HomePreview />
        {/* 2. Collections — full catalog with search & filters */}
        <Collections />
        {/* 3. Architects collaboration */}
        <Architects />
        {/* 4. Owner / Workshop / Our Story & Legacy */}
        <OwnerStory />
        {/* 5. Customer reviews + add review */}
        <Reviews />
        {/* 6. Contact / ready-to-order + inquiry form */}
        <Contact />
        {/* 7. Brochure-style page + printable brochure */}
        <Brochure />
      </main>

      <Footer />

      {/* Mobile conversion dock + WhatsApp / top FABs */}
      <MobileDock />
      <Floating />

      {/* Global overlays */}
      <CartDrawer />
      <CheckoutModal />
      <SearchOverlay />
      <AccountModal />
      <ProductModal />
      <ToastStack />
    </div>
  );
}

export default function App() {
  const hash = useHashRoute();
  if (hash.startsWith("#/admin")) return <Admin />;
  return (
    <StoreProvider>
      <Site />
    </StoreProvider>
  );
}
