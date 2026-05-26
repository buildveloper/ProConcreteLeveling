"use client";

import Link from "next/link";
import { ChevronRight, Shield } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { COMPANY } from "@/lib/data";

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container-wide px-6 relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <ChevronRight className="w-3 h-3" />
                <span className="text-amber-300">Privacy Policy</span>
              </div>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-amber-300 border border-white/10 mb-5">
                <Shield className="w-4 h-4" />
                Legal
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Privacy Policy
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
          <div className="max-w-3xl mx-auto prose prose-lg">
            <ScrollReveal>
              <div className="space-y-6 text-muted leading-relaxed">
                <h2 className="text-2xl font-bold text-foreground">Introduction</h2>
                <p>
                  {COMPANY.name} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to
                  protecting your privacy. This Privacy Policy explains how we collect,
                  use, disclose, and safeguard your information when you visit our website
                  or use our services.
                </p>

                <h2 className="text-2xl font-bold text-foreground">Information We Collect</h2>
                <p>
                  We may collect personal information that you voluntarily provide to us
                  when you:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Fill out a contact or quote request form</li>
                  <li>Call or text our business number</li>
                  <li>Email us directly</li>
                  <li>Subscribe to our newsletter or blog</li>
                  <li>Interact with our chatbot</li>
                </ul>
                <p>
                  This information may include your name, email address, phone number,
                  property address, and details about your concrete leveling project.
                </p>

                <h2 className="text-2xl font-bold text-foreground">How We Use Your Information</h2>
                <p>We use the information we collect to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide and manage our concrete leveling services</li>
                  <li>Respond to your inquiries and quote requests</li>
                  <li>Schedule appointments and service visits</li>
                  <li>Send service-related communications</li>
                  <li>Improve our website and services</li>
                  <li>Comply with legal obligations</li>
                </ul>

                <h2 className="text-2xl font-bold text-foreground">Information Sharing</h2>
                <p>
                  We do not sell, trade, or rent your personal information to third parties.
                  We may share your information with trusted service providers who assist us
                  in operating our business, provided they agree to keep your information
                  confidential.
                </p>

                <h2 className="text-2xl font-bold text-foreground">Data Security</h2>
                <p>
                  We implement reasonable security measures to protect your personal
                  information. However, no method of transmission over the Internet or
                  electronic storage is 100% secure, and we cannot guarantee absolute
                  security.
                </p>

                <h2 className="text-2xl font-bold text-foreground">Cookies</h2>
                <p>
                  Our website may use cookies and similar tracking technologies to enhance
                  your browsing experience. You can control cookie preferences through your
                  browser settings.
                </p>

                <h2 className="text-2xl font-bold text-foreground">Your Rights</h2>
                <p>
                  You have the right to request access to, correction of, or deletion of
                  your personal information. To exercise these rights, please contact us
                  using the information below.
                </p>

                <h2 className="text-2xl font-bold text-foreground">Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us:
                </p>
                <ul className="list-none space-y-2">
                  <li><strong>Phone:</strong> (832) 494-1234</li>
                  <li><strong>Address:</strong> {COMPANY.address.full}</li>
                </ul>

                <h2 className="text-2xl font-bold text-foreground">Changes to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time. Changes will be
                  posted on this page with an updated revision date.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
