import Image from "next/image";
import Link from "next/link";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { RelatedProductMarkets } from "@/components/products/RelatedProductMarkets";
import { ProductManufacturingOptions } from "@/components/products/ProductManufacturingOptions";
import { ProductPlanningResources } from "@/components/products/ProductPlanningResources";
import { HoodieFactoryAndSteps, HoodieIntro, HoodieQuestions, HoodieSpecs } from "@/components/products/HoodieSections";
import { PageHero } from "@/components/shared/PageHero";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { defaultProductRelatedLinks, relatedLinksByProduct } from "@/lib/related-links";
import { ManufacturingProcess } from "@/components/shared/ManufacturingProcess";
import { Reveal } from "@/components/shared/Reveal";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { categoryOptions } from "@/data/catalog";
import { MOQ } from "@/data/site";
import { buildBreadcrumbSchema, toAbsoluteUrl } from "@/lib/metadata";

const imageName = (src) => decodeURIComponent(src.split("/").at(-1) || "Product example").replace(/\.[^.]+$/, "");
const imageAlt = (category, src) => category.imageAlts?.[decodeURIComponent(src.split("/").at(-1) || "")] || `${category.title}: ${imageName(src)}`;

const categoryKeywordCopy = {
  "activewear-shorts": "OSD Apparels manufactures custom sportswear and activewear for brands in its own factory in Faisalabad, Pakistan. We make gym wear, training shorts and sublimation-printed sportswear to your specifications, from fabric choice and fit to labels and packaging. Send a reference garment or tech pack and we arrange sampling before bulk production.",
  "premium-womenswear": "Our womenswear range includes cotton dresses, tops, trousers and skirts, made in our own factory in Faisalabad, Pakistan, to your specifications. Pakistan's cotton supply and knitwear experience make it well suited to everyday cotton dresses for private label brands.",
};

const relatedCategoryLinks = {
  "premium-womenswear": { href: "/products/loungewear", label: "Explore our loungewear manufacturing options." },
  loungewear: { href: "/products/premium-womenswear", label: "Explore our premium womenswear manufacturing options." },
};

const categoryHeroTitles = {
  "activewear-shorts": "Custom Sportswear & Activewear Manufacturing in Pakistan",
  hoodies: "Custom Hoodie Manufacturer in Pakistan",
};

const categoryHeroTexts = {
  hoodies: "Private-label hoodies made in our own factory in Faisalabad for brands in the USA, UK and Europe, from your tech pack, reference garment or sketch.",
};

