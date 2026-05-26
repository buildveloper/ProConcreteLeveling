"use client";

import Link from "next/link";
import { ChevronRight, FileText } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { COMPANY } from "@/lib/data";

export default function TermsPage() {
  return (
    <>
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container-wide px-6 relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <ChevronRight className="w-3 h-3" />
                <span className="text-amber-300">Terms of Service</span>
              </div>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-amber-300 border border-white/10 mb-5">
                <FileText className="w-4 h-4" />
                Legal
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Terms of Service
              </h1>
              <p className="text-lg text-slate-300">
                Last updated: January 1, 2024
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <ScrollReveal>
              <div className="space-y-6 text-muted leading-relaxed">
                <h2 className="text-2xl font-bold text-foreground">Agreement to Terms</h2>
                <p>
                  By accessing or using the website and services provided by {COMPANY.name}
                  (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), you agree to be bound by
                  these Terms of Service. If you do not agree, please do not use our
                  website or services.
                </p>

                <h2 className="text-2xl font-bold text-foreground">Services</h2>
                <p>
                  {COMPANY.name} provides concrete leveling, lifting, and repair services
                  using polyurethane foam injection technology. Service details, pricing,
                  and timelines are provided in individual service agreements and quotes.
                </p>

                <h2 className="text-2xl font-bold text-foreground">Quotes and Estimates</h2>
                <p>
                  All quotes and estimates provided by {COMPANY.name} are valid for 30 days
                  from the date of issuance, unless otherwise stated. Quotes are based on
                  the information available at the time of assessment and may be subject to
                  change if additional issues are discovered during the service.
                </p>

                <h2 className="text-2xl font-bold text-foreground">Payment Terms</h2>
                <p>
                  Payment terms are specified in each service agreement. We accept payment
                  by credit card, debit card, cash, or check. Full payment is due upon
                  completion of the services unless otherwise agreed in writing.
                </p>

                <h2 className="text-2xl font-bold text-foreground">10-Year Warranty</h2>
                <p>
                  {COMPANY.name} offers a 10-year transferable warranty on concrete leveling
                  services. The warranty covers the original elevation of the slab that was
                  leveled. If the concrete settles again due to the conditions we addressed,
                  we will re-level it at no charge. The warranty does not cover:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>New settlement caused by factors unrelated to the original repair</li>
                  <li>Damage from earthquakes, floods, or other natural disasters</li>
                  <li>Damage caused by third parties or subsequent construction</li>
                  <li>Normal wear and tear or surface cosmetic issues</li>
                </ul>

                <h2 className="text-2xl font-bold text-foreground">Limitation of Liability</h2>
                <p>
                  To the fullest extent permitted by law, {COMPANY.name} shall not be liable
                  for any indirect, incidental, special, consequential, or punitive damages
                  arising from or related to the use of our services.
                </p>

                <h2 className="text-2xl font-bold text-foreground">Intellectual Property</h2>
                <p>
                  All content on this website, including text, graphics, logos, images, and
                  software, is the property of {COMPANY.name} and is protected by applicable
                  intellectual property laws.
                </p>

                <h2 className="text-2xl font-bold text-foreground">Website Use</h2>
                <p>
                  You agree not to use our website for any unlawful purpose or in violation
                  of these terms. You may not reproduce, distribute, or create derivative
                  works from our content without our express written permission.
                </p>

                <h2 className="text-2xl font-bold text-foreground">Changes to Terms</h2>
                <p>
                  We reserve the right to modify these Terms of Service at any time.
                  Changes will be effective immediately upon posting to this page. Your
                  continued use of our services after changes constitutes acceptance of
                  the modified terms.
                </p>

                <h2 className="text-2xl font-bold text-foreground">Contact</h2>
                <p>
                  For questions about these Terms of Service, please contact us:
                </p>
                <ul className="list-none space-y-1">
                  <li><strong>Phone:</strong> (832) 494-1234</li>
                  <li><strong>Address:</strong> {COMPANY.address.full}</li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
