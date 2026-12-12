import { MOQ as MINIMUM_ORDER, MOQ_STANDARD_TEXT, MOQ_SET_TEXT } from "@/lib/site-config";

export const contact = {
  email: "osdapparels@gmail.com",
  phone: "+92 3234578442",
  whatsapp: "+92 3234578442",
  address: "97 C, Model City 1, Canal Road, Faisalabad, Punjab, Pakistan",
  hours: "Monâ€“Sat 9:00â€“19:00",
};

export const MOQ = {
  standard: MOQ_STANDARD_TEXT,
  set: MOQ_SET_TEXT,
  basics: `${MOQ_STANDARD_TEXT} Colour and size allocation is confirmed in the quotation.`,
};

export const socials = {
  linkedin: "https://www.linkedin.com/company/osd-apparels/",
  instagram: "https://www.instagram.com/osdapparels/",
  tradewheel: "https://www.tradewheel.com/co/osd-apparels-1795357/",
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/custom-order", label: "Custom Order" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const heroSlides = [
  {
    eyebrow: "Modern Fashion Manufacturer",
    title: "Custom fashion apparel manufacturing for brands that want global-ready quality.",
    text: "We develop and produce knitted and woven garments for private labels, retailers, and buying teams that need sharper execution, better communication, and export-ready consistency.",
    primaryCta: { href: "/quote", label: "Request Free Quote" },
    secondaryCta: { href: "/products", label: "Explore Products" },
    image: "/images/Who we are.png",
  },
  {
    eyebrow: "Worldwide Exporter",
    title: "From Faisalabad to international markets with disciplined production and dependable finishing.",
    text: "Sampling, cutting, stitching, printing, embroidery, packaging, and dispatch are aligned under one professional manufacturing system built for worldwide export.",
    primaryCta: { href: "/custom-order", label: "Build Custom Collection" },
    secondaryCta: { href: "/services", label: "Explore Services" },
    image: "/images/Who we are.png",
  },
  {
    eyebrow: "Private Label and OEM",
    title: "Custom apparel manufacturing for fashion brands, retailers and growing labels.",
    text: "Launch shirts, hoodies, uniforms, co-ord sets, kidswear, and decorated garments with low-risk MOQs and export-focused production planning.",
    primaryCta: { href: "/contact", label: "Start Your Project" },
    secondaryCta: { href: "/services", label: "View Services" },
    image: "/images/hero-kidswear.png",
  },
];

export const stats = [
  { label: "Manufacturing base", value: "Faisalabad" },
  { label: "Minimum Order", value: `${MINIMUM_ORDER} pcs per style/design` },
  { label: "Garment types", value: "Knitted & woven" },
  { label: "Sampling", value: "Paid approval" },
  { label: "Allocation", value: "Quote-confirmed" },
  { label: "Shipping", value: "Quote-confirmed" },
];

export const services = [
  {
    title: "Private Label Manufacturing",
    text: "Custom silhouettes, trims, labels, packaging, and garment finishing developed around your brand direction and market position.",
    icon: "Shirt",
  },
  {
    title: "Custom Printing",
    text: "Screen print, DTG, embroidery, sublimation, puff print, and heat transfer for retail-ready fashion collections.",
    icon: "Palette",
  },
  {
    title: "Sampling & Development",
    text: "Rapid sample development with approval loops that reduce production risk before bulk execution.",
    icon: "Ruler",
  },
  {
    title: "Quality Assurance",
    text: "Inline inspections, final audits, and documentation-led approvals before shipment leaves the factory floor.",
    icon: "BadgeCheck",
  },
  {
    title: "Fabric Selection",
    text: "Discuss fabric requirements, including cotton, fleece, pique, linen blends, denim, jersey, and performance fabrics, for your garment specifications.",
    icon: "Layers3",
  },
  {
    title: "Global Dispatch Support",
    text: "Packaging, labeling, and shipping arrangements confirmed in the quotation for international orders.",
    icon: "Globe2",
  },
];

