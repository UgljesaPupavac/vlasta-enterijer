import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT"],
});

const SITE_NAME = "Ambiento";
const SITE_DESCRIPTION =
  "Ambiento izvodi molerske radove, krečenje, pripremu zidova, dekorativne tehnike i ukrasne lajsne na teritoriji cele Srbije.";
const SITE_TITLE = "Ambiento | Molerski radovi, dekorativne tehnike i ukrasne lajsne";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ambiento.rs";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Ambiento",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "molerski radovi",
    "krečenje",
    "krečenje stanova",
    "krečenje kuća",
    "krečenje poslovnih prostora",
    "gletovanje",
    "brušenje zidova",
    "priprema zidova",
    "dekorativne tehnike",
    "Sahara dekorativna tehnika",
    "spatulati",
    "mermer efekat",
    "venecijanski efekat",
    "ukrasne lajsne",
    "zidne lajsne",
    "gipsane lajsne",
    "stiropor lajsne",
    "plafonske lajsne",
    "dekorativni ramovi",
    "dekorativni paneli",
    "molerski radovi Srbija",
    "dekorativne tehnike Srbija",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "sr_RS",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Ambiento",
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  telephone: "PHONE_NUMBER_TBD",
  email: "CONTACT_EMAIL_TBD",
  areaServed: { "@type": "Country", name: "Srbija" },
  address: { "@type": "PostalAddress", addressCountry: "RS" },
  serviceType: [
    "Molerski radovi",
    "Krečenje",
    "Priprema zidova",
    "Gletovanje",
    "Brušenje",
    "Dekorativne tehnike",
    "Sahara",
    "Spatulati",
    "Mermer efekat",
    "Venecijanski efekat",
    "Ukrasne lajsne",
    "Gipsane lajsne",
    "Stiropor lajsne",
    "Plafonske lajsne",
    "Dekorativni ramovi",
    "Dekorativni paneli",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr-Latn" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        {children}
        <Script
          id="ld-json-localbusiness"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
