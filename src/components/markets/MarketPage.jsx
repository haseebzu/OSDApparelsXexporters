import Link from "next/link";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { CategoryCardGrid } from "@/components/products/CategoryCardGrid";
import { MarketShippingSection } from "@/components/markets/MarketShippingSection";
import { MarketWhySection } from "@/components/markets/MarketWhySection";
import { MarketComplianceSection } from "@/components/markets/MarketComplianceSection";
import { PageHero } from "@/components/shared/PageHero";
import { ManufacturingProcess } from "@/components/shared/ManufacturingProcess";
import { Reveal } from "@/components/shared/Reveal";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { marketContent } from "@/data/market-content";
import { getMarket } from "@/data/catalog";
import { buildBreadcrumbSchema, toAbsoluteUrl, websiteId } from "@/lib/metadata";

const marketTerms = {
  usa: { short: "US", focus: "buyer measurement charts, retail or warehouse packing requirements and complete delivery-address details", benefits: [["Develop your own fit", "Build the garment around your approved measurements, silhouette and size breakdown."], ["Coordinate your collection", "Bring fabric, print, embroidery, labels and packaging together in one manufacturing brief."], ["Review before bulk", "Use a paid sample to review the garment and request adjustments before production approval."], ["Plan delivery around your destination", "Include the delivery city, postcode and requested arrival date so manufacturing and shipping can be assessed together."]] },
  uk: { short: "UK", focus: "private-label collections, uniform programmes, buyer fits and packing specifications", benefits: [["Custom collections and uniform programs", "Develop garments around the needs of your brand, retail collection or staff-uniform order."], ["Buyer-led sizing", "Provide your measurement chart and fit references so samples reflect your intended customer."], ["Private-label presentation", "Coordinate garment labels, hang tags and packaging with your brand requirements."], ["Clear order planning", "Agree the sample, bulk-production and delivery requirements before the order proceeds."]] },
  europe: { short: "European", focus: "multiple destination countries, buyer-provided language and label requirements, and delivery details by country", benefits: [["Build one collection for multiple markets", "Coordinate garment specifications while identifying destination-specific label and packing requirements."], ["Buyer-approved measurements", "Use your own size chart and grading instead of relying on a generic regional conversion."], ["Private-label development", "Combine fabric, fit, decoration, labels and packaging in a clear production brief."], ["Separate destination requirements", "Confirm the actual delivery country and importer details when discussing shipping."]] },
  canada: { short: "Canadian", focus: "seasonal collection planning, layering requirements where relevant, and delivery-location details", benefits: [["Develop seasonal ranges", "Discuss fabric weight, layering and garment construction needed for your collection."], ["Prepare label artwork early", "Include required English/French fibre information and buyer identification in the approval process."], ["Review samples before production", "Assess fit, feel, decoration and construction before authorizing bulk manufacturing."], ["Plan for the actual delivery address", "Share province, city and postal code so the quotation can reflect the destination."]] },
  australia: { short: "Australian", focus: "Southern Hemisphere launch planning, activewear or shorts requirements where relevant, and requested delivery dates", benefits: [["Plan for your collection calendar", "Include your intended launch season and required arrival date when submitting your brief."], ["Coordinate activewear and casual ranges", "Discuss shorts, tops, hoodies and other approved categories through the same product-development process."], ["Approve fit and finishing", "Review the sample’s measurements, construction and decoration before bulk production."], ["Destination-specific delivery planning", "Provide the full delivery location so available shipping arrangements can be assessed."]] },
  france: { short: "French", focus: "collection specifications, buyer-provided French-language label or packaging requirements, and delivery details", benefits: [["Develop your collection from references", "Provide a tech pack, sample or drawings defining silhouette, materials and finishing."], ["Coordinate French-language label artwork", "Include label text required for the French market in the pre-production review."], ["Build consistent brand presentation", "Agree labels, trims, hang tags and packaging alongside the garment."], ["Plan delivery to your buyer location", "Confirm the delivery address and whether shipment goes to a brand, retailer or nominated forwarder."]] },
  germany: { short: "German", focus: "EU fibre labelling, REACH test requirements, supplier due-diligence questionnaires and delivery to your German warehouse", heroTitle: "Custom and private-label clothing manufacturer for German brands", cta: { href: "/quote?market=Germany", label: "Get a quote for Germany" } },
  italy: { short: "Italian", focus: "garment construction, trims, finishing, collection consistency and buyer-provided Italian-language requirements", benefits: [["Specify construction and finishing", "Define seams, trims, lining, closures and pressing requirements in your product brief."], ["Develop coordinated garments", "Align fabric, colour and finishing details across the approved collection."], ["Prepare Italian-language label artwork", "Review relevant fibre-composition information and buyer-approved brand labels before production."], ["Approve the sample before bulk", "Use the sample stage to assess fit, construction and presentation."]] },
};

