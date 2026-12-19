const blogLinks = (productHref, productLabel, marketHref, marketLabel) => [
  { href: productHref, label: productLabel },
  { href: marketHref, label: marketLabel },
];

const productLinks = (guides) => ({
  guides,
  actions: [
    { href: "/custom-order", label: "Custom order options" },
    { href: "/quote", label: "Request a quote" },
  ],
});

export const relatedLinksByBlogSlug = {
  "private-label-clothing-manufacturing-pakistan": blogLinks("/products/hoodies", "Hoodie manufacturing", "/markets/usa", "USA market guidance"),
  "coord-sets-trend-guide-2026": blogLinks("/products/loungewear", "Loungewear manufacturing", "/markets/uk", "UK market guidance"),
  "kidswear-manufacturing-guide-pakistan": blogLinks("/products/kids", "Kidswear manufacturing", "/markets/canada", "Canada market guidance"),
  ddd: blogLinks("/products/loungewear", "Loungewear manufacturing", "/markets/uk", "UK market guidance"),
  "custom-apparel-packaging-branding-guide": blogLinks("/products/basic-essentials", "Basic essentials manufacturing", "/markets/usa", "USA market guidance"),
  "faisalabad-cotton-tshirts-high-demand": blogLinks("/products/t-shirts", "T-shirt manufacturing", "/markets/usa", "USA market guidance"),
  "mistakes-sourcing-clothing-overseas": blogLinks("/products/hoodies", "Hoodie manufacturing", "/markets/usa", "USA market guidance"),
  "apparel-sourcing-timeline-new-brands": blogLinks("/products/t-shirts", "T-shirt manufacturing", "/markets/uk", "UK market guidance"),
  "private-label-streetwear-brand-launch": blogLinks("/products/hoodies", "Hoodie manufacturing", "/markets/uk", "UK market guidance"),
  "dye-sublimation-printing-explained": blogLinks("/products/activewear-shorts", "Activewear manufacturing", "/markets/australia", "Australia market guidance"),
  "apparel-quality-inspection-stages": blogLinks("/products/workwear-uniforms", "Workwear manufacturing", "/markets/canada", "Canada market guidance"),
  "workwear-uniform-manufacturing-guide": blogLinks("/products/workwear-uniforms", "Workwear manufacturing", "/markets/uk", "UK market guidance"),
  "denim-manufacturing-101-pakistan": blogLinks("/products/denim", "Denim manufacturing", "/markets/europe", "Europe market guidance"),
  "choose-apparel-sourcing-agent-pakistan": blogLinks("/products/mens", "Menswear manufacturing", "/markets/usa", "USA market guidance"),
  "kids-clothing-manufacturing-guide": blogLinks("/products/kids", "Kidswear manufacturing", "/markets/uk", "UK market guidance"),
  "source-custom-sportswear-activewear-pakistan": blogLinks("/products/activewear-shorts", "Activewear manufacturing", "/markets/australia", "Australia market guidance"),
  "fabric-gsm-guide-tshirts-hoodies-sportswear": blogLinks("/products/t-shirts", "T-shirt manufacturing", "/markets/usa", "USA market guidance"),
  "low-moq-clothing-manufacturer-startups": blogLinks("/products/basic-essentials", "Basic essentials manufacturing", "/markets/uk", "UK market guidance"),
  "fob-vs-cif-vs-ddp-shipping-terms": blogLinks("/products/jackets", "Jacket manufacturing", "/markets/canada", "Canada market guidance"),
  "embroidery-vs-screen-printing-corporate-uniforms": blogLinks("/products/workwear-uniforms", "Workwear manufacturing", "/markets/usa", "USA market guidance"),
  "start-private-label-clothing-brand-2026": blogLinks("/products/hoodies", "Hoodie manufacturing", "/markets/uk", "UK market guidance"),
  "sustainable-apparel-manufacturing-guide": blogLinks("/products/basic-essentials", "Basic essentials manufacturing", "/markets/europe", "Europe market guidance"),
  "custom-hoodie-manufacturing-guide": blogLinks("/products/hoodies", "Hoodie manufacturing", "/markets/usa", "USA market guidance"),
  "faisalabad-textile-capital-of-asia": blogLinks("/products/mens", "Menswear manufacturing", "/markets/uk", "UK market guidance"),
  "aql-inspection-standards-explained": blogLinks("/products/denim", "Denim manufacturing", "/markets/europe", "Europe market guidance"),
  "how-to-write-a-tech-pack-guide": blogLinks("/products/t-shirts", "T-shirt manufacturing", "/markets/usa", "USA market guidance"),
  "screen-print-vs-dtg-vs-sublimation": blogLinks("/products/activewear-shorts", "Activewear manufacturing", "/markets/australia", "Australia market guidance"),
  "understanding-moq-clothing-manufacturing": blogLinks("/products/basic-essentials", "Basic essentials manufacturing", "/markets/uk", "UK market guidance"),
  "questions-to-ask-clothing-supplier": blogLinks("/products/polo-shirts", "Polo shirt manufacturing", "/markets/usa", "USA market guidance"),
  "gots-vs-oeko-tex-certification-clothing": blogLinks("/products/kids", "Kidswear manufacturing", "/markets/europe", "Europe market guidance"),
  "fashion-trends-2026-what-to-source": blogLinks("/products/premium-womenswear", "Womenswear manufacturing", "/markets/europe", "Europe market guidance"),
  "pakistan-vs-bangladesh-vs-china-apparel-sourcing": blogLinks("/products/denim", "Denim manufacturing", "/markets/usa", "USA market guidance"),
  "oem-vs-odm-vs-private-label-apparel": blogLinks("/products/t-shirts", "T-shirt manufacturing", "/markets/uk", "UK market guidance"),
  "source-mens-apparel-pakistan-2026-guide": blogLinks("/products/mens", "Menswear manufacturing", "/markets/uk", "UK market guidance"),
};