export const certifications = [
  {
    name: "GOTS requirements",
    description: "Share certification, material and documentation requirements for review with your product brief.",
  },
  {
    name: "SEDEX requirements",
    description: "Agree the information, label artwork and documents required for the specific order.",
  },
  {
    name: "SMETA requirements",
    description: "Review the paid sample before approving bulk production.",
  },
  {
    name: "ISO 9001 requirements",
    description: "Confirm measurements, construction, branding and packaging in the approved specification.",
  },
  {
    name: "OEKO-TEX requirements",
    description: "Confirm market-specific labelling and import requirements with the responsible buyer or adviser.",
  },
  {
    name: "BSCI requirements",
    description: "Shipping terms and costs are confirmed in the quotation, including EXW, FOB, CIF or DDP where supported.",
  },
];

export const processSteps = [
  {
    number: "1.",
    title: "Inquiry",
    description: "Submit tech packs, reference images, and quantity requirements.",
    icon: "FileText",
  },
  {
    number: "2.",
    title: "Sampling",
    description: "Master sample production and approval loop before bulk commitment.",
    icon: "SwatchBook",
  },
  {
    number: "3.",
    title: "Production",
    description: "Mass manufacturing with live milestone updates and QC reporting.",
    icon: "Factory",
  },
  {
    number: "4.",
    title: "Final QC",
    description: "Final checks before packing and dispatch against the approved product brief.",
    icon: "ShieldCheck",
  },
  {
    number: "5.",
    title: "Delivery",
    description: "Doorstep logistics and supply chain support for global buyers.",
    icon: "PlaneTakeoff",
  },
];

export const testimonials = [
  {
    name: "James Whitfield",
    role: "Founder, Urban Thread Co.",
    country: "United Kingdom",
    quote:
      "The communication is sharp, the quality is dependable, and their MOQ model gave our brand room to grow without overcommitting inventory.",
  },
  {
    name: "Sarah Deschamps",
    role: "Creative Director, Maison Deschamps",
    country: "Canada",
    quote:
      "Our co-ord program arrived exactly to spec and the finishing felt premium. OSD made the brand presentation look elevated from day one.",
  },
  {
    name: "Ahmed Al-Rashidi",
    role: "CEO, AlRashidi Kids",
    country: "Saudi Arabia",
    quote:
      "They handled school uniform production under pressure and still delivered with discipline. Their QC culture is the main reason we kept ordering.",
  },
];

export const blogPosts = [
  {
    slug: "private-label-clothing-manufacturing-pakistan",
    category: "Private Label",
    title: "Why Pakistan Is Still One of the Smartest Places for Private Label Clothing Manufacturing",
    excerpt:
      "A practical look at MOQ flexibility, fabric access, speed, and export readiness for fashion brands planning production in Pakistan.",
    date: "June 10, 2026",
    content: [
      "When planning private label clothing production in Pakistan, compare your garment specifications, materials, order quantities and production requirements.",
      "For growing brands, the most important advantage is flexibility. Manufacturers that accept lower MOQs allow founders to test styles, refine their audience, and preserve cash flow while still launching professionally.",
      "The second advantage is vertical textile familiarity. Cotton, fleece, jersey, denim, pique, and performance materials are already part of the wider production ecosystem, which reduces friction when collections start expanding.",
      "The best manufacturing partnerships still come down to communication discipline, transparent sampling, and quality control. Brands should look for manufacturers that can explain the process clearly, not just offer low prices.",
    ],
  },
  {
    slug: "coord-sets-trend-guide-2026",
    category: "Menswear",
    title: "Co-Ord Sets in 2026: Planning a Collection for Your Brand",
    excerpt:
      "Fabric direction, fit choices, and production details behind one of the strongest commercial categories in contemporary menswear.",
    date: "June 14, 2026",
    content: [
      "Co-ord sets remain commercially powerful because they make styling easy for the customer while increasing average order value for the brand.",
      "In production, the category rewards clarity. Buyers should define silhouette balance early, especially for relaxed fits, resort sets, and transitional layering pieces.",
      "The strongest material choices usually include cotton-linen blends, viscose blends, and lightweight structured cottons depending on the brand segment.",
      "When built well, co-ords create repeatable seasonal stories. That makes them ideal for brands that want visual consistency across launch campaigns.",
    ],
  },
  {
    slug: "kidswear-manufacturing-guide-pakistan",
    category: "Kidswear",
    title: "A Modern Brandâ€™s Guide to Kidswear Manufacturing in Pakistan",
    excerpt:
      "What buyers should consider across sizing, safety, uniforms, swimwear, and scalable production for childrenâ€™s apparel.",
    date: "June 18, 2026",
    content: [
      "Kidswear manufacturing requires more than aesthetic range. Safety, durability, comfort, and wash performance matter far more because the garments face harder real-world use.",
      "Pakistan is especially competitive for school uniforms, casual basics, fleece, and coordinated sets thanks to factory familiarity with volume-based kids production.",
      "Brands should pay attention to age-range grading, component safety, trim attachment, and the softness of printed or decorated areas.",
      "A reliable manufacturing partner helps translate those needs into commercial decisions without pushing the buyer into unnecessary complexity.",
    ],
  },
];

