import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "@/app/globals.css";
import { GoogleTranslate } from "@/components/layout/GoogleTranslate";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { TopBar } from "@/components/layout/TopBar";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { brand, buildOrganizationSchema, buildWebsiteSchema } from "@/lib/metadata";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: brand.defaultTitle,
  description: brand.defaultDescription,
  applicationName: brand.name,
  referrer: "origin-when-cross-origin",
  authors: [{ name: brand.name }],
  creator: brand.name,
  publisher: brand.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/images/osd-logo.png", type: "image/png" }],
    shortcut: ["/images/osd-logo.png"],
    apple: [{ url: "/images/osd-logo.png", type: "image/png" }],
  },
  openGraph: {
    title: brand.defaultTitle,
    description: brand.defaultDescription,
    url: brand.siteUrl,
    siteName: brand.name,
    type: "website",
    locale: brand.locale,
    images: [
      {
        url: `${brand.siteUrl}${brand.defaultImage}`,
        width: 1200,
        height: 630,
        alt: brand.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: brand.defaultTitle,
    description: brand.defaultDescription,
    images: [`${brand.siteUrl}${brand.defaultImage}`],
  },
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
  ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
    ? {
        verification: {
          other: {
            "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION,
          },
        },
      }
    : {}),
};

export default function RootLayout({ children }) {
  const websiteSchema = buildWebsiteSchema();
  const organizationSchema = buildOrganizationSchema();

  return (
    <html lang="en-GB" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
        {process.env.NEXT_PUBLIC_GTM_ID && process.env.VERCEL_ENV === "production" ? (
          <Script id="gtm" strategy="lazyOnload">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(process.env.NEXT_PUBLIC_GTM_ID)});`}
          </Script>
        ) : null}
        <GoogleTranslate />
        <TopBar />
        <SiteHeader />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
