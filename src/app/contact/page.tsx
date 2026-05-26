"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ChevronRight,
  Shield,
  Award,
  Star,
  MessageCircle,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { COMPANY } from "@/lib/data";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In production, this would send the data to a server
  };

  return (
    <>
      {/* Page Header */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="container-wide px-6 relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-amber-300 border border-white/10 mb-5">
                <MessageCircle className="w-4 h-4" />
                Contact Us
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Get Your{" "}
                <span className="gradient-text">Free Estimate</span> Today
              </h1>
              <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                Ready to fix your sunken concrete? Contact us for a free,
                no-obligation quote. We serve the entire Houston metropolitan area.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Let&apos;s Talk About Your Project
                </h2>
                <p className="text-muted leading-relaxed mb-8">
                  Whether you need a driveway leveled, a sidewalk repaired, or a
                  commercial parking lot fixed—we&apos;re here to help. Call, text,
                  or fill out the form and we&apos;ll get back to you promptly.
                </p>
              </ScrollReveal>

              <div className="space-y-6">
                <ScrollReveal delay={100}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted mb-1">Call or Text</p>
                      <a
                        href="tel:+18324941234"
                        className="text-xl font-bold text-foreground hover:text-accent transition-colors"
                      >
                        (832) 494-1234
                      </a>
                      <p className="text-xs text-muted mt-1">
                        Available during business hours
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted mb-1">Location</p>
                      <p className="font-semibold text-foreground">
                        {COMPANY.address.street}
                      </p>
                      <p className="text-sm text-muted">
                        {COMPANY.address.city}, {COMPANY.address.state}{" "}
                        {COMPANY.address.zip}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={300}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted mb-1">Business Hours</p>
                      <p className="font-semibold text-foreground">
                        {COMPANY.hours.weekdays}
                      </p>
                      <p className="text-sm text-muted">
                        {COMPANY.hours.saturday}
                      </p>
                      <p className="text-sm text-muted">{COMPANY.hours.sunday}</p>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Trust badges */}
              <ScrollReveal delay={400}>
                <div className="mt-8 p-6 bg-surface border border-border rounded-2xl">
                  <h3 className="font-bold text-foreground mb-4">Why Choose Us</h3>
                  <div className="space-y-3">
                    {[
                      { icon: <Shield className="w-4 h-4" />, text: "10-Year Transferable Warranty" },
                      { icon: <Star className="w-4 h-4" />, text: "5.0 Star Rating on HomeAdvisor" },
                      { icon: <Award className="w-4 h-4" />, text: "Family-Owned & Operated" },
                      { icon: <CheckCircle2 className="w-4 h-4" />, text: "Military & First Responder Discounts" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm text-foreground">
                        <span className="text-accent">{item.icon}</span>
                        {item.text}
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <ScrollReveal delay={100}>
                <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8 text-green-500" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        Thank You!
                      </h3>
                      <p className="text-muted mb-6">
                        We&apos;ve received your request and will get back to you
                        shortly. For immediate assistance, please call us.
                      </p>
                      <a
                        href="tel:+18324941234"
                        className="btn-primary"
                      >
                        <Phone className="w-4 h-4" />
                        (832) 494-1234
                      </a>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        Request a Free Quote
                      </h3>
                      <p className="text-sm text-muted mb-4">
                        Fill out the form below and we&apos;ll contact you within 24 hours.
                      </p>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-sm font-medium text-foreground mb-1.5"
                          >
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            required
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-foreground mb-1.5"
                          >
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
                            placeholder="john@email.com"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-sm font-medium text-foreground mb-1.5"
                          >
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            required
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({ ...formData, phone: e.target.value })
                            }
                            className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
                            placeholder="(832) 494-1234"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="service"
                            className="block text-sm font-medium text-foreground mb-1.5"
                          >
                            Service Needed
                          </label>
                          <select
                            id="service"
                            value={formData.service}
                            onChange={(e) =>
                              setFormData({ ...formData, service: e.target.value })
                            }
                            className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-sm text-foreground focus:outline-none focus:border-accent transition-colors"
                          >
                            <option value="">Select a service...</option>
                            <option value="driveway">Driveway Leveling</option>
                            <option value="sidewalk">Sidewalk Leveling</option>
                            <option value="patio">Patio Leveling</option>
                            <option value="garage">Garage Floor Leveling</option>
                            <option value="stairs">Stair Leveling</option>
                            <option value="commercial-floor">Commercial Floor Leveling</option>
                            <option value="parking-lot">Parking Lot Leveling</option>
                            <option value="foundation">Foundation Repair</option>
                            <option value="municipal">DOT/Municipal</option>
                            <option value="repair">Concrete Repair</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-sm font-medium text-foreground mb-1.5"
                        >
                          Project Details
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({ ...formData, message: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-accent transition-colors resize-none"
                          placeholder="Tell us about your project (location, size, extent of settlement, etc.)"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 bg-accent text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-accent-dark transition-all hover:shadow-glow"
                      >
                        Send Request
                        <Send className="w-4 h-4" />
                      </button>

                      <p className="text-xs text-muted text-center">
                        By submitting, you agree to be contacted about your request.
                        We respect your privacy and will never share your information.
                      </p>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="pb-16">
        <div className="container-wide px-6">
          <ScrollReveal>
            <div className="aspect-[21/9] rounded-2xl bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 border border-border overflow-hidden flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-accent/50 mx-auto mb-3" />
                <p className="text-sm text-muted font-medium">
                  Serving Houston & Surrounding Areas
                </p>
                <p className="text-xs text-muted mt-1">
                  Based in {COMPANY.address.city}, {COMPANY.address.state}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
