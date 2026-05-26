"use client";

import { Phone, ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  showPhone?: boolean;
}

export default function CTABanner({
  title = "Ready to Level Your Concrete?",
  subtitle = "Contact us today for your free, no-obligation estimate and see why Houston homeowners trust Pro Concrete Leveling.",
  showPhone = true,
}: CTABannerProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-accent via-accent-dark to-amber-800 py-16 md:py-20">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container-wide px-6 relative z-10">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {title}
            </h2>
            <p className="text-lg text-amber-100/90 mb-8 max-w-2xl mx-auto">
              {subtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+18324941234"
                className="btn-cta bg-white text-accent-dark hover:bg-amber-50 hover:text-accent-dark shadow-xl text-lg px-8 py-4"
              >
                <Phone className="w-5 h-5" />
                (832) 494-1234
              </a>
              {showPhone && (
                <a
                  href="/contact"
                  className="btn-outline border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 text-lg px-8 py-4"
                >
                  Get a Free Quote
                  <ArrowRight className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
