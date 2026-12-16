import { ProductCategoryPage } from "@/components/products/ProductCategoryPage";
import { getCategory } from "@/data/catalog";
import { createMetadata } from "@/lib/metadata";
const category = getCategory("hoodies");
export const metadata = createMetadata({ title: "Custom Hoodie Manufacturer Pakistan, MOQ 30 | OSD Apparels", description: "Custom and private-label hoodies from OSD Apparels' own factory in Faisalabad. Fleece up to 460 GSM, print or embroidery, MOQ 30 per style. Free quote.", path: "/products/hoodies", images: category.gallery[0], category: "Hoodie Manufacturing", keywords: ["hoodie manufacturer Pakistan", "custom hoodie manufacturer", "private label hoodie manufacturer", "hoodie manufacturer for UK and USA brands"] });
export default function HoodiesProductPage() { return <ProductCategoryPage category={category} />; }
