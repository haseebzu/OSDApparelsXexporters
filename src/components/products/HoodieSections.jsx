import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";
import { SectionIntro } from "@/components/shared/SectionIntro";

const specs = [
  ["Hoodie styles", "Pullover, zip-up (full zip), oversized and boxy, cropped, acid-wash and garment-washed hoodies."],
  ["Fabrics", "Brushed-back fleece, loopback French terry, 100% cotton, cotton/polyester blends and other fabrics used for hoodies."],
  ["Fabric weight (GSM)", "From lightweight French terry up to heavyweight fleece of 460 GSM. Send your target GSM or a reference garment and we match it."],
  ["Fit and sizing", "Made to your size chart and grading: oversized, regular or cropped fits, with drop shoulders on request."],
  ["Construction", "Single or double-layer hoods, kangaroo or side-seam pockets, rib cuffs and hem, zips, drawcords and eyelets."],
  ["Decoration", "Screen printing, puff printing, DTF, DTG, heat transfer, embroidery, patches, acid wash and garment dyeing or washing."],
  ["Branding and packing", "Woven or printed neck labels, care and size labels, hang tags, polybags and your packing instructions."],
  ["Minimum order", "30 pieces per style. The colour and size split is confirmed in your quote."],
  ["Sampling time", "Confirmed in your quote once your tech pack and artwork are ready."],
  ["Bulk production", "3–4 weeks after you approve the sample."],
  ["Shipping", "Quoted FOB, CIF or DDP. Air freight takes a few days; sea freight takes several weeks depending on the destination port."],
];

const steps = [
  ["Send your brief", "Share a tech pack, reference hoodie or sketch with your fabric, GSM, colours, sizes and artwork."],
  ["Get a quote", "We confirm the price per piece at your quantity, the sample cost, and FOB, CIF or DDP shipping to your country."],
  ["Approve a sample", "We make a paid sample so you can check fit, fabric, print and labels before bulk. Changes are made at this stage."],
  ["Bulk production", "After sample approval we cut, sew, decorate and finish your order in 3–4 weeks, with QC checks during and after production."],
  ["Packing and shipping", "Hoodies are labelled, packed to your instructions and shipped by sea or air to your warehouse or port."],
];

const questions = [
  ["What is the minimum order for custom hoodies?", <>30 pieces per style. The size and colour split is agreed in the quote, and a higher quantity usually lowers the price per piece. Read more in our <Link href="/blog/understanding-moq-clothing-manufacturing">guide to clothing MOQs</Link>.</>],
  ["Can I choose the fabric and GSM?", <>Yes. We work with any fabric used for hoodies, including fleece, French terry, cotton and cotton/polyester blends, in weights up to 460 GSM. Heavy fleece suits streetwear hoodies, while French terry gives a lighter, more breathable feel. See our <Link href="/blog/fabric-gsm-guide-tshirts-hoodies-sportswear">fabric GSM guide</Link>.</>],
  ["Do you make private-label hoodies with my own labels?", "Yes. We sew in your woven or printed neck labels, care and size labels and hang tags, and pack to your instructions. The hoodies carry only your brand."],
  ["Which printing method is best for hoodies?", "Screen printing suits bold designs in bulk. Puff printing adds a raised 3D effect. DTF works well for full-colour and detailed artwork, and embroidery gives a premium look for logos. We recommend a method based on your artwork, fabric and quantity."],
  ["How long does it take to make custom hoodies?", "Bulk production takes 3–4 weeks after you approve the sample. Sampling time is confirmed in your quote. Shipping time is extra and depends on whether you choose air or sea freight."],
  ["Do you ship hoodies to the USA, UK and Europe?", <>Yes. We export to brands in the <Link href="/markets/usa">USA</Link>, the <Link href="/markets/uk">UK</Link>, <Link href="/markets/germany">Germany</Link> and across Europe, quoted FOB, CIF or DDP. Our <Link href="/blog/fob-vs-cif-vs-ddp-shipping-terms">FOB, CIF and DDP guide</Link> explains what each term includes.</>],
  ["Can I get a sample before placing a bulk order?", "Yes. Samples are paid and made to your specification. Bulk production only starts after you approve the sample."],
  ["Why manufacture hoodies in Pakistan?", "Pakistan grows its own cotton and has a large knitwear industry around Faisalabad, which gives brands quality fleece and French terry at competitive prices. With our own factory you deal directly with the manufacturer, not a middleman."],
];

export function HoodieIntro() {
  return <section className="section hoodie-intro"><div className="container"><p className="hoodie-intro__lead">OSD Apparels is a custom hoodie manufacturer with its own factory in Faisalabad, Pakistan. We make private-label hoodies from 30 pieces per style. You choose the fabric and GSM, fit and colours. We add screen printing, puff printing, DTF or embroidery, plus your labels and packaging. Then we export to brands in the USA, UK and Europe.</p></div></section>;
}

export function HoodieSpecs() {
  return <section className="section product-options" id="manufacturing-options"><div className="container"><header className="product-options__heading"><div><p className="section-eyebrow">SPECIFICATIONS</p><h2>Custom hoodie specifications</h2><p>Your style, fabric, weight and decoration, made to your approved sample.</p></div><strong>MOQ 30 / style</strong></header><Reveal className="product-options__specs"><table><tbody>{specs.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></Reveal></div></section>;
}

export function HoodieFactoryAndSteps() {
  return <>
    <section className="section section--soft"><div className="container"><SectionIntro eyebrow="Own factory" title="Hoodies made in our own factory in Faisalabad" text="Every hoodie is cut, stitched, printed, finished and quality-checked on site in Faisalabad, Pakistan's main cotton and knitwear centre." /><p className="section-text">The factory runs 278+ stitching machines with capacity for around 2,000 pieces a day across all products. That lets us handle a 30-piece first drop and also scale your bestsellers to repeat bulk orders without changing supplier. Because decoration happens under the same roof, we can match print placement, colours and wash effects to your approved sample.</p></div></section>
    <section className="section"><div className="container"><SectionIntro eyebrow="Ordering" title="How to order custom hoodies" text="Five steps from your first brief to delivery." /><ol className="hoodie-steps">{steps.map(([title, text], index) => <li key={title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol><p className="hoodie-steps__cta"><Link className="button button--gold" href="/quote">Get a hoodie quote</Link></p></div></section>
  </>;
}

export function HoodieQuestions() {
  return <section className="section section--soft"><div className="container"><SectionIntro eyebrow="Buyer questions" title="Hoodie manufacturing questions" /><div className="hoodie-questions">{questions.map(([question, answer]) => <div className="hoodie-questions__item" key={question}><h3>{question}</h3><p>{answer}</p></div>)}</div></div></section>;
}
