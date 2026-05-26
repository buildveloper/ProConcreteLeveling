"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import React from "react";
import {
  ChevronRight,
  CheckCircle2,
  Phone,
  Home,
  Building2,
  Wrench,
  Landmark,
  Shield,
  Clock,
  ArrowRight,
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

export default function ServiceSlugPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = React.use(params);

  // slug is an array from the catch-all [...slug]
  // slug[0] = category slug
  // slug[1] = sub-service slug (optional)
  // Reject URLs with more than 2 segments (e.g. /services/a/b/c)
  if (slug.length > 2) return notFound();

  const [categorySlug, serviceSlug] = slug;

  const category = SERVICE_CATEGORIES.find((c) => c.slug === categorySlug);
  if (!category) return notFound();

  // If there's a second segment, show the sub-service page
  if (serviceSlug) {
    if (!category.services) return notFound();
    const service = category.services.find((s) => s.slug === serviceSlug);
    if (!service) return notFound();

    return (
      <>
        {/* Sub-Service Page Header */}
        <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
          <div className="container-wide px-6 relative z-10">
            <ScrollReveal>
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
                  <Link href="/" className="hover:text-white transition-colors">Home</Link>
                  <ChevronRight className="w-3 h-3" />
                  <Link href="/services" className="hover:text-white transition-colors">Services</Link>
                  <ChevronRight className="w-3 h-3" />
                  <Link href={`/services/${category.slug}`} className="hover:text-white transition-colors">
                    {category.title}
                  </Link>
                  <ChevronRight className="w-3 h-3" />
                  <span className="text-amber-300">{service.title}</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  {service.title}{" "}
                  <span className="gradient-text">Houston</span>
                </h1>
                <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                  {service.tagline}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Sub-Service Content */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2">
                <ScrollReveal>
                  <div className="space-y-4 text-muted leading-relaxed mb-8">
                    {service.content?.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </ScrollReveal>

                {service.benefits && (
                  <ScrollReveal>
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold text-foreground mb-6">Why Choose {service.title}?</h2>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {service.benefits.map((benefit, i) => (
                          <div key={i} className="flex items-start gap-3 p-3">
                            <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                            <span className="text-sm text-muted">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                )}

                {service.process && service.process.length > 0 && (
                  <ScrollReveal>
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold text-foreground mb-6">Our Process</h2>
                      <div className="space-y-4">
                        {service.process.map((step, i) => (
                          <div key={i} className="flex items-start gap-4">
                            <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm shrink-0">
                              {i + 1}
                            </div>
                            <p className="text-muted leading-relaxed pt-1">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                )}
              </div>

              {/* Sub-Service Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-28 space-y-6">
                  <ScrollReveal>
                    <div className="bg-surface border border-border rounded-2xl p-6">
                      <h3 className="font-bold text-foreground mb-4">Get Your Free Quote</h3>
                      <p className="text-sm text-muted mb-4">
                        Contact us today for a free, no-obligation estimate.
                      </p>
                      <a
                        href="tel:+18324941234"
                        className="flex items-center justify-center gap-2 w-full bg-accent text-white px-4 py-3 rounded-xl font-semibold hover:bg-accent-dark transition-colors mb-3"
                      >
                        <Phone className="w-4 h-4" />
                        (832) 494-1234
                      </a>
                      <a
                        href="/contact"
                        className="flex items-center justify-center gap-2 w-full bg-cta text-white px-4 py-3 rounded-xl font-semibold hover:bg-cta-hover transition-colors"
                      >
                        Free Quote
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </ScrollReveal>

                  {category.services && category.services.length > 1 && (
                    <ScrollReveal delay={100}>
                      <div className="bg-surface border border-border rounded-2xl p-6">
                        <h3 className="font-bold text-foreground mb-4">
                          More {category.title.replace("Concrete Leveling", "").replace("& Restoration", "")} Services
                        </h3>
                        <div className="space-y-2">
                          {category.services
                            .filter((s) => s.slug !== service.slug)
                            .map((s) => (
                              <Link
                                key={s.slug}
                                href={`/services/${category.slug}/${s.slug}`}
                                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted hover:text-accent hover:bg-accent/5 transition-colors"
                              >
                                <ChevronRight className="w-3 h-3" />
                                {s.title}
                              </Link>
                            ))}
                        </div>
                      </div>
                    </ScrollReveal>
                  )}

                  <ScrollReveal delay={200}>
                    <div className="bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 rounded-2xl p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="w-5 h-5 text-accent" />
                        <h3 className="font-bold text-foreground">10-Year Warranty</h3>
                      </div>
                      <p className="text-sm text-muted">
                        Fully transferable warranty on all concrete leveling work.
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/20 rounded-2xl p-6 mt-3">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-5 h-5 text-accent" />
                        <h3 className="font-bold text-foreground">Fast Service</h3>
                      </div>
                      <p className="text-sm text-muted">
                        Most projects completed in 2-4 hours. Same-day service available.
                      </p>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CTABanner />
      </>
    );
  }

  // ====================
  // Category Page (no sub-service slug)
  // ====================
  const icon = categoryIcons[category.id];

  return (
    <>
      {/* Category Page Header */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="container-wide px-6 relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <ChevronRight className="w-3 h-3" />
                <Link href="/services" className="hover:text-white transition-colors">Services</Link>
                <ChevronRight className="w-3 h-3" />
                <span className="text-amber-300">{category.title}</span>
              </div>
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-5">
                {icon}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                {category.title}{" "}
                <span className="gradient-text">in Houston</span>
              </h1>
              <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                {category.tagline || category.description}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Category Content */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <ScrollReveal>
                {category.content && (
                  <div className="space-y-4 text-muted leading-relaxed mb-8">
                    {category.content.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                )}
              </ScrollReveal>

              {/* Sub-services */}
              {category.services && category.services.length > 0 && (
                <div className="space-y-6 mt-10">
                  <ScrollReveal>
                    <h2 className="text-2xl font-bold text-foreground mb-6">
                      Our {category.title.replace("Concrete Leveling", "").replace("& Restoration", "")} Services
                    </h2>
                  </ScrollReveal>
                  <div className="space-y-4">
                    {category.services.map((svc, i) => (
                      <ScrollReveal key={svc.slug} delay={i * 80}>
                        <Link
                          href={`/services/${category.slug}/${svc.slug}`}
                          className="block bg-card border border-border rounded-xl p-6 card-hover"
                        >
                          <h3 className="text-lg font-bold text-foreground mb-2 hover:text-accent transition-colors">
                            {svc.title}
                          </h3>
                          <p className="text-sm text-muted leading-relaxed mb-3">
                            {svc.description}
                          </p>
                          <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
                            Learn More
                            <ChevronRight className="w-4 h-4" />
                          </span>
                        </Link>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              )}

              {/* Benefits */}
              {category.benefits && (
                <ScrollReveal>
                  <div className="mt-10">
                    <h2 className="text-2xl font-bold text-foreground mb-6">Key Benefits</h2>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {category.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-start gap-3 p-3">
                          <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                          <span className="text-sm text-muted">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              )}

              {/* Process */}
              {category.process && category.process.length > 0 && (
                <ScrollReveal>
                  <div className="mt-10">
                    <h2 className="text-2xl font-bold text-foreground mb-6">Our Process</h2>
                    <div className="space-y-4">
                      {category.process.map((step, i) => (
                        <div key={i} className="flex items-start gap-4">
                          <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm shrink-0">
                            {i + 1}
                          </div>
                          <p className="text-muted leading-relaxed pt-1">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              )}
            </div>

            {/* Category Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-6">
                <ScrollReveal>
                  <div className="bg-surface border border-border rounded-2xl p-6">
                    <h3 className="font-bold text-foreground mb-4">Need Help?</h3>
                    <p className="text-sm text-muted mb-4">
                      Get a free, no-obligation quote from our team.
                    </p>
                    <a
                      href="tel:+18324941234"
                      className="flex items-center justify-center gap-2 w-full bg-accent text-white px-4 py-3 rounded-xl font-semibold hover:bg-accent-dark transition-colors mb-3"
                    >
                      <Phone className="w-4 h-4" />
                      (832) 494-1234
                    </a>
                    <a
                      href="/contact"
                      className="flex items-center justify-center gap-2 w-full bg-cta text-white px-4 py-3 rounded-xl font-semibold hover:bg-cta-hover transition-colors"
                    >
                      Free Quote
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={100}>
                  <div className="bg-surface border border-border rounded-2xl p-6">
                    <h3 className="font-bold text-foreground mb-4">Other Services</h3>
                    <div className="space-y-2">
                      {SERVICE_CATEGORIES.filter((c) => c.slug !== category.slug).map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/services/${cat.slug}`}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted hover:text-accent hover:bg-accent/5 transition-colors"
                        >
                          <ChevronRight className="w-3 h-3" />
                          {cat.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                  <div className="bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 rounded-2xl p-6">
                    <h3 className="font-bold text-foreground mb-2">10-Year Warranty</h3>
                    <p className="text-sm text-muted">
                      All our work is backed by a fully transferable 10-year warranty. If your concrete ever settles again, we fix it free.
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
