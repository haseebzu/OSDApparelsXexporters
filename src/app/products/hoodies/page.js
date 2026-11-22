import { ProductCategoryPage } from "@/components/products/ProductCategoryPage";
import { getCategory } from "@/data/catalog";
import { createMetadata } from "@/lib/metadata";
const category = getCategory("hoodies");
export const metadata = createMetadata({ title: "Custom Hoodie Manufacturer Pakistan | OSD Apparels", description: "Custom hoodie manufacturer in Pakistan. Choose fabric, fit, decoration, labels and packaging for your brand and request a quote.", path: "/products/hoodies", images: category.gallery[0], category: "Hoodie Manufacturing", keywords: ["custom hoodie manufacturer Pakistan", "private label hoodies", "custom printed hoodies"] });
export default function HoodiesProductPage() { return <ProductCategoryPage category={category} />; }
