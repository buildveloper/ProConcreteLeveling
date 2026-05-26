"use client";

import { Phone, ChevronUp } from "lucide-react";
import { useState, useEffect } from "react";

export default function MobileBottomBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Mobile bottom action bar */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border p-3 flex items-center gap-3 transition-transform duration-300 md:hidden ${
          show ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <a
          href="tel:+18324941234"
          className="flex-1 flex items-center justify-center gap-2 bg-accent text-white font-semibold py-3 px-4 rounded-lg hover:bg-accent-dark transition-colors"
        >
          <Phone className="w-4 h-4" />
          Call Now
        </a>
        <a
          href="/contact"
          className="flex-1 flex items-center justify-center gap-2 bg-cta text-white font-semibold py-3 px-4 rounded-lg hover:bg-cta-hover transition-colors"
        >
          Free Quote
        </a>
      </div>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-20 right-4 md:bottom-8 z-40 w-10 h-10 flex items-center justify-center rounded-full bg-accent text-white shadow-lg transition-all duration-300 hover:bg-accent-dark ${
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    </>
  );
}
