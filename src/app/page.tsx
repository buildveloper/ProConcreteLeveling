"use client";

import Link from "next/link";
import {
  Phone,
  ArrowRight,
  Star,
  ChevronRight,
  Shield,
  Clock,
  ThumbsUp,
  Building2,
  Home,
  Wrench,
  Landmark,
  Award,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import CTABanner from "@/components/CTABanner";
import TestimonialCard from "@/components/TestimonialCard";
import {
  COMPANY,
  SERVICE_CATEGORIES,
  STATS,
  PROCESS_STEPS,
  TESTIMONIALS,
  BEFORE_AFTERS,
} from "@/lib/data";

const categoryIcons: Record<string, React.ReactNode> = {
  residential: <Home className="w-6 h-6" />,
  commercial: <Building2 className="w-6 h-6" />,
  foundation: <Shield className="w-6 h-6" />,
  municipal: <Landmark className="w-6 h-6" />,
  repair: <Wrench className="w-6 h-6" />,
};

export default function HomePage() {
  return (
    <>
      {/* ==============================
          HERO SECTION
      ============================== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Background overlay pattern */}
        <div className="absolute inset-0 opacity-[0.04]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-amber-500/10 to-transparent" />
        <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-gradient-to-t from-amber-500/5 to-transparent" />

        <div className="container-wide px-6 relative z-10 pt-24 pb-16 md:pt-32 md:pb-20">
          <div className="max-w-4xl">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-amber-300 border border-white/10 mb-6">
                <Award className="w-4 h-4" />
                <span>Family-Owned • 5.0 Star Rated • 10-Year Warranty</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
                Houston&apos;s Premier{" "}
                <span className="gradient-text">Concrete Leveling</span>{" "}
                Specialists
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed">
                Save thousands by raising sunken concrete with our{" "}
                <strong className="text-white">Quick Level™</strong> polyurethane
                foam system. Driveways, sidewalks, patios, garage floors—we level
                it all.{" "}
                <strong className="text-white">Free estimates</strong> for
                Houston & surrounding areas.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+18324941234"
                  className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-500 to-amber-700 text-white px-8 py-4 rounded-xl text-lg font-bold shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] transition-all"
                >
                  <Phone className="w-5 h-5" />
                  (832) 494-1234
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/20 transition-all"
                >
                  Get Free Quote
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </ScrollReveal>

            {/* Trust indicators */}
            <ScrollReveal delay={400}>
              <div className="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  <span className="text-sm text-slate-300">
                    <strong className="text-white">5.0</strong> Rating
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Shield className="w-5 h-5 text-amber-400" />
                  <span className="text-sm">
                    <strong className="text-white">10-Year</strong> Warranty
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Award className="w-5 h-5 text-amber-400" />
                  <span className="text-sm">
                    Made in <strong className="text-white">USA</strong> Materials
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ==============================
          STATS COUNTER
      ============================== */}
      <section className="relative -mt-12 z-20">
        <div className="container-wide px-6">
          <div className="bg-card border border-border rounded-2xl shadow-xl p-6 md:p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {STATS.map((stat, i) => (
                <ScrollReveal key={i} delay={i * 100}>
                  <div className="text-center">
                    <p className="text-3xl md:text-4xl font-bold gradient-text">
                      {stat.value}{stat.suffix}
                    </p>
                    <p className="text-sm text-muted mt-1">{stat.label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==============================
          SERVICES OVERVIEW
      ============================== */}
      <section className="section-padding bg-surface">
        <div className="container-wide">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="section-label">Our Services</span>
              <h2 className="section-title">
                Complete Concrete Leveling Solutions
              </h2>
              <p className="section-subtitle mx-auto">
                From residential driveways to commercial parking lots, we provide
                professional polyurethane foam leveling for every concrete surface.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CATEGORIES.map((cat, i) => (
              <ScrollReveal key={cat.id} delay={i * 100}>
                <Link
                  href={`/services/${cat.slug}`}
                  className="group block bg-card border border-border rounded-2xl p-6 md:p-8 card-hover"
                >
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300 mb-5">
                    {categoryIcons[cat.id]}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-4">
                    {cat.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-accent group-hover:gap-2 transition-all">
                    Learn More
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==============================
          PROCESS SECTION
      ============================== */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="section-label">How It Works</span>
              <h2 className="section-title">Our Quick Level™ Process</h2>
              <p className="section-subtitle mx-auto">
                We&apos;ve perfected a 4-step process that delivers fast, permanent
                results for sunken concrete—often in just a few hours.
              </p>
            </div>
          </ScrollReveal>

          <div className="relative">
            {/* Connecting line (desktop) */}
            <div className="hidden lg:block absolute top-24 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-accent/20 via-accent to-accent/20" />

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
              {PROCESS_STEPS.map((step, i) => (
                <ScrollReveal key={step.step} delay={i * 100}>
                  <div className="relative text-center">
                    <div className="relative z-10 mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center text-white shadow-lg shadow-accent/25 mb-5">
                      <span className="text-xl font-bold">{step.step}</span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed max-w-xs mx-auto">
                      {step.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==============================
          TESTIMONIALS
      ============================== */}
      <section className="section-padding bg-surface">
        <div className="container-wide">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="section-label">Testimonials</span>
              <h2 className="section-title">What Our Customers Say</h2>
              <p className="section-subtitle mx-auto">
                With a perfect 5.0-star rating on HomeAdvisor, our customers
                consistently praise our professionalism, quality, and results.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.slice(0, 6).map((review, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <TestimonialCard {...review} />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center mt-10">
              <Link
                href="/reviews"
                className="btn-outline"
              >
                Read All Reviews
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ==============================
          BEFORE & AFTER
      ============================== */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="section-label">Before & After</span>
              <h2 className="section-title">See the Difference We Make</h2>
              <p className="section-subtitle mx-auto">
                From sunken and unsafe to smooth and level—our work speaks for
                itself.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BEFORE_AFTERS.map((item, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="group bg-card border border-border rounded-2xl overflow-hidden card-hover">
                  {/* Image placeholder */}
                  <div className="relative aspect-[16/10] bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center px-4">
                        <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-accent/10 flex items-center justify-center">
                          <span className="text-2xl font-bold text-accent">
                            {i + 1}
                          </span>
                        </div>
                        <p className="text-xs text-muted font-medium">
                          Before / After Photo
                        </p>
                      </div>
                    </div>
                    {/* Split indicator */}
                    <div className="absolute inset-y-0 left-1/2 w-px bg-white/40 dark:bg-white/20" />
                    <div className="absolute top-3 left-3 px-2 py-1 bg-red-500/90 text-white text-[10px] font-bold rounded uppercase">
                      Before
                    </div>
                    <div className="absolute top-3 right-3 px-2 py-1 bg-green-500/90 text-white text-[10px] font-bold rounded uppercase">
                      After
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==============================
          WHY CHOOSE US
      ============================== */}
      <section className="section-padding bg-surface">
        <div className="container-wide">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="section-label">Why Choose Us</span>
              <h2 className="section-title">The Pro Concrete Advantage</h2>
              <p className="section-subtitle mx-auto">
                We&apos;re not just concrete levelers—we&apos;re your neighbors,
                committed to quality and community.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Shield className="w-6 h-6" />,
                title: "10-Year Warranty",
                desc: "One of the best warranties in the industry. Fully transferable if you sell your home.",
              },
              {
                icon: <Star className="w-6 h-6" />,
                title: "5.0 Star Rated",
                desc: "Perfect rating on HomeAdvisor/Angi. Our customers love our work and it shows.",
              },
              {
                icon: <Clock className="w-6 h-6" />,
                title: "Same-Day Service",
                desc: "Most residential projects completed in 2-4 hours. No need to wait for days.",
              },
              {
                icon: <ThumbsUp className="w-6 h-6" />,
                title: "Family-Owned",
                desc: "Local Houston family business. We treat every customer like family.",
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="text-center p-6">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent mx-auto mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==============================
          CTA BANNER
      ============================== */}
      <CTABanner
        title="Don't Wait Until Someone Gets Hurt"
        subtitle="Uneven concrete is a liability. Fix it today with our professional polyurethane foam leveling. Free estimates for all Houston-area properties."
      />

      {/* ==============================
          SERVICE AREAS PREVIEW
      ============================== */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <div className="text-center mb-10">
              <span className="section-label">Coverage</span>
              <h2 className="section-title">Serving Greater Houston</h2>
              <p className="section-subtitle mx-auto">
                From Katy to The Woodlands, Spring to Sugar Land—we cover the
                entire Houston metropolitan area.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Houston", "Katy", "Spring", "The Woodlands",
                "Tomball", "Cypress", "Conroe", "Sugar Land",
                "Rosenberg", "Brookshire",
              ].map((city) => (
                <span
                  key={city}
                  className="px-4 py-2 bg-surface border border-border rounded-full text-sm text-foreground font-medium"
                >
                  {city}
                </span>
              ))}
            </div>
            <div className="text-center mt-6">
              <Link
                href="/service-areas"
                className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-dark transition-colors"
              >
                View All Service Areas
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
