import Link from "next/link";

// Page content for markets with their own expanded layout (USA, UK).
// Import rules checked against the official sources in market-content.js on 2026-12-19.
// Duty rates, the importer on DDP orders, import VAT and test reports are deliberately not
// promised here: each is confirmed per quote.
export const marketDeepContent = {
  usa: {
    heroTitle: "Custom and private-label clothing manufacturer for US brands",
    heroText: "Made in our own factory in Faisalabad, Pakistan, with your fit, labels and packaging, and delivery planned around your US address.",
    cta: { href: "/quote?market=USA", label: "Get a quote for the USA" },
    intro: "OSD Apparels makes custom and private-label clothing for US brands in its own factory in Faisalabad, Pakistan. Orders start at 30 pieces per style, and bulk production takes 3–4 weeks after you approve a paid sample. We sew in labels to your US artwork, and confirm the duty position and the FOB, CIF or DDP price in your quote.",
    picksTitle: "What US brands can order from us",
    picks: [
      ["Custom hoodies", "/products/hoodies", "Fleece and French terry up to 460 GSM for streetwear and merch drops."],
      ["T-shirts", "/products/t-shirts", "140–300 GSM in regular, oversized, boxy and cropped fits."],
      ["Sweatshirts", "/products/sweatshirts", "Crewneck, quarter-zip and oversized styles, 240–450 GSM."],
      ["Polo shirts", "/products/polo-shirts", "Pique, jersey and performance fabrics with embroidered logos."],
    ],
    importTitle: "Importing clothing into the USA",
    importText: "The rules US buyers ask about most, and how we handle each one. General information only: confirm the details with your customs broker.",
    importBlocks: [
      ["Tariffs and duty", "US duty on clothing depends on the garment's tariff code, its fabric and its country of origin. Since 24 July 2026, most goods made in Pakistan also pay an additional US duty on top of the normal rate. Rates can change, so we do not publish a figure: the duty position for your garments is confirmed in each quote, and your customs broker confirms the final rate at entry."],
      ["Country-of-origin marking (CBP)", "US Customs and Border Protection requires imported goods to be marked with the English name of their country of origin. Our garments are labelled “Made in Pakistan”. On garments with a neck, the origin label goes at the inside centre of the neck, midway between the shoulder seams."],
      ["Fibre and company label (FTC)", "Federal Trade Commission rules require most clothing to show its fibre content, its country of origin and the company responsible for it, given as a business name or a registered identification number (RN). Clothing also needs care instructions. Send us your approved artwork and RN or company name before the sample is made."],
      ["Kidswear and CPSIA", "Products designed mainly for children aged 12 or younger need a permanent tracking label and testing by a laboratory the Consumer Product Safety Commission (CPSC) accepts. The US importer issues a Children's Product Certificate based on those tests, and for most imports the certificate data has had to be filed electronically since 8 July 2026. Third-party lab testing (e.g. SGS, Intertek or Bureau Veritas) can be arranged on request at the buyer's cost; tell us your test requirements before sampling."],
      ["Customs details for your broker", "US entries for clothing use a manufacturer identification code (MID), built from the name and address of the business that did the work that gives the garment its origin. Because we sew in our own factory, we can give your broker one factory name and address."],
      ["DDP to the USA", <>DDP (Delivered Duty Paid) is a delivered price to your US address. For DDP orders, the importer-of-record arrangement and all duties and fees are confirmed in writing in your quote. With FOB or CIF, you or your broker handle the import. See our <Link href="/blog/fob-vs-cif-vs-ddp-shipping-terms">FOB, CIF and DDP guide</Link>.</>],
    ],
    shippingTitle: "Shipping times from Karachi to the USA",
    shipping: [
      ["Sea freight", "Sea freight from Karachi to US ports typically takes about 4 to 6 weeks depending on the port and route."],
      ["Air freight", "A few days. Used for samples and urgent orders."],
      ["Not included", "Production, port delays, customs clearance and inland delivery."],
      ["What we need", "Your full address with ZIP code, plus any warehouse receiving, carton and barcode rules."],
    ],
    shippingNote: "Exact timing is confirmed in your quote.",
    questionsTitle: "Questions from US buyers",
    questions: [
      ["What is the minimum order for US brands?", "30 pieces per style. The colour and size split is agreed in your quote."],
      ["How much duty will I pay on clothing from Pakistan?", "It depends on the garment's tariff code and fabric, plus any additional US duty in force on the day the goods enter. We confirm the duty position in your quote, and your customs broker confirms the final rate."],
      ["Can you ship DDP to a US address?", "DDP can be quoted. Send the full address with ZIP code and any warehouse receiving rules. The importer-of-record arrangement and all duties and fees are confirmed in writing in your quote."],
      ["What has to be on a US clothing label?", "Fibre content, country of origin and the responsible company's name or RN, plus care instructions. Children's products also need a tracking label."],
      ["Can you make kidswear for the US market?", <>Yes, we make <Link href="/products/kids">kidswear</Link>. Children&apos;s products need third-party testing and a Children&apos;s Product Certificate issued by the US importer, so tell us the age range and your test requirements before sampling. Testing can be arranged on request at the buyer&apos;s cost.</>],
      ["Do you work to US sizes?", "Yes. Send your own measurement chart and grading, including extended sizes. The approved sample becomes the reference for bulk production."],
      ["How long does an order take from start to finish?", "Bulk production takes 3–4 weeks after sample approval. Sampling time is confirmed in your quote. Sea freight then typically takes about 4 to 6 weeks, or a few days by air."],
      ["When can I reach you from the USA?", "Pakistan is 9–10 hours ahead of New York and 12–13 hours ahead of Los Angeles, so US mornings suit calls best."],
    ],
  },
  uk: {
    heroTitle: "Custom and private-label clothing manufacturer for UK brands",
    heroText: "Branded clothing and uniforms made in our own factory in Faisalabad, Pakistan, with your labels and sizing, and delivery planned to your UK postcode.",
    cta: { href: "/quote?market=UK", label: "Get a quote for the UK" },
    intro: "OSD Apparels is a clothing manufacturer for UK brands, uniform suppliers and retailers, with its own factory in Faisalabad, Pakistan. You can start with 30 pieces per style and approve a paid sample before bulk. Production then takes 3–4 weeks. Clothing from Pakistan may qualify for reduced or zero UK duty, and we confirm the position for your garments in each quote.",
    picksTitle: "Clothing and uniforms for UK buyers",
    picks: [
      ["Polo shirts", "/products/polo-shirts", "Uniform and fashion polos in pique, jersey or performance fabric."],
      ["Sweatshirts", "/products/sweatshirts", "Crewnecks and quarter-zips for brands, clubs and teams."],
      ["Hoodies", "/products/hoodies", "Heavyweight fleece with print or embroidery."],
      ["T-shirts", "/products/t-shirts", "From light 140 GSM tees to 300 GSM streetwear weights."],
      ["Workwear and uniforms", "/products/workwear-uniforms", "Repeat orders matched to your approved sample."],
    ],
    importTitle: "Importing clothing into the UK",
    importText: "What UK buyers need to know about duty, labels and customs. General information only: confirm the details with your customs agent.",
    importBlocks: [
      ["Duty and the DCTS", "Pakistan has Enhanced Preferences under the UK's Developing Countries Trading Scheme (DCTS), which gives 0% import duty on 92% of product lines. Whether your garment qualifies depends on its commodity code, the origin rules and valid proof of origin. We do not promise a rate: the duty position is confirmed in each quote."],
      ["What changed in January 2026", "Since 1 January 2026, the origin rules for clothing from Enhanced Preferences countries are simpler. Only one main process, such as cutting and sewing, has to take place in a scheme country. We cut and sew in our own factory in Pakistan."],
      ["Proof of origin", "Your importer needs valid proof of origin to claim the lower duty. Export documents, including origin documentation needed to claim reduced duty, can be provided on request."],
      ["UK labelling", "UK textile labels must show the fibre content, including any fur or other animal parts. We sew in your fibre, care, size and brand labels to your approved artwork, and can add “Made in Pakistan” origin labels."],
      ["EORI, commodity code and VAT", "To import into England, Wales or Scotland you need an EORI number that starts with GB, and a commodity code for each type of garment. Import VAT is worked out separately from duty, and VAT-registered businesses can usually claim it back."],
      ["DDP to the UK", <>DDP (Delivered Duty Paid) is a delivered price to your UK address. For DDP orders, the importer arrangement, duty and import VAT are confirmed in writing in your quote. Northern Ireland has different customs arrangements, so tell us if your order is going there. See our <Link href="/blog/fob-vs-cif-vs-ddp-shipping-terms">FOB, CIF and DDP guide</Link>.</>],
    ],
    shippingTitle: "Shipping times from Karachi to the UK",
    shipping: [
      ["Sea freight", "Sea freight from Karachi to UK ports typically takes about 3 to 6 weeks depending on carrier and route."],
      ["Air freight", "A few days. Used for samples and urgent orders."],
      ["Not included", "Production, port delays, customs clearance and UK delivery."],
      ["What we need", "Your postcode, plus any warehouse booking, carton and barcode rules."],
    ],
    shippingNote: "Exact timing is confirmed in your quote.",
    questionsTitle: "Questions from UK buyers",
    questions: [
      ["What is the minimum order for a UK brand?", "30 pieces per style, with the size and colour split agreed before production."],
      ["Is clothing from Pakistan duty-free in the UK?", "It can be, but not automatically. It depends on the commodity code, the DCTS origin rules and valid proof of origin. The duty position for your garments is confirmed in each quote."],
      ["Do I pay VAT on imported clothing?", "Import VAT is worked out separately from duty. If you are VAT-registered you can usually claim it back; check with your accountant or customs agent."],
      ["What must a UK clothing label show?", "The fibre content, including any animal parts. Care and size labels are added to your specification."],
      ["Can you make staff uniforms for UK companies?", <>Yes. We make polos, sweatshirts and <Link href="/products/workwear-uniforms">workwear</Link> with embroidered or printed logos, and match reorders to your approved sample.</>],
      ["Do you work to UK sizes?", "Yes. Send your own size chart and grading rather than relying on a conversion."],
      ["Can you deliver DDP to my UK warehouse?", "DDP can be quoted. Send the postcode, booking rules and carton requirements. The importer arrangement, duty and import VAT are confirmed in writing in your quote."],
      ["When can I reach you from the UK?", "Pakistan is four hours ahead in UK summer time and five hours ahead in winter, so UK mornings work well."],
    ],
  },
};
