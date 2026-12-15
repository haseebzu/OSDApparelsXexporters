import { contact, socials } from "@/data/site";

const siteUrl = "https://www.osdapparels.com";

export const organizationId = `${siteUrl}/#organization`;
export const websiteId = `${siteUrl}/#website`;

// Schema.org expects E.164 phone numbers (no spaces).
const toE164 = (phone = "") => phone.replace(/[^\d+]/g, "");

export const brand = {
  name: "OSD Apparels",
  legalName: "OSD Apparels",
  siteUrl,
  locale: "en_GB",
  defaultTitle: "Custom Clothing Manufacturer Pakistan | OSD Apparels",
  defaultDescription:
    "OSD Apparels is a custom clothing manufacturer in Faisalabad, Pakistan, offering private label apparel, knitted and woven garments, and worldwide export.",
  defaultImage: "/images/osd-logo.png",
  contact: {
    email: contact.email,
    phone: contact.phone,
    streetAddress: "97 C, Model City 1, Canal Road",
    addressLocality: "Faisalabad",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  socialLinks: [socials.linkedin, socials.instagram],
  keywords: [
    "OSD Apparels",
    "custom clothing manufacturer",
    "private label clothing manufacturer",
    "garment exporter Pakistan",
    "knitted garments manufacturer",
    "woven garments manufacturer",
    "OEM garment manufacturer",
    "low MOQ clothing manufacturer",
    "kidswear manufacturer",
    "menswear manufacturer",
    "fashion exporter worldwide",
  ],
};

export function toAbsoluteUrl(path = "/") {
  if (!path) return `${siteUrl}/`;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

function normalizeImages(images) {
  const list = Array.isArray(images) ? images : images ? [images] : [brand.defaultImage];
  return list
    .filter(Boolean)
    .map((image) =>
      typeof image === "string"
        ? {
            url: toAbsoluteUrl(image),
            width: 1200,
            height: 630,
            alt: brand.name,
          }
        : {
            ...image,
            url: toAbsoluteUrl(image.url),
          },
    );
}

export function createMetadata({
  title,
  description = brand.defaultDescription,
  path = "/",
  images,
  type = "website",
  noIndex = false,
  publishedTime,
  modifiedTime,
  category,
}) {
  // Production is always indexable. Only Vercel preview deployments may opt out.
  const previewNoIndex =
    process.env.NEXT_PUBLIC_ENV !== "production" && process.env.VERCEL_ENV === "preview";
  const shouldNoIndex = noIndex || previewNoIndex;
  const url = toAbsoluteUrl(path);
  const socialImages = normalizeImages(images);

  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: path,
    },
    category,
    robots: {
      index: !shouldNoIndex,
      follow: !shouldNoIndex,
      googleBot: {
        index: !shouldNoIndex,
        follow: !shouldNoIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: brand.name,
      locale: brand.locale,
      type,
      images: socialImages,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: socialImages.map((image) => image.url),
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: brand.legalName,
    url: `${brand.siteUrl}/`,
    logo: toAbsoluteUrl(brand.defaultImage),
    sameAs: brand.socialLinks,
    email: brand.contact.email,
    telephone: toE164(brand.contact.phone),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: brand.contact.email,
        telephone: toE164(brand.contact.phone),
        areaServed: "Worldwide",
        availableLanguage: ["en"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: brand.contact.streetAddress,
      addressLocality: brand.contact.addressLocality,
      addressRegion: brand.contact.addressRegion,
      addressCountry: brand.contact.addressCountry,
    },
  };
}

export function buildWebsiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: brand.name,
    url: `${brand.siteUrl}/`,
    inLanguage: "en-GB",
    publisher: { "@id": organizationId },
  };

  const searchTarget = process.env.NEXT_PUBLIC_SITE_SEARCH_URL;

  if (searchTarget) {
    schema.potentialAction = {
      "@type": "SearchAction",
      target: `${searchTarget}{search_term_string}`,
      "query-input": "required name=search_term_string",
    };
  }

  return schema;
}

export function buildBreadcrumbSchema(items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildItemListSchema({ name, description, path, items = [] }) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    description,
    url: toAbsoluteUrl(path),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: toAbsoluteUrl(item.path),
      name: item.name,
      description: item.description,
    })),
  };
}
