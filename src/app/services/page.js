import { ServicesPageContent } from "@/components/services/ServicesPageContent";
import { buildBreadcrumbSchema, createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Clothing Manufacturing Services Pakistan | OSD Apparels",
  description:
    "Sampling, cutting, stitching, printing, embroidery, QC and export shipping, all in OSD Apparels' own factory in Faisalabad. MOQ 30 per style. Free quote.",
  path: "/services",
  keywords: [
    "custom clothing manufacturer low MOQ",
    "private label manufacturing services",
    "apparel production services Pakistan",
  ],
  category: "Apparel Services",
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]);

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <ServicesPageContent />
    </>
  );
}
