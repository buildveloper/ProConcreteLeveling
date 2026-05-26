"use client";

import Link from "next/link";
import {
  Shield,
  Award,
  Star,
  Heart,
  Users,
  BadgeCheck,
  ChevronRight,
  Phone,
  Building2,
  Leaf,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import CTABanner from "@/components/CTABanner";
import { COMPANY, STATS, TESTIMONIALS } from "@/lib/data";

export default function AboutPage() {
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
                <Users className="w-4 h-4" />
                About Us
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Family-Owned. Houston Proud.{" "}
                <span className="gradient-text">Concrete Experts.</span>
              </h1>
              <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                Pro Concrete Leveling of Houston was founded on doing one thing—concrete
                leveling—and doing it right. We&apos;re a family-owned business serving
                Houston and surrounding communities with premium quality and care.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal>
              <div>
                <span className="section-label">Our Story</span>
                <h2 className="section-title mt-4">
                  Built on Quality, Trust & Family Values
                </h2>
                <div className="mt-6 space-y-4 text-muted leading-relaxed">
                  <p>
                    Pro Concrete Leveling of Houston was founded by Trey, a Houston-area
                    resident with over 15 years of experience in concrete repair and
                    restoration. After years of seeing homeowners overpay for concrete
                    replacement when leveling would have sufficed, Trey decided to build
                    a company centered on honesty, quality, and value.
                  </p>
                  <p>
                    &ldquo;We only do concrete leveling—and we do it right,&rdquo; says
                    Trey. &ldquo;We&apos;re not a general contractor who happens to offer
                    leveling. This is all we do, and our rigorous training and
                    commitment to quality reflects that focus.&rdquo;
                  </p>
                  <p>
                    Today, Pro Concrete Leveling serves hundreds of satisfied customers
                    across the Houston metropolitan area. With a perfect 5.0-star
                    rating on HomeAdvisor and countless referrals, our reputation for
                    quality, professionalism, and integrity speaks for itself.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="relative">
                {/* Image placeholder */}
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/30 dark:to-amber-800/20 border border-border overflow-hidden flex items-center justify-center">
                  <div className="text-center">
                    <Building2 className="w-16 h-16 text-amber-500/50 mx-auto mb-3" />
                    <p className="text-sm text-amber-600/70 dark:text-amber-400/70 font-medium">
                      Our Team Photo
                    </p>
                  </div>
                </div>
                {/* Badge overlay */}
                <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                      <Star className="w-6 h-6 text-accent fill-accent" />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-foreground">5.0</p>
                      <p className="text-xs text-muted">Perfect Rating</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-surface">
        <div className="container-wide px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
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
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="section-label">Our Values</span>
              <h2 className="section-title">What Drives Us Every Day</h2>
              <p className="section-subtitle mx-auto">
                These core principles guide every project we take on and every
                interaction we have with our customers.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Heart className="w-6 h-6" />,
                title: "Family Values",
                desc: "We treat every customer like family because we are a family-owned business. Your satisfaction is our reputation.",
              },
              {
                icon: <BadgeCheck className="w-6 h-6" />,
                title: "Uncompromising Quality",
                desc: "We use only premium American-made polyurethane foam and proven techniques. No shortcuts. No compromises.",
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "10-Year Warranty",
                desc: "We stand behind every project with one of the strongest warranties in the industry—fully transferable.",
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "Local & Accessible",
                desc: "We live and work in Houston. When you call, you talk to a neighbor who understands local soil conditions.",
              },
              {
                icon: <Leaf className="w-6 h-6" />,
                title: "Eco-Responsible",
                desc: "Our polyurethane foam contains 40% recycled content and is inert, waterproof, and environmentally friendly.",
              },
              {
                icon: <Star className="w-6 h-6" />,
                title: "Customer First",
                desc: "Our perfect 5.0 rating isn't an accident. We go above and beyond to ensure every customer is thrilled.",
              },
            ].map((value, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="bg-card border border-border rounded-2xl p-6 card-hover">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-4">
                    {value.icon}
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{value.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Highlight */}
      <section className="py-16 bg-gradient-to-br from-accent to-accent-dark">
        <div className="container-wide px-6">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center">
              <Star className="w-10 h-10 text-white/80 mx-auto mb-4 fill-white/80" />
              <blockquote className="text-xl md:text-2xl text-white font-medium leading-relaxed mb-6">
                &ldquo;Pro Concrete Leveling is one of the most reliable concrete leveling
                companies out there. They are family owned, very efficient, and
                professional.&rdquo;
              </blockquote>
              <p className="text-amber-100 font-semibold">— Darah L.</p>
              <p className="text-amber-200/70 text-sm mt-1">HomeAdvisor Review</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Discounts & Offers */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-8">
            <ScrollReveal>
              <div className="bg-surface border border-border rounded-2xl p-8 md:p-10">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-5">
                  <Award className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Military & First Responder Discounts
                </h3>
                <p className="text-muted leading-relaxed mb-4">
                  We&apos;re proud to offer discounts to veterans, active-duty military
                  personnel, and first responders. It&apos;s our way of saying thank
                  you for your service to our community and country.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-accent font-semibold hover:text-accent-dark transition-colors"
                >
                  Ask About Our Discounts
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="bg-surface border border-border rounded-2xl p-8 md:p-10">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-5">
                  <BadgeCheck className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Certified & Insured
                </h3>
                <p className="text-muted leading-relaxed mb-4">
                  We are a fully licensed, insured, and certified concrete leveling
                  contractor. Our team undergoes rigorous training on the latest
                  polyurethane foam injection technology to ensure every project
                  is done right.
                </p>
                <ul className="space-y-2">
                  {COMPANY.certifications.map((cert, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                      <BadgeCheck className="w-4 h-4 text-accent shrink-0" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CTABanner
        title="Experience the Pro Concrete Difference"
        subtitle="Join hundreds of satisfied Houston customers. Schedule your free estimate today!"
      />
    </>
  );
}
