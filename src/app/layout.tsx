import type { Metadata } from "next";
import { Bebas_Neue, EB_Garamond, Inter } from "next/font/google";
import {
  CONTACT_EMAIL,
  INSTAGRAM_PROFILE_URL,
  SITE_URL,
  WHATSAPP_DISPLAY,
} from "@/lib/constants";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500"],
  variable: "--font-eb-garamond",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BrandOps — Leading Brand Consultancy in Kochi, Kerala",
    template: "%s",
  },
  description:
    "BrandOps is a branding, advertising, and digital marketing agency in Kochi, Kerala. We build complete brand systems, visual identities, content engines, and Meta Ads campaigns.",
  authors: [{ name: "BrandOps" }, { name: "CrudOps", url: "https://crudops.com" }],
  creator: "BrandOps",
  publisher: "CrudOps",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "BrandOps",
    title: "BrandOps — Branding & Creative Agency in Kochi, Kerala",
    description:
      "Brand systems, not just logos. Brand strategy, visual identity, content creation, and Meta Ads campaigns from Kochi, Kerala.",
    images: [
      {
        url: "/logo/brandops-transparent.png",
        width: 1100,
        height: 188,
        alt: "BrandOps — Branding and Creative Agency in Kochi, Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BrandOps — Branding & Creative Agency in Kochi, Kerala",
    description:
      "Brand systems, not just logos. Brand strategy, visual identity, content creation, and Meta Ads campaigns from Kochi, Kerala.",
    images: ["/logo/brandops-transparent.png"],
  },
  icons: {
    icon: "/logo/brandops-fav.png",
    shortcut: "/logo/brandops-fav.png",
    apple: "/logo/brandops-fav.png",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AdvertisingAgency",
      "@id": `${SITE_URL}/#organization`,
      name: "BrandOps",
      alternateName: "BrandOps by CrudOps",
      url: SITE_URL,
      logo: `${SITE_URL}/logo/brandops-transparent.png`,
      image: `${SITE_URL}/logo/brandops-transparent.png`,
      description:
        "Branding, advertising, creative services, and digital marketing agency in Kochi, Kerala building complete brand systems — Identity, Content, and Campaigns.",
      slogan: "Brand systems, not just logos.",
      email: CONTACT_EMAIL,
      telephone: WHATSAPP_DISPLAY,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kochi",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Kochi" },
        { "@type": "AdministrativeArea", name: "Ernakulam" },
        { "@type": "State", name: "Kerala" },
        { "@type": "Country", name: "India" },
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "Saudi Arabia" },
        { "@type": "Country", name: "Qatar" },
      ],
      sameAs: [INSTAGRAM_PROFILE_URL, "https://crudops.com/brandops"],
      parentOrganization: {
        "@type": "Organization",
        name: "CrudOps",
        url: "https://crudops.com",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "BrandOps",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${inter.variable} ${ebGaramond.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
