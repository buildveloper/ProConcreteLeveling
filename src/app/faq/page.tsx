"use client";

import { useState } from "react";
import { ChevronDown, Search, ChevronRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import CTABanner from "@/components/CTABanner";
import { FAQ_CATEGORIES } from "@/lib/data";

export default function FAQPage() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState(FAQ_CATEGORIES[0]?.id);

  const toggle = (faqId: string) => {
    setOpenId(openId === faqId ? null : faqId);
  };

  const category = FAQ_CATEGORIES.find((c) => c.id === activeCategory);
  const faqs = category?.faqs || [];

  return (
    <>
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ_CATEGORIES.flatMap((cat) =>
              cat.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              }))
            ),
          }),
        }}
      />

      {/* Page Header */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="container-wide px-6 relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-amber-300 border border-white/10 mb-5">
                <Search className="w-4 h-4" />
                FAQ
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Frequently Asked{" "}
                <span className="gradient-text">Questions</span>
              </h1>
              <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                Everything you need to know about concrete leveling, our process,
                pricing, warranty, and service areas. Can&apos;t find what you&apos;re
                looking for? Contact us directly.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Category Navigation */}
            <div className="lg:col-span-1">
              <ScrollReveal>
                <nav className="sticky top-28 space-y-1">
                  {FAQ_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        activeCategory === cat.id
                          ? "bg-accent text-white"
                          : "text-muted hover:text-accent hover:bg-accent/5"
                      }`}
                    >
                      {cat.title}
                    </button>
                  ))}
                </nav>
              </ScrollReveal>
            </div>

            {/* FAQ Items */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  {category?.title}
                </h2>
              </ScrollReveal>

              <div className="space-y-3">
                {faqs.map((faq, i) => {
                  const faqId = `${category?.id}-${i}`;
                  return (
                    <ScrollReveal key={faqId} delay={i * 50}>
                      <div className="bg-card border border-border rounded-xl overflow-hidden">
                        <button
                          onClick={() => toggle(faqId)}
                          className="w-full flex items-center justify-between p-5 text-left hover:bg-surface-alt transition-colors"
                          aria-expanded={openId === faqId}
                        >
                          <span className="font-semibold text-foreground pr-4">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-muted shrink-0 transition-transform duration-200 ${
                              openId === faqId ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <div
                          className={`overflow-hidden transition-all duration-300 ${
                            openId === faqId ? "max-h-96" : "max-h-0"
                          }`}
                        >
                          <div className="px-5 pb-5 text-muted leading-relaxed text-sm">
                            {faq.answer}
                          </div>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Still have questions? */}
      <section className="py-16 bg-surface">
        <div className="container-wide px-6">
          <ScrollReveal>
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Still Have Questions?
              </h2>
              <p className="text-muted mb-8">
                We&apos;re here to help! Reach out to us directly and we&apos;ll get
                back to you promptly.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="tel:+18324941234"
                  className="btn-primary text-lg"
                >
                  Call (832) 494-1234
                </a>
                <a
                  href="/contact"
                  className="btn-outline"
                >
                  Send a Message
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
