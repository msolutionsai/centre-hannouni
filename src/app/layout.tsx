import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SuiviAppels } from "@/components/SuiviAppels";
import { clinic } from "@/lib/content";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const SITE_URL = "https://centrehannouni.com";
const SITE_TITLE =
  "Dr Hannouni Youssef · Chirurgie esthétique & maxillo-faciale · Marrakech";
const SITE_DESCRIPTION =
  "Centre du Docteur Hannouni à Guéliz, Marrakech (Maroc) : chirurgie plastique, esthétique et maxillo-faciale de la face. Vingt ans d'expérience. Un art scientifique.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s · Centre Hannouni",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Centre du Docteur Hannouni",
  authors: [{ name: "Dr Hannouni Youssef" }],
  keywords: [
    "chirurgie esthétique Marrakech",
    "chirurgie esthétique Maroc",
    "chirurgien esthétique Marrakech",
    "chirurgien esthétique Maroc",
    "chirurgie maxillo-faciale Marrakech",
    "médecine esthétique Marrakech",
    "médecine esthétique Maroc",
    "rhinoplastie Marrakech",
    "rhinoplastie Maroc",
    "lifting cervico-facial Marrakech",
    "blépharoplastie Marrakech",
    "génioplastie Marrakech",
    "lipofilling visage Marrakech",
    "acide hyaluronique Marrakech",
    "toxine botulique Marrakech",
    "toxine botulique Maroc",
    "chirurgie orthognathique Maroc",
    "Dr Hannouni",
    "Centre Hannouni",
    "Guéliz Marrakech",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: SITE_URL,
    siteName: "Centre du Docteur Hannouni",
    title: "Centre du Docteur Hannouni · Marrakech, Maroc",
    description:
      "La chirurgie esthétique, un art scientifique. Dr Hannouni Youssef, chirurgien esthétique et maxillo-facial à Marrakech, Maroc.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Centre du Docteur Hannouni · Marrakech, Maroc",
    description:
      "La chirurgie esthétique, un art scientifique. Dr Hannouni Youssef, chirurgien esthétique et maxillo-facial à Marrakech, Maroc.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  icons: { icon: "/favicon.ico" },
  formatDetection: { telephone: true, email: true, address: true },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": `${SITE_URL}/#clinic`,
  name: clinic.name,
  alternateName: clinic.shortName,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  telephone: clinic.phoneE164,
  email: clinic.email,
  image: `${SITE_URL}/og.png`,
  priceRange: "$$$",
  medicalSpecialty: ["PlasticSurgery", "OrofacialSurgery"],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${clinic.address.line1}, ${clinic.address.line2}`,
    addressLocality: "Marrakech",
    postalCode: "40000",
    addressRegion: "Marrakech-Safi",
    addressCountry: "MA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 31.6325077,
    longitude: -8.0150143,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "20:00",
      closes: "23:30",
      description: "Sur rendez-vous",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "13:00",
    },
  ],
  founder: {
    "@type": "Person",
    "@id": `${SITE_URL}/#founder`,
    name: clinic.doctor.fullName,
    jobTitle: clinic.doctor.title,
    // Registration number with the Moroccan medical board. Emitted only once it
    // is filled in: a verifiable practitioner credential is a strong E-E-A-T
    // signal on a YMYL medical site, an invented one is a liability.
    ...(clinic.doctor.ordreNumber
      ? {
          identifier: {
            "@type": "PropertyValue",
            propertyID: "Ordre National des Médecins du Maroc",
            value: clinic.doctor.ordreNumber,
          },
          hasCredential: {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "Spécialité médicale",
            name: clinic.doctor.ordreSpecialty,
            recognizedBy: {
              "@type": "Organization",
              name: "Ordre National des Médecins du Maroc",
            },
          },
        }
      : {}),
    worksFor: { "@id": `${SITE_URL}/#clinic` },
    alumniOf: [
      { "@type": "EducationalOrganization", name: "Faculté de médecine de Casablanca" },
      { "@type": "EducationalOrganization", name: "Université de Bordeaux" },
    ],
    memberOf: {
      "@type": "Organization",
      name: "Société Marocaine de Chirurgie Esthétique et Maxillo-Faciale",
    },
  },
  areaServed: [
    { "@type": "City", name: "Marrakech" },
    { "@type": "Country", name: "Maroc" },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: clinic.googleRating.value,
    bestRating: clinic.googleRating.bestRating,
    worstRating: 1,
    reviewCount: clinic.googleRating.reviewCount,
  },
  sameAs: [
    clinic.googleBusinessUrl,
    "https://www.google.com/maps/place/Dr+Hannouni+Youssef+-+Centre+de+chirurgie+esth%C3%A9tique+et+maxillo+faciale+Marrakech/@31.6325077,-8.0150143,17z/data=!3m1!4b1!4m6!3m5!1s0xdafef40f5970321:0xda3908577ef152a5!8m2!3d31.6325077!4d-8.0150143!16s%2Fg%2F11mk9qqf5x",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        {children}
        <SuiviAppels />

        {/*
          Google Ads tag. `afterInteractive` keeps it off the critical path:
          on traffic paid by the click, the tag must never be what delays the
          first paint. Loading it is best-effort — every conversion call on the
          site checks for gtag and swallows its own failure, so an ad blocker
          costs us a measurement, never a patient.

          Ad personalization is switched off, twice over: once globally before
          any config, once on the config itself. Left on, the tag also builds a
          remarketing audience from every visitor — which the privacy policy
          says does not happen, and which Google's health policy would never
          let us use anyway. Conversion measurement and the hashed email are
          unaffected.

          Declared in the privacy policy ("Cookies et traceurs"). If a tracker
          is ever added or removed here, that section has to follow.
        */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18450715782"
          strategy="afterInteractive"
        />
        <Script id="google-ads-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('set', 'allow_ad_personalization_signals', false);
            gtag('config', 'AW-18450715782', { allow_ad_personalization_signals: false });
          `}
        </Script>

        {/*
          Umami, self-hosted on Msolutions' own server. It sets no cookie and
          stores no identifier, which is why this site needs no consent banner.
          Detailed data is purged after six months on the server (CNDP
          deliberation D-939-2025).

          `data-domains` keeps preview and staging deployments out of the
          figures: only the live domains are counted.

          Feeds the centre's dashboard at statswebsite.msolutions-ai.com.
          Declared in the privacy policy ("Cookies et traceurs") alongside the
          Google Ads tag.
        */}
        <Script
          src="https://umami.meksolutionsai.shop/script.js"
          data-website-id="879ec0fb-cbb1-47cf-91c3-c39648aebc71"
          data-domains="centrehannouni.com,www.centrehannouni.com"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
