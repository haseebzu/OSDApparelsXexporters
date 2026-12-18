import Link from "next/link";
import { ProductDeepIntro, ProductDeepQuestions } from "@/components/products/ProductDeepSections";
import { Reveal } from "@/components/shared/Reveal";
import { SectionIntro } from "@/components/shared/SectionIntro";

// Expanded market layout, filled from market-deep-content.jsx.
export function MarketDeepSections({ content }) {
  return <>
    <ProductDeepIntro content={content} />
    <section className="section"><div className="container"><SectionIntro eyebrow="Popular products" title={content.picksTitle} /><div className="cards-grid">{content.picks.map(([title, href, text]) => <Reveal className="detail-card" key={href}><h3><Link href={href}>{title}</Link></h3><p>{text}</p></Reveal>)}</div></div></section>
    <section className="section section--soft"><div className="container"><SectionIntro eyebrow="Duty, labels and customs" title={content.importTitle} text={content.importText} /><div className="cards-grid">{content.importBlocks.map(([title, body]) => <Reveal className="detail-card" key={title}><h3>{title}</h3><p>{body}</p></Reveal>)}</div></div></section>
    <section className="section"><div className="container"><SectionIntro eyebrow="Delivery" title={content.shippingTitle} text={content.shippingNote} /><Reveal className="product-options__specs"><table><tbody>{content.shipping.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></Reveal></div></section>
    <ProductDeepQuestions content={content} />
  </>;
}
