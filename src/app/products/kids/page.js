import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { getCategoryImage, getFamily } from "@/lib/products";
import { buildBreadcrumbSchema, createMetadata } from "@/lib/metadata";
import { buildProductCategorySchema } from "@/lib/product-schema";
import { MOQ_STANDARD_TEXT } from "@/lib/site-config";
import { relatedLinksByProduct } from "@/lib/related-links";
import { ProductDeepFactoryAndSteps, ProductDeepIntro, ProductDeepQuestions, ProductDeepSafety, ProductDeepSpecs } from "@/components/products/ProductDeepSections";
import { productDeepContent } from "@/data/product-deep-content";
import { ProductPlanningResources } from "@/components/products/ProductPlanningResources";

const familySlug = "kids";
const deep = productDeepContent.kids;

export const metadata = createMetadata({
  title: "Kids Clothes Manufacturer Pakistan, MOQ 30 | OSD Apparels",
  description:
    "Custom kidswear, babywear and school uniforms, newborn to 16 years, from OSD Apparels' own factory in Faisalabad. MOQ 30 per style. Get a free quote.",
  path: "/products/kids",
  keywords: [
    "kids clothing manufacturer Pakistan",
    "kidswear manufacturer Pakistan",
    "private label kidswear manufacturer",
  ],
  category: "Kidswear Manufacturing",
});

export default function KidsProductsPage() {
  const family = getFamily(familySlug);
  const relatedLinks = relatedLinksByProduct.kids;
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: family.label, path: "/products/kids" },
  ]);
  const itemListSchema = buildProductCategorySchema(familySlug, family);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema).replace(/</g, "\\u003c") }} />
      <PageHero
        eyebrow="Kids Catalog"
        title={deep.heroTitle}
        text={deep.heroText}
        highlights={["Uniform Programs", "Comfort Fabrics", "Consistent Grading"]}
      />
      <ProductDeepIntro content={deep} />

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Catalog"
            title="Browse kidswear categories for schoolwear, basics, and retail programs"
            text="Select a category to start a custom kidswear manufacturing enquiry with a Pakistan-based manufacturer, wholesale supplier and exporter. Share the garment, material, and design requirements for your project when you request a quote."
            align="left"
          />

          <div className="cards-grid">
            {family.categories.map((cat, i) => {
              const image = getCategoryImage(familySlug, cat.slug);

              return (
                <Reveal key={cat.slug} className="product-card">
                  <div className={`product-card__visual product-card__visual--${i % 3}`}>
                    <Image
                      src={image}
                      alt={image === "/images/kids-clothing-collection.jpg"
                        ? "Four children wearing short-sleeved shirts with trousers or shorts"
                        : `Kids ${cat.title.replace(/^Kids /, "")} from the OSD Apparels clothing collection`}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="product-card__visual-image"
                    />
                  </div>
                  <div className="product-card__body">
                    <p className="product-card__eyebrow">{MOQ_STANDARD_TEXT}</p>
                    <h3>{cat.title}</h3>
                    <p>{cat.description}</p>
                  </div>
                  <Link className="product-card__cta" href="/quote">
                    Request Quote
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <ProductDeepSpecs content={deep} />
      <ProductDeepSafety content={deep} />
      <ProductDeepFactoryAndSteps content={deep} />
      <ProductDeepQuestions content={deep} />
      <ProductPlanningResources guides={relatedLinks.guides} actions={relatedLinks.actions} />
    </>
  );
}
