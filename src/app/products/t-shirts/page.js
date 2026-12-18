import { ProductCategoryPage } from "@/components/products/ProductCategoryPage";
import { getCategory } from "@/data/catalog";
import { createMetadata } from "@/lib/metadata";
const category = getCategory("t-shirts");
export const metadata = createMetadata({ title: "T-Shirt Manufacturer in Pakistan, MOQ 30 | OSD Apparels", description: "Custom and private-label t-shirts from OSD Apparels' own factory in Faisalabad: jersey, heavyweight or slub, 140–300 GSM, printed or embroidered. MOQ 30.", path: "/products/t-shirts", images: category.gallery[0], category: "T-Shirt Manufacturing", keywords: ["t-shirt manufacturer in Pakistan", "custom t-shirt manufacturer", "private label t-shirts", "heavyweight t-shirt manufacturer", "custom printed t-shirts"] });
export default function TShirtsProductPage() { return <ProductCategoryPage category={category} />; }