export function ProductCategoryPage({ category }) {
  const gallery = category.gallery || [];
  const relatedLinks = relatedLinksByProduct[category.slug] || defaultProductRelatedLinks;
  const categoryContext = ["hoodies", "sweatshirts", "t-shirts", "polo-shirts"].includes(category.slug) ? " for brands, wholesale buyers and retailers seeking a Pakistan-based apparel supplier" : "";
  const options = categoryOptions[category.slug] || {
    styles: [category.styles],
    specs: [["Fabric & composition", "Discuss knitted or woven fabric and composition requirements for the selected garment."], ["GSM & colour", "Buyer-specified weight, colour references and approvals are reviewed for the project."], ["Fit & sizing", "Production follows the buyer’s approved size chart, grading and measurements."], ["Construction", category.details]],
    decoration: "Screen printing, puff printing, DTG, heat transfer, embroidery, garment washing and sublimation where suitable can be reviewed against the selected fabric and placement.",
    trims: `Specify ${category.details} in the technical brief for review before sampling.`,
    packaging: "Woven or printed labels, care and size information, hang tags, branded packaging and buyer packing instructions can be included."
  };
  const minimum = category.slug === "basic-essentials" ? MOQ.basics : MOQ.standard;
  const keywordCopy = categoryKeywordCopy[category.slug];
  const isHoodies = category.slug === "hoodies";
  const relatedCategoryLink = relatedCategoryLinks[category.slug];
  const heroTitle = categoryHeroTitles[category.slug] || `Custom ${category.title.replace("Products", "")} Manufacturer in Pakistan`;
  const breadcrumb = buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }, { name: category.title, path: category.href }]);
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.title} examples`,
    description: `Gallery of ${category.title.toLowerCase()} examples shown on the OSD Apparels product category page.`,
    url: toAbsoluteUrl(category.href),
    mainEntity: {
      "@type": "ItemList",
      name: `${category.title} examples`,
      numberOfItems: gallery.length,
      itemListElement: gallery.map((src, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "ImageObject",
          name: imageAlt(category, src),
          contentUrl: toAbsoluteUrl(src),
        },
      })),
    },
  };
  const rfqTitle = category.slug === "basic-essentials" ? "Request a Basic Essentials Quote" : `Request a ${category.title.replace("Products", "").replace("Wear", "Wear")} Quote`;
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c") }} />
    <div className="product-detail-page">
      <PageHero eyebrow="Custom Apparel Manufacturing" title={heroTitle} text={categoryHeroTexts[category.slug] || `OSD Apparels develops ${category.title.toLowerCase()}${categoryContext} as a Pakistan-based manufacturer and exporter, from buyer tech packs, references, drawings and photographs.`} primaryCta={{ href: "#request-quote", label: "Request a Quote" }} bookingCta={{ label: "Discuss Your Product" }} highlights={["Buyer-led specifications", "Paid sample approval", "Custom labels & packaging"]} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: category.title, href: category.href }]} />
      {isHoodies ? <HoodieIntro /> : null}
      <section className="section"><div className="container"><SectionIntro eyebrow="Product gallery" title={`${category.title} examples`} text={`Examples of ${category.title.toLowerCase()} styles and decoration methods we manufacture.`} />{keywordCopy ? <p className="section-text">{keywordCopy}</p> : null}{relatedCategoryLink ? <p className="section-text"><Link href={relatedCategoryLink.href}>{relatedCategoryLink.label}</Link></p> : null}<div className="catalog-gallery">{gallery.map((src, index) => { return <Reveal className="catalog-gallery__item" key={src} delay={Math.min(index * .02, .2)}><figure className="catalog-gallery__figure"><div className="catalog-gallery__media"><Image src={src} alt={imageAlt(category, src)} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw" className="catalog-gallery__image" priority={index === 0} fetchPriority={index === 0 ? "high" : undefined} loading={index ? "lazy" : undefined} unoptimized={src.includes("&")} /></div></figure></Reveal>; })}</div></div></section>
      {isHoodies ? <HoodieSpecs /> : <ProductManufacturingOptions category={category} options={options} minimum={minimum} />}
      {isHoodies ? <HoodieFactoryAndSteps /> : null}
      <ProductPlanningResources guides={relatedLinks.guides} actions={relatedLinks.actions} />
      <section className="section"><div className="container"><SectionIntro eyebrow="Sample to shipment" title="From inquiry to delivery" text="Review and approve your sample before bulk production begins." /><ManufacturingProcess /></div></section>
      {isHoodies ? <HoodieQuestions /> : <section className="section section--soft"><div className="container"><SectionIntro eyebrow="Buyer questions" title={`${category.title} manufacturing FAQs`} /><div className="faq-list">{[[`Which ${category.title.toLowerCase()} styles can be developed?`, options.styles.join(" ")],["What is the MOQ?", minimum],["Which fabrics are suitable?", "Fabric choice is reviewed against the required product construction, feel, decoration and intended use."],["Can I choose GSM?", "Yes. Share a preferred GSM or weight direction; it is assessed with the selected fabric and garment construction."],["Can fit and measurements be customised?", "Yes. Production follows your approved measurements, grading and fit-sample feedback."],["How are colours agreed?", "Share colour references and approvals as part of the product brief before sampling."],["Which construction details can be specified?", options.trims],["Which print methods are suitable?", options.decoration],["Can embroidery or patches be used?", "Embroidery and patch requests are reviewed against artwork, placement, fabric and construction."],["Can labels and packaging be customised?", options.packaging],["Can production follow a tech pack?", "Yes. Tech packs, drawings, reference garments and photographs help OSD review the requirements."],["How does paid sampling work?", "Custom samples are paid according to the product. Buyer approval is required before bulk production."],["What affects production timing?", "The schedule is agreed after the specification, sample approval, quantity and required finishing are confirmed."],["How are shipping arrangements agreed?", "Delivery arrangements, transit estimates and included costs are stated in the quotation."],["What is needed for a quotation?", "Share product details, estimated quantity, fabric/fit direction, branding, destination, requested date and reference files."]].map(([question, answer]) => <details className="faq-list__item" key={question}><summary><h3 style={{ margin: 0, font: "inherit" }}>{question}</h3></summary><p>{answer}</p></details>)}</div></div></section>}
      <section className="section" id="request-quote"><div className="container quote-layout"><QuoteForm sourcePage={`product-${category.slug}`} initialCategory={category.title} title={rfqTitle} intro={`Tell us about your ${category.title.toLowerCase()} design, quantity, fabric, fit and branding. Add references so OSD can review the brief and prepare a quotation.`} /></div></section>
      <RelatedProductMarkets currentSlug={category.slug} />
    </div>
  </>;
}
