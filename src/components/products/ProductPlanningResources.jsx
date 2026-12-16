import Link from "next/link";

const guideTitles = {
  "custom-hoodie-manufacturing-guide": "Custom hoodie manufacturing guide",
  "understanding-moq-clothing-manufacturing": "Understanding clothing MOQs",
  "faisalabad-cotton-tshirts-high-demand": "Cotton T-shirt manufacturing in Faisalabad",
  "fabric-gsm-guide-tshirts-hoodies-sportswear": "Choosing the right fabric GSM",
  "workwear-uniform-manufacturing-guide": "Workwear and uniform manufacturing guide",
  "private-label-clothing-manufacturing-pakistan": "Private-label clothing manufacturing",
  "denim-manufacturing-101-pakistan": "Denim manufacturing in Pakistan",
  "aql-inspection-standards-explained": "AQL inspection standards explained",
  "fob-vs-cif-vs-ddp-shipping-terms": "FOB, CIF and DDP shipping terms",
  "questions-to-ask-clothing-supplier": "Questions to ask a clothing manufacturer",
  "source-custom-sportswear-activewear-pakistan": "Custom activewear manufacturing",
  "dye-sublimation-printing-explained": "Dye-sublimation printing explained",
  "fashion-trends-2026-what-to-source": "Fashion sourcing trends for 2026",
  "embroidery-vs-screen-printing-corporate-uniforms": "Embroidery versus screen printing",
  "coord-sets-trend-guide-2026": "Co-ord set manufacturing guide",
  "start-private-label-clothing-brand-2026": "Starting a private-label clothing brand",
  "low-moq-clothing-manufacturer-startups": "Low-MOQ manufacturing for startups",
  "source-mens-apparel-pakistan-2026-guide": "Sourcing menswear from Pakistan",
  "kidswear-manufacturing-guide-pakistan": "Kidswear manufacturing guide",
  "kids-clothing-manufacturing-guide": "Kids clothing manufacturing guide",
  "oem-vs-odm-vs-private-label-apparel": "OEM, ODM and private label compared",
  "custom-apparel-packaging-branding-guide": "Custom packaging and branding guide",
  "apparel-quality-inspection-stages": "Apparel quality inspection stages",
  "private-label-streetwear-brand-launch": "Launching a private-label streetwear brand",
  "screen-print-vs-dtg-vs-sublimation": "Screen printing, DTG and sublimation compared",
  "mistakes-sourcing-clothing-overseas": "Mistakes to avoid when sourcing clothing overseas",
  "pakistan-vs-bangladesh-vs-china-apparel-sourcing": "Pakistan, Bangladesh and China compared",
};

export function ProductPlanningResources({ guides, actions }) {
  return (
    <section className="section section--soft product-resources" aria-labelledby="planning-resources-title">
      <div className="container">
        <div className="product-resources__panel">
          <div className="product-resources__intro">
            <p className="section-eyebrow">Helpful before you enquire</p>
            <h2 id="planning-resources-title">Planning resources</h2>
            <p>Useful reading for defining your product brief, specifications and order requirements.</p>
          </div>
          <div className="product-resources__guides">
            {guides.map((slug) => (
              <Link className="product-resources__guide" href={`/blog/${slug}`} key={slug}>
                <span>{guideTitles[slug] || "Apparel manufacturing guide"}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
          <div className="product-resources__actions">
            {actions.map((item) => (
              <Link className={item.href === "/quote" ? "button button--gold" : "button button--outline"} href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