const mensCategories = [
  {
    slug: "formal-shirts",
    title: "Formal Shirts",
    description: "Oxford, poplin, linen, and checked shirting programs for retail and corporate collections.",
    fabrics: ["100% Cotton", "Cotton Linen", "Poly Blend"],
  },
  {
    slug: "tshirts",
    title: "T-Shirts",
    description: "Crew neck, oversized, longline, and graphic-ready tees with multiple GSM options.",
    fabrics: ["180-220 GSM Cotton", "Pima Cotton", "CVC Blend"],
  },
  {
    slug: "polo-shirts",
    title: "Polo Shirts",
    description: "Pique and interlock polos built for fashion, hospitality, and smart-casual programs.",
    fabrics: ["Pique Cotton", "CVC", "Poly Cotton"],
  },
  {
    slug: "hoodies",
    title: "Hoodies & Sweatshirts",
    description: "Heavyweight fleece, French terry, and oversized streetwear silhouettes.",
    fabrics: ["320-400 GSM Fleece", "French Terry", "Brushed Cotton"],
  },
  {
    slug: "jackets",
    title: "Jackets",
    description: "Bomber, quilted, windbreaker, Harrington, and track jacket development.",
    fabrics: ["Nylon", "Polyester", "Cotton Twill"],
  },
  {
    slug: "trousers",
    title: "Trousers & Bottoms",
    description: "Chinos, cargos, joggers, sweatpants, and tailored casual bottoms.",
    fabrics: ["Twill Cotton", "Ripstop", "Jersey", "Linen"],
  },
  {
    slug: "activewear",
    title: "Activewear",
    description: "Dry-fit, training, and compression-led products for sports and wellness brands.",
    fabrics: ["Polyester Dry-Fit", "Spandex Blend", "Compression Fabric"],
  },
  {
    slug: "denim",
    title: "Denim Collection",
    description: "Classic jeans, jackets, denim shorts, and fashion-led utility styles.",
    fabrics: ["10-14oz Denim", "Stretch Denim", "Raw Selvedge"],
  },
  {
    slug: "coords",
    title: "Co-Ord Sets",
    description: "Matching sets for resortwear, smart casual, and everyday fashion capsules.",
    fabrics: ["Linen", "Cotton Linen", "Viscose Blend"],
  },
  {
    slug: "loungewear",
    title: "Loungewear",
    description: "Comfort-led sets, ribbed essentials, and premium homewear silhouettes.",
    fabrics: ["French Terry", "Modal", "Cotton Jersey", "Velour"],
  },
];

