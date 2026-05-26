"use client";

import {
  Star,
  Quote,
  ChevronRight,
  ExternalLink,
  Award,
  BadgeCheck,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import CTABanner from "@/components/CTABanner";
import TestimonialCard from "@/components/TestimonialCard";
import { COMPANY, TESTIMONIALS } from "@/lib/data";

export default function ReviewsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="container-wide px-6 relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-amber-300 border border-white/10 mb-5">
                <Star className="w-4 h-4 fill-amber-300" />
                Customer Reviews
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                What Our Customers Say About{" "}
                <span className="gradient-text">Pro Concrete Leveling</span>
              </h1>
              <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                Don&apos;t take our word for it—hear from our satisfied customers.
                With a perfect 5.0-star rating, we&apos;re proud to be one of Houston&apos;s
                most trusted concrete leveling companies.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="section-padding bg-surface">
        <div className="container-wide">
          <div className="bg-card border border-border rounded-2xl p-8 md:p-10">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <ScrollReveal>
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                    <span className="text-5xl font-bold gradient-text">{COMPANY.rating}</span>
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted">
                    Based on {COMPANY.ratingCount} reviews on {COMPANY.ratingSource}
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <div className="border-l border-border pl-8 hidden md:block">
                  <div className="flex items-center gap-3 mb-2">
                    <BadgeCheck className="w-6 h-6 text-green-500" />
                    <span className="font-semibold text-foreground">Verified Reviews</span>
                  </div>
                  <p className="text-sm text-muted">
                    All reviews are from verified customers on HomeAdvisor and Angi platforms.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="text-center md:text-right">
                  <a
                    href="https://www.angi.com/listing/pro-concrete-leveling-of-houston-20997669.htm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-dark transition-colors"
                  >
                    View on Angi
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <br />
                  <a
                    href="https://www.homeadvisor.com/rated.ProConcreteLevelingofHouston.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-dark transition-colors mt-2"
                  >
                    View on HomeAdvisor
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* All Reviews */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <TestimonialCard {...review} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leave a Review CTA */}
      <section className="py-16 bg-surface">
        <div className="container-wide px-6">
          <ScrollReveal>
            <div className="max-w-2xl mx-auto text-center">
              <Award className="w-12 h-12 text-accent mx-auto mb-4" />
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Had a Great Experience?
              </h2>
              <p className="text-muted mb-6">
                We&apos;d love to hear about it! Your review helps other Houston
                homeowners find trustworthy concrete leveling services.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="https://www.angi.com/listing/pro-concrete-leveling-of-houston-20997669.htm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Write a Review on Angi
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="https://www.homeadvisor.com/rated.ProConcreteLevelingofHouston.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  Review on HomeAdvisor
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
