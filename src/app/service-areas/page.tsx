"use client";

import {
  MapPin,
  CheckCircle2,
  ChevronRight,
  Building2,
  Home,
  Phone,
  ArrowRight,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import CTABanner from "@/components/CTABanner";
import { COMPANY, SERVICE_AREAS } from "@/lib/data";

export default function ServiceAreasPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="container-wide px-6 relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-amber-300 border border-white/10 mb-5">
                <MapPin className="w-4 h-4" />
                Service Areas
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Serving{" "}
                <span className="gradient-text">Greater Houston</span> & Surrounding Communities
              </h1>
              <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                From Katy to The Woodlands, Sugar Land to Conroe—we provide
                premium concrete leveling services throughout the Houston
                metropolitan area.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Coverage Details */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <ScrollReveal>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Cities We Serve
                </h2>
                <p className="text-muted mb-8">
                  Our team provides concrete leveling services to residential and
                  commercial customers across the following communities:
                </p>
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                  {SERVICE_AREAS.map((area) => (
                    <div
                      key={area.slug}
                      id={area.slug}
                      className="flex items-center gap-3 p-2"
                    >
                      <MapPin className="w-4 h-4 text-accent shrink-0" />
                      <span className="text-foreground font-medium">{area.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="bg-surface border border-border rounded-2xl p-8">
                <h3 className="text-xl font-bold text-foreground mb-4">
                  Not Sure If We Cover Your Area?
                </h3>
                <p className="text-muted leading-relaxed mb-6">
                  We&apos;re constantly expanding our service area. Even if your
                  city isn&apos;t listed, give us a call—we may be able to help!
                  We serve most communities within a 60-mile radius of Brookshire, TX.
                </p>
                <div className="space-y-3">
                  <a
                    href="tel:+18324941234"
                    className="flex items-center justify-center gap-2 w-full bg-accent text-white px-4 py-3 rounded-xl font-semibold hover:bg-accent-dark transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    (832) 494-1234
                  </a>
                  <a
                    href="/contact"
                    className="flex items-center justify-center gap-2 w-full bg-cta text-white px-4 py-3 rounded-xl font-semibold hover:bg-cta-hover transition-colors"
                  >
                    Request a Free Quote
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Service Types */}
      <section className="section-padding bg-surface">
        <div className="container-wide">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="section-label">Coverage</span>
              <h2 className="section-title">
                Residential & Commercial Coverage
              </h2>
              <p className="section-subtitle mx-auto">
                We provide concrete leveling for all types of properties throughout
                the Houston area.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal>
              <div className="bg-card border border-border rounded-2xl p-8 card-hover">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-5">
                  <Home className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Residential Service Areas
                </h3>
                <p className="text-sm text-muted mb-4">
                  We serve homeowners throughout the Houston metro area. Whether
                  you&apos;re in Katy, Sugar Land, or The Woodlands, we can help
                  with your driveway, sidewalk, patio, garage floor, or step leveling needs.
                </p>
                <ul className="space-y-2">
                  {["Same-day service available", "Free on-site estimates", "Weekend appointments", "10-year warranty"].map(
                    (item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        {item}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="bg-card border border-border rounded-2xl p-8 card-hover">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-5">
                  <Building2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Commercial Service Areas
                </h3>
                <p className="text-sm text-muted mb-4">
                  We provide commercial concrete leveling for businesses, retail
                  centers, warehouses, apartment complexes, and municipal properties
                  across the entire Houston region.
                </p>
                <ul className="space-y-2">
                  {["After-hours service available", "Multi-slab project discounts", "Detailed documentation", "ADA compliance ensured"].map(
                    (item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        {item}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
