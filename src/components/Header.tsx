"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  ChevronRight,
  Building2,
  Home,
  Wrench,
  Landmark,
  Shield,
  ClipboardCheck,
  ArrowRight,
  Drill,
  ArrowUpCircle,
  CheckCircle2,
  Award,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { COMPANY, NAVIGATION, SERVICE_CATEGORIES } from "@/lib/data";

// Icon mapping for categories
const categoryIcons: Record<string, React.ReactNode> = {
  residential: <Home className="w-5 h-5" />,
  commercial: <Building2 className="w-5 h-5" />,
  foundation: <Shield className="w-5 h-5" />,
  municipal: <Landmark className="w-5 h-5" />,
  repair: <Wrench className="w-5 h-5" />,
};

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileSubmenu(null);
    document.body.style.overflow = "";
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Find the services nav item
  const servicesNav = NAVIGATION.find((n) => n.label === "Services");
  const mainNav = NAVIGATION.filter((n) => n.label !== "Services");

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass shadow-md py-2"
            : "bg-transparent py-3 md:py-4"
        }`}
      >
        <div className="container-wide px-4 md:px-6 mx-auto">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 shrink-0"
            >
              <div className="relative w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-accent to-accent-dark rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg md:text-xl">P</span>
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-bold leading-tight text-foreground">
                  Pro Concrete Leveling
                </p>
                <p className="text-[10px] text-muted leading-tight">
                  OF HOUSTON
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href!}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    pathname === item.href
                      ? "text-accent bg-accent/5"
                      : "text-foreground/80 hover:text-accent hover:bg-accent/5"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              {/* Services dropdown */}
              <div
                className="relative group"
                onMouseEnter={() => setOpenDropdown("services")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    pathname.startsWith("/services")
                      ? "text-accent bg-accent/5"
                      : "text-foreground/80 hover:text-accent hover:bg-accent/5"
                  }`}
                >
                  Services
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      openDropdown === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Mega menu dropdown */}
                {openDropdown === "services" && (
                  <div className="absolute right-0 top-full mt-1 w-[700px] bg-card border border-border rounded-2xl shadow-xl p-6 animate-scaleIn">
                    <div className="grid grid-cols-2 gap-6">
                      {SERVICE_CATEGORIES.map((cat) => (
                        <div key={cat.id}>
                          <Link
                            href={`/services/${cat.slug}`}
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-alt transition-colors group"
                          >
                            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                              {categoryIcons[cat.id]}
                            </div>
                            <div>
                              <p className="font-semibold text-sm text-foreground">
                                {cat.title}
                              </p>
                              <p className="text-xs text-muted line-clamp-1">
                                {cat.description}
                              </p>
                            </div>
                          </Link>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-border">
                      <Link
                        href="/services"
                        className="flex items-center justify-center gap-2 text-sm font-medium text-accent hover:text-accent-dark transition-colors"
                      >
                        View All Services
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-3">
              <ThemeToggle />

              {/* Desktop CTA */}
              <a
                href="tel:+18324941234"
                className="hidden md:flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-accent-dark transition-all hover:shadow-glow"
              >
                <Phone className="w-4 h-4" />
                (832) 494-1234
              </a>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-border hover:bg-surface-alt transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5 text-foreground" />
                ) : (
                  <Menu className="w-5 h-5 text-foreground" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile menu panel */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-sm bg-card shadow-2xl transition-transform duration-300 lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <span className="font-bold text-foreground">Menu</span>
          <button
            onClick={() => setMobileOpen(false)}
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-surface-alt transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto h-[calc(100%-65px)] p-4">
          <nav className="space-y-1">
            {/* Main nav items */}
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href!}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? "bg-accent/10 text-accent"
                    : "text-foreground/80 hover:bg-surface-alt"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            {/* Services with submenu */}
            <div>
              <button
                onClick={() => setMobileSubmenu(mobileSubmenu === "services" ? null : "services")}
                className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  pathname.startsWith("/services")
                    ? "bg-accent/10 text-accent"
                    : "text-foreground/80 hover:bg-surface-alt"
                }`}
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileSubmenu === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileSubmenu === "services" && (
                <div className="ml-4 mt-1 space-y-1 border-l-2 border-border pl-3">
                  <Link
                    href="/services"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-foreground/70 hover:text-accent hover:bg-surface-alt transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                    All Services
                  </Link>
                  {SERVICE_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/services/${cat.slug}`}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-foreground/70 hover:text-accent hover:bg-surface-alt transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      {categoryIcons[cat.id]}
                      {cat.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Mobile contact */}
          <div className="mt-6 p-4 bg-surface-alt rounded-2xl">
            <p className="text-sm text-muted mb-3">Need a free estimate?</p>
            <a
              href="tel:+18324941234"
              className="flex items-center justify-center gap-2 w-full bg-accent text-white px-4 py-3 rounded-xl text-sm font-semibold hover:bg-accent-dark transition-colors mb-2"
            >
              <Phone className="w-4 h-4" />
              (832) 494-1234
            </a>
            <a
              href="/contact"
              className="flex items-center justify-center gap-2 w-full bg-cta text-white px-4 py-3 rounded-xl text-sm font-semibold hover:bg-cta-hover transition-colors"
            >
              Get Free Quote
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
