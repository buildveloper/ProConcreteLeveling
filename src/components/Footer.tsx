"use client";

import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  ChevronRight,
  Award,
  Shield,
  Star,
} from "lucide-react";
import { COMPANY, SERVICE_CATEGORIES, SERVICE_AREAS } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white border-t border-white/10">
      {/* Main footer content */}
      <div className="container-wide px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Company Info - 4 cols */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <div>
                <p className="text-base font-bold leading-tight text-white">
                  Pro Concrete Leveling
                </p>
                <p className="text-xs text-slate-400 leading-tight">
                  OF HOUSTON
                </p>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-sm">
              Houston&apos;s premier family-owned concrete leveling specialists.
              We only do concrete leveling—and we do it right. Using premium
              American-made polyurethane foam, we restore safety and beauty to
              your concrete surfaces.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 rounded-lg text-xs text-slate-300">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                Best of Katy Nominee
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 rounded-lg text-xs text-slate-300">
                <Shield className="w-3.5 h-3.5 text-amber-400" />
                Fully Insured
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 rounded-lg text-xs text-slate-300">
                <Star className="w-3.5 h-3.5 text-amber-400" />
                5.0 Rating
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3">
              <a
                href={COMPANY.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-amber-600 text-slate-400 hover:text-white transition-all"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href={COMPANY.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-amber-600 text-slate-400 hover:text-white transition-all"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href={COMPANY.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-amber-600 text-slate-400 hover:text-white transition-all"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services - 3 cols */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/services/${cat.slug}`}
                    className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-amber-400 transition-colors group"
                  >
                    <ChevronRight className="w-3 h-3 text-amber-500 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas - 2 cols */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
              Service Areas
            </h3>
            <ul className="space-y-3">
              {SERVICE_AREAS.slice(0, 10).map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/service-areas#${area.slug}`}
                    className="text-sm text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
              {SERVICE_AREAS.length > 10 && (
                <li>
                  <Link
                    href="/service-areas"
                    className="text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    +{SERVICE_AREAS.length - 10} more areas
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Contact - 3 cols */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <a
                    href="tel:+18324941234"
                    className="text-sm text-slate-300 hover:text-amber-400 transition-colors font-medium"
                  >
                    (832) 494-1234
                  </a>
                  <p className="text-xs text-slate-500">Call or Text</p>
                </div>
              </li>
              {COMPANY.email && (
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="text-sm text-slate-300 hover:text-amber-400 transition-colors"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </li>
              )}
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-slate-300">{COMPANY.address.street}</p>
                  <p className="text-sm text-slate-400">
                    {COMPANY.address.city}, {COMPANY.address.state} {COMPANY.address.zip}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-slate-300">{COMPANY.hours.weekdays}</p>
                  <p className="text-sm text-slate-400">{COMPANY.hours.saturday}</p>
                </div>
              </li>
            </ul>

            {/* Footer CTA */}
            <a
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-all"
            >
              Get Free Estimate
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-wide px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center md:text-left">
            &copy; {currentYear} {COMPANY.name}. All rights reserved. | 
            Serving Houston, Katy, and surrounding areas.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy-policy"
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/faq"
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