export function MarketPage({ market }) {
  const terms = marketTerms[market.slug];
  const content = marketContent[market.slug];
  const breadcrumb = buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Markets", path: "/markets" }, { name: market.name, path: `/markets/${market.slug}` }]);
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: content.title,
    description: content.description,
    url: toAbsoluteUrl(`/markets/${market.slug}`),
    inLanguage: "en-GB",
    isPartOf: { "@id": websiteId },
  };
  const country = market.slug === "europe" ? "" : market.country;
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema).replace(/</g, "\\u003c") }} />
    <PageHero eyebrow="International Apparel Manufacturing" title={terms.heroTitle || `Custom apparel for buyers in ${market.name}`} text={`OSD Apparels manufactures in Pakistan for brands, retailers, uniform buyers and businesses ordering in bulk. For ${market.name} buyers, we can plan around ${terms.focus}.`} primaryCta={terms.cta || { href: "#request-quote", label: `Quote for ${market.name}` }} bookingCta={{ label: "Book a Manufacturing Call" }} highlights={["Custom knitted & woven apparel", "Paid sample approval", "Buyer-led shipping planning"]} />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Markets", href: "/markets" }, { label: market.name, href: `/markets/${market.slug}` }]} />
    <MarketWhySection marketSlug={market.slug} />
    <MarketComplianceSection marketSlug={market.slug} />
    <section className="section section--soft"><div className="container"><SectionIntro eyebrow="Product ranges" title={`Custom Products for ${terms.short} Brands`} text="The full OSD category range uses canonical product pages and the same supplied category images as the main catalogue." /><CategoryCardGrid loading="lazy" /></div></section>
    <MarketShippingSection marketSlug={market.slug} />
    <section className="section"><div className="container"><SectionIntro eyebrow="Sample to shipment" title="From inquiry to delivery" text="Review and approve your sample before bulk production begins." /><ManufacturingProcess /></div></section>
    <section className="section"><div className="container"><SectionIntro eyebrow="Buyer questions" title={`${market.name} manufacturing FAQs`} text={content.note} /><div className="faq-list">{content.faqs.map(([question, answer]) => <details className="faq-list__item" key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
    <section className="section section--soft market-sources"><div className="container"><SectionIntro eyebrow="Official sources" title={`${market.name} requirements to verify`} text={`Customs and labelling information last reviewed: ${content.reviewedOn}. Check the current official guidance before importing.`} /><div className="market-sources__list">{content.sources.map(([label, href]) => <a href={href} target="_blank" rel="noreferrer" key={href}>{label}<span aria-hidden="true">↗</span></a>)}</div></div></section>
    <section className="section section--soft" id="request-quote"><div className="container quote-layout"><QuoteForm sourcePage={`market-${market.slug}`} initialCountry={country} title={`Request a Clothing Manufacturing Quote for ${market.name}`} intro={`Share your product requirements, quantities and ${market.name} delivery location. OSD will review manufacturing, customisation and shipping requirements for your quotation.`} /></div></section>
    <section className="section"><div className="container"><SectionIntro eyebrow="Related destinations" title="Explore nearby market guidance" text="Requirements differ by destination. Use the relevant destination page before confirming label or shipping details." /><div className="cards-grid">{content.related.map((slug) => { const related = getMarket(slug); return <Reveal className="detail-card" key={slug}><div className="custom-order-card__body"><h3>{related.name}</h3><p>Custom apparel manufacturing guidance for {related.name} buyers.</p><Link className="button button--outline" href={`/markets/${slug}`}>Explore {related.name}</Link></div></Reveal>; })}</div><p><Link href="/products">Explore OSD product categories</Link></p></div></section>
  </>;
}
