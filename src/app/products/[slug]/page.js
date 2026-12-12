import { notFound } from "next/navigation";
import { ProductCategoryPage } from "@/components/products/ProductCategoryPage";
import { getCategory } from "@/data/catalog";
import { createMetadata } from "@/lib/metadata";

const categoryMetadata = {
  "activewear-shorts": {
    title: "Sportswear & Activewear Manufacturer Pakistan | OSD Apparels",
    description:
      "Custom sportswear and activewear made in Pakistan: gym wear, shorts and sublimation-printed pieces for brands. Share your specs and get a quote.",
  },
  "premium-womenswear": {
    description:
      "Premium womenswear manufacturing in Pakistan: cotton dresses, tops, trousers and skirts for private label brands. Share your specs and get a quote.",
  },
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  const overrides = categoryMetadata[slug];
  return category ? createMetadata({ title: overrides?.title || `${category.title} Manufacturer Pakistan | OSD Apparels`, description: overrides?.description || `Custom ${category.title.toLowerCase()} manufacturing in Pakistan for bulk private-label buyers. Discuss specifications, sampling, labels and shipping.`, path: category.href, images: category.gallery?.[0] || category.image, category: `${category.title} Manufacturing`, keywords: category.keywords || [`custom ${category.title.toLowerCase()} manufacturer Pakistan`, `private label ${category.title.toLowerCase()}`, "OSD Apparels"] }) : {};
}
export default async function CategoryRoute({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category || category.slug === "kids") notFound();
  return <ProductCategoryPage category={category} />;
}