export const defaultBlogRelatedLinks = blogLinks("/products/t-shirts", "T-shirt manufacturing", "/markets/usa", "USA market guidance");

export const relatedLinksByProduct = {
  hoodies: productLinks(["custom-hoodie-manufacturing-guide", "understanding-moq-clothing-manufacturing", "fob-vs-cif-vs-ddp-shipping-terms", "fabric-gsm-guide-tshirts-hoodies-sportswear", "private-label-streetwear-brand-launch"]),
  "t-shirts": productLinks(["screen-print-vs-dtg-vs-sublimation", "fabric-gsm-guide-tshirts-hoodies-sportswear", "faisalabad-cotton-tshirts-high-demand", "understanding-moq-clothing-manufacturing", "fob-vs-cif-vs-ddp-shipping-terms"]),
  sweatshirts: productLinks(["custom-hoodie-manufacturing-guide", "fabric-gsm-guide-tshirts-hoodies-sportswear", "private-label-streetwear-brand-launch", "understanding-moq-clothing-manufacturing", "fob-vs-cif-vs-ddp-shipping-terms"]),
  "polo-shirts": productLinks(["workwear-uniform-manufacturing-guide", "embroidery-vs-screen-printing-corporate-uniforms", "oem-vs-odm-vs-private-label-apparel", "understanding-moq-clothing-manufacturing", "fob-vs-cif-vs-ddp-shipping-terms"]),
  denim: productLinks(["denim-manufacturing-101-pakistan", "aql-inspection-standards-explained", "pakistan-vs-bangladesh-vs-china-apparel-sourcing"]),
  jackets: productLinks(["fob-vs-cif-vs-ddp-shipping-terms", "questions-to-ask-clothing-supplier", "mistakes-sourcing-clothing-overseas"]),
  "activewear-shorts": productLinks(["source-custom-sportswear-activewear-pakistan", "dye-sublimation-printing-explained", "screen-print-vs-dtg-vs-sublimation"]),
  "premium-womenswear": productLinks(["fashion-trends-2026-what-to-source", "start-private-label-clothing-brand-2026"]),
  "workwear-uniforms": productLinks(["workwear-uniform-manufacturing-guide", "embroidery-vs-screen-printing-corporate-uniforms"]),
  loungewear: productLinks(["custom-apparel-packaging-branding-guide", "start-private-label-clothing-brand-2026"]),
  caps: productLinks(["embroidery-vs-screen-printing-corporate-uniforms", "questions-to-ask-clothing-supplier"]),
  "basic-essentials": productLinks(["low-moq-clothing-manufacturer-startups", "understanding-moq-clothing-manufacturing", "mistakes-sourcing-clothing-overseas"]),
  mens: productLinks(["source-mens-apparel-pakistan-2026-guide", "fashion-trends-2026-what-to-source", "pakistan-vs-bangladesh-vs-china-apparel-sourcing"]),
  kids: productLinks(["kids-clothing-manufacturing-guide", "apparel-quality-inspection-stages", "fabric-gsm-guide-tshirts-hoodies-sportswear", "understanding-moq-clothing-manufacturing", "fob-vs-cif-vs-ddp-shipping-terms"]),
};

export const defaultProductRelatedLinks = productLinks(["start-private-label-clothing-brand-2026", "understanding-moq-clothing-manufacturing"]);
