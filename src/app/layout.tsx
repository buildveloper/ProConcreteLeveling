import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import MobileBottomBar from "@/components/MobileBottomBar";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Houston Concrete Leveling | Polyjacking & Raising – Pro Concrete Leveling",
    template: "%s | Pro Concrete Leveling of Houston",
  },
  description:
    "Pro Concrete Leveling of Houston offers professional poly foam concrete lifting and slab leveling for residential and commercial properties. Save thousands by raising sunken driveways, sidewalks, patios, and floors with our proven polyurethane injection system. Free estimates in Houston & surrounding areas!",
  keywords: [
    "Houston concrete leveling",
    "polyurethane concrete lifting Houston",
    "driveway leveling Houston",
    "sidewalk leveling Houston",
    "commercial slab raising Houston",
    "polyjacking Houston",
    "sunken concrete repair Houston",
    "concrete repair company Houston",
  ],
  openGraph: {
    title: "Pro Concrete Leveling of Houston | Concrete Lifting & Leveling",
    description:
      "Family-owned concrete leveling specialists serving Houston. Quick Level™ polyurethane foam injection. 10-year warranty. Free estimates.",
    url: "https://proconcretelevelingofhouston.com",
    siteName: "Pro Concrete Leveling of Houston",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HomeAndConstructionBusiness",
              name: "Pro Concrete Leveling of Houston",
              image: "https://proconcretelevelingofhouston.com/images/og-image.jpg",
              "@id": "https://proconcretelevelingofhouston.com",
              url: "https://proconcretelevelingofhouston.com",
              telephone: "(832) 494-1234",
              address: {
                "@type": "PostalAddress",
                streetAddress: "9961 Boulder Bend Ln",
                addressLocality: "Brookshire",
                addressRegion: "TX",
                postalCode: "77423",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 29.786,
                longitude: -96.054,
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "07:00",
                  closes: "18:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Saturday",
                  opens: "08:00",
                  closes: "14:00",
                },
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "5.0",
                reviewCount: "4",
                bestRating: "5",
              },
              areaServed: [
                { "@type": "City", name: "Houston" },
                { "@type": "City", name: "Katy" },
                { "@type": "City", name: "Spring" },
                { "@type": "City", name: "The Woodlands" },
              ],
              priceRange: "$$",
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1 pb-20 md:pb-0">
          {children}
        </main>
        <Footer />
        <Chatbot />
        <MobileBottomBar />
      </body>
    </html>
  );
}