const kidsCategories = [
  {
    slug: "tshirts",
    title: "Kids T-Shirts",
    description: "Soft jersey and graphic-ready basics sized from early years to teens.",
    fabrics: ["Cotton Jersey", "CVC", "Lightweight Cotton"],
  },
  {
    slug: "shirts",
    title: "Kids Shirts",
    description: "Casual and formal shirting options designed for comfort and repeat wash durability.",
    fabrics: ["Oxford Cotton", "Linen Blend", "Poplin"],
  },
  {
    slug: "trousers",
    title: "Kids Trousers",
    description: "Everyday chinos, joggers, cargo bottoms, and schoolwear essentials.",
    fabrics: ["Twill Cotton", "Jersey", "Ripstop"],
  },
  {
    slug: "hoodies",
    title: "Kids Hoodies",
    description: "Pullover and zip-up fleece programs with custom graphics and trims.",
    fabrics: ["Fleece", "French Terry", "Brushed Cotton"],
  },
  {
    slug: "jackets",
    title: "Kids Jackets",
    description: "Functional outerwear with clean branding opportunities for retail collections.",
    fabrics: ["Polyester", "Nylon", "Fleece"],
  },
  {
    slug: "coords",
    title: "Kids Co-Ord Sets",
    description: "Matching top-and-bottom sets for fashion-forward and occasion-led assortments.",
    fabrics: ["Cotton Linen", "Printed Cotton", "Viscose Blend"],
  },
  {
    slug: "activewear",
    title: "Kids Activewear",
    description: "Lightweight sport sets, shorts, and training pieces with movement-focused construction.",
    fabrics: ["Dry-Fit Polyester", "Spandex Blend", "Mesh"],
  },
  {
    slug: "swimwear",
    title: "Kids Swimwear",
    description: "Swim shorts, rash guards, and UV-protective sets for summer-focused programs.",
    fabrics: ["Poly Spandex", "UV Fabric", "Quick Dry"],
  },
  {
    slug: "school-uniform",
    title: "School Uniforms",
    description: "Branded shirts, trousers, blazers, and PE kits with large-program consistency.",
    fabrics: ["Schoolwear Cotton", "Poly Viscose", "Performance Knit"],
  },
  {
    slug: "pyjamas",
    title: "Pyjamas & Loungewear",
    description: "Comfort-focused sets designed for softness, easy care, and age-range flexibility.",
    fabrics: ["Cotton Jersey", "Thermal Knit", "Fleece"],
  },
];

function createShowcaseProducts(group, family) {
  return group.flatMap((category, index) =>
    [1, 2, 3].map((item) => ({
      slug: `${family}-${category.slug}-${item}`,
      family,
      category: category.slug,
      title: `${category.title} ${item}`,
      subtitle: `${category.fabrics[0]} â€¢ MOQ ${MINIMUM_ORDER} pcs/style`,
      tone: index % 3,
      description: category.description,
      fabrics: category.fabrics,
    })),
  );
}

export const productFamilies = {
  mens: {
    label: "Men's Apparel",
    description:
      "Contemporary menswear categories built for labels, retail programs, wholesalers, and custom collections.",
    categories: mensCategories,
  },
  kids: {
    label: "Kids Apparel",
    description:
      "Reliable kidswear manufacturing across basics, schoolwear, activewear, and coordinated seasonal programs.",
    categories: kidsCategories,
  },
};

export const products = [
  ...createShowcaseProducts(mensCategories, "mens"),
  ...createShowcaseProducts(kidsCategories, "kids"),
];

export const printingTechniques = [
  {
    title: "Screen Printing",
    bestFor: "Bold logos, graphics, and dependable retail production runs.",
    image: "/images/screen printing.jpg.jpeg",
    tone: "dark",
  },
  {
    title: "Embroidery",
    bestFor: "Premium logos, patches, and elevated branding on polos, jackets, and caps.",
    image: "/images/Embrodiry.png",
    tone: "light",
  },
  {
    title: "DTG",
    bestFor: "Detailed full-color artwork and startup-friendly short runs.",
    image: "/images/dtg prinitng.jpg.jpeg",
    tone: "light",
  },
  {
    title: "Sublimation",
    bestFor: "Sportswear and all-over print applications with strong color retention.",
    image: "/images/sublimation.jpg.jpeg",
    tone: "dark",
  },
  {
    title: "Heat Transfer",
    bestFor: "Names, numbers, test runs, and crisp branding placement.",
    image: "/images/heat transfer.jpg.jpeg",
    tone: "light",
  },
  {
    title: "Puff Print",
    bestFor: "Raised streetwear graphics and dimensional logo treatments.",
    image: "/images/puff print.jpg.jpeg",
    tone: "light",
  },
];

export const trustPoints = [
  "Dedicated account communication",
  MOQ_STANDARD_TEXT,
  "Sampling before bulk confirmation",
  "Export support for global buyers",
  "Screen printing, puff printing, DTG, sublimation, heat transfer, embroidery, and garment washing/finishing available",
  "Quality checks before final dispatch",
];

export const factoryZones = [
  "Pattern & development desk",
  "Fabric inspection area",
  "Cutting room",
  "Stitching floor",
  "Printing & embroidery department",
  "Final quality control and packing",
];
