import { notFound } from "next/navigation";
import { MarketPage } from "@/components/markets/MarketPage";
import { getMarket, markets } from "@/data/catalog";
import { marketContent } from "@/data/market-content";
import { createMetadata } from "@/lib/metadata";
// Pre-render every market page at build time so it is served from the CDN cache.
export function generateStaticParams() { return markets.map((market) => ({ slug: market.slug })); }
export async function generateMetadata({ params }) { const { slug } = await params; const market = getMarket(slug); const content = marketContent[slug]; return market && content ? createMetadata({ title: content.title, description: content.description, path: `/markets/${market.slug}` }) : {}; }
export default async function MarketRoute({ params }) { const { slug } = await params; const market = getMarket(slug); if (!market) notFound(); return <MarketPage market={market} />; }
