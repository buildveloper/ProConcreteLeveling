"use client";

import Link from "next/link";
import {
  ChevronRight,
  Building2,
  Home,
  Wrench,
  Landmark,
  Shield,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import CTABanner from "@/components/CTABanner";
import { SERVICE_CATEGORIES } from "@/lib/data";

const categoryIcons: Record<string, React.ReactNode> = {
  residential: <Home className="w-7 h-7" />,
  commercial: <Building2 className="w-7 h-7" />,
  foundation: <Shield className="w-7 h-7" />,
  municipal: <Landmark className="w-7 h-7" />,
  repair: <Wrench className="w-7 h-7" />,
};

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="container-wide px-6 relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-amber-300 border border-white/10 mb-5">
                <Wrench className="w-4 h-4" />
                Our Services
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Complete Concrete{" "}
                <span className="gradient-text">Leveling Services</span> in Houston
              </h1>
              <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                From residential driveways to commercial parking lots, municipal
                infrastructure to foundation repairs—our Quick Level™ polyurethane
                foam system handles it all. Save thousands with professional,
                permanent concrete leveling.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Service Categories */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="space-y-16">
            {SERVICE_CATEGORIES.map((cat, i) => (
              <ScrollReveal key={cat.id} delay={i * 100}>
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-4">
                      {categoryIcons[cat.id]}
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                      {cat.title}
                    </h2>
                    <p className="text-muted leading-relaxed mb-4">
                      {cat.description}
                    </p>
                    {cat.content && (
                      <div className="space-y-3 text-muted leading-relaxed mb-6">
                        {cat.content.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    )}
                    <Link
                      href={`/services/${cat.slug}`}
                      className="inline-flex items-center gap-2 text-accent font-semibold hover:text-accent-dark transition-colors"
                    >
                      View {cat.title} Details
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="space-y-4">
                    {/* If category has sub-services */}
                    {cat.services ? (
                      cat.services.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${cat.slug}/${service.slug}`}
                          className="block bg-card border border-border rounded-xl p-5 card-hover"
                        >
                          <h3 className="font-bold text-foreground mb-1 group-hover:text-accent transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-sm text-muted leading-relaxed line-clamp-2">
                            {service.description}
                          </p>
                        </Link>
                      ))
                    ) : (
                      /* For categories with no sub-services (foundation, municipal) */
                      <div className="bg-card border border-border rounded-xl p-6">
                        {cat.benefits && (
                          <>
                            <h3 className="font-bold text-foreground mb-4">Key Benefits</h3>
                            <ul className="space-y-2">
                              {cat.benefits.map((benefit, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm text-muted">
                                  <ChevronRight className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                                  {benefit}
                                </li>
                              ))}
                            </ul>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
