import { MOQ } from "@/lib/site-config";

// Destination guidance is intentionally limited to facts checked against the
// linked first-party sources on 2026-11-12. It is not legal or customs advice.
const common = {
  standardNote: "General information only, not legal or customs advice. Confirm requirements with your customs broker or compliance adviser.",
  ordering: [
    ["How are samples handled?", "Samples are paid and must be approved before bulk production."],
    ["How are shipping terms confirmed?", "The quotation confirms the agreed EXW, FOB, CIF or DDP arrangement where supported, together with costs and scope."],
    ["What is the minimum order?", `The general minimum is ${MOQ} pieces per style/design, or ${MOQ} sets for matching sets. Colour and size allocation is confirmed in the quotation.`],
  ],
};

const sources = {
  usa: [
    ["FTC: apparel and labelling", "https://www.ftc.gov/news-events/topics/tools-consumers/apparel-labeling"],
    ["FTC: textile and wool labelling guidance", "https://www.ftc.gov/business-guidance/resources/threading-your-way-through-labeling-requirements-under-textile-wool-acts"],
    ["CPSC: Children’s Product Certificate", "https://www.cpsc.gov/FAQ/Children%E2%80%99s-Product-Certificate"],
    ["CBP: importing into the United States", "https://www.cbp.gov/trade/basic-import-export/importing-into-the-united-states"],
    ["CBP: marking of country of origin", "https://www.cbp.gov/trade/rulings/informed-compliance-publications/marking-country-origin-us-imports"],
    ["CPSC: tracking labels on children’s products", "https://www.cpsc.gov/Business--Manufacturing/Business-Education/tracking-label/FAQ-Tracking-Labels-on-Childrens-Products"],
    ["Federal Register: additional duty notice, 28 July 2026", "https://www.govinfo.gov/content/pkg/FR-2026-07-28/html/2026-15181.htm"],
  ],
  uk: [
    ["GOV.UK: textile labelling", "https://www.gov.uk/guidance/textile-labelling"],
    ["GOV.UK: DCTS preference tiers", "https://www.gov.uk/guidance/preference-tiers-under-the-developing-countries-trading-scheme"],
    ["GOV.UK: DCTS rules of origin", "https://www.gov.uk/guidance/understanding-rules-of-origin-under-the-developing-countries-trading-scheme"],
    ["UK Integrated Online Tariff", "https://www.trade-tariff.service.gov.uk/find_commodity"],
    ["GOV.UK: DCTS origin rule changes, January 2026", "https://www.gov.uk/government/publications/rules-of-origin-changes-under-the-developing-countries-trading-scheme-are-now-in-effect/update-improved-rules-of-origin-under-the-developing-countries-trading-dcts-are-now-in-effect"],
    ["GOV.UK: import goods into the UK", "https://www.gov.uk/import-goods-into-uk"],
  ],
  europe: [
    ["European Commission: GSP", "https://policy.trade.ec.europa.eu/development-and-sustainability/generalised-scheme-preferences_en"],
    ["Access2Markets", "https://trade.ec.europa.eu/access-to-markets/en/home"],
    ["EUR-Lex: textile labelling Regulation 1007/2011", "https://eur-lex.europa.eu/eli/reg/2011/1007/oj"],
    ["EU TARIC consultation", "https://taxation-customs.ec.europa.eu/customs-4/calculation-customs-duties/customs-tariff_en"],
  ],
  germany: [
    ["European Commission: GSP", "https://policy.trade.ec.europa.eu/development-and-sustainability/generalised-scheme-preferences_en"],
    ["EUR-Lex: textile labelling Regulation 1007/2011", "https://eur-lex.europa.eu/eli/reg/2011/1007/oj"],
    ["EUR-Lex: PFHxA restriction Regulation 2024/2462", "https://eur-lex.europa.eu/eli/reg/2024/2462/oj"],
    ["ECHA: substances restricted under REACH", "https://echa.europa.eu/substances-restricted-under-reach"],
    ["BAFA: Supply Chain Due Diligence Act (LkSG)", "https://www.bafa.de/EN/Supply_Chain_Act/supply_chain_act_node.html"],
    ["German Customs (Zoll)", "https://www.zoll.de/EN/Home/home_node.html"],
  ],
  canada: [
    ["Competition Bureau: textile labelling requirements", "https://competition-bureau.canada.ca/en/labelling/textile-labelling/textile-labelling-requirements"],
    ["Competition Bureau: textile labelling in a nutshell", "https://competition-bureau.canada.ca/en/labelling/textile-labelling/labelling-textile-requirements-nutshell"],
    ["CBSA: importing commercial goods", "https://www.cbsa-asfc.gc.ca/import/guide-eng.html"],
    ["Finance Canada: customs tariff", "https://www.canada.ca/en/department-finance/services/publications/customs-tariff.html"],
  ],
  australia: [
    ["Product Safety Australia: mandatory care labelling", "https://www.productsafety.gov.au/business/search-mandatory-standards/care-labelling-for-clothing-and-textiles-mandatory-standard"],
    ["Australian Border Force: import requirements", "https://www.abf.gov.au/importing-exporting-and-manufacturing/importing/how-to-import/importing-goods"],
    ["Australian Border Force: GST and other taxes", "https://www.abf.gov.au/importing-exporting-and-manufacturing/importing/cost-of-importing-goods/gst-and-other-taxes"],
    ["Product Safety Australia: product safety standards", "https://www.productsafety.gov.au/business/search-mandatory-standards"],
  ],
  france: [
    ["European Commission: GSP", "https://policy.trade.ec.europa.eu/development-and-sustainability/generalised-scheme-preferences_en"],
    ["EUR-Lex: textile labelling Regulation 1007/2011", "https://eur-lex.europa.eu/eli/reg/2011/1007/oj"],
    ["DGCCRF: textile labelling", "https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/etiquetage-des-produits-textiles"],
    ["French Customs", "https://www.douane.gouv.fr/"],
  ],
  italy: [
    ["European Commission: GSP", "https://policy.trade.ec.europa.eu/development-and-sustainability/generalised-scheme-preferences_en"],
    ["EUR-Lex: textile labelling Regulation 1007/2011", "https://eur-lex.europa.eu/eli/reg/2011/1007/oj"],
    ["Agenzia delle Dogane e dei Monopoli", "https://www.adm.gov.it/portale/"],
    ["Camera di Commercio: product labelling", "https://www.to.camcom.it/etichettatura-e-sicurezza-prodotti"],
  ],
};

const entries = {
  // Page text is in market-deep-content.jsx.
  usa: {
    title: "Clothing Manufacturer for US Brands, MOQ 30 | OSD Apparels",
    description: "Private-label clothing for US brands from OSD Apparels' own factory in Pakistan. MOQ 30 per style, US label support, duty confirmed in every quote.",
    related: ["uk", "canada", "australia"],
    reviewedOn: "19 December 2026",
  },
  // Page text is in market-deep-content.jsx.
  uk: {
    title: "Clothing Manufacturer for UK Brands, MOQ 30 | OSD Apparels",
    description: "Private-label clothing and uniforms for UK brands from OSD Apparels' own factory in Pakistan. MOQ 30 per style, DCTS duty position in every quote.",
    related: ["europe", "usa", "france"],
    reviewedOn: "19 December 2026",
  },
  europe: {
    title: "Custom Apparel Manufacturer for Europe | OSD", description: "Custom knitted and woven apparel manufacturing in Faisalabad, Pakistan for European buyers, with paid samples and quote-confirmed shipping.", related: ["germany", "france", "italy"],
    faqs: [
      ["What textile labelling rule applies in the EU?", "EU Regulation 1007/2011 sets textile fibre-name and fibre-composition labelling rules. The responsible importer should confirm the final country-language and product requirements."],
      ["Can one delivery plan cover every European destination?", "No. Tell us the actual destination country. EU and non-EU destinations such as the UK, Switzerland and Norway need different customs assessment."],
      ["What is a REX statement on origin?", "Preference claims can require origin evidence. We do not claim REX registration on this site; your broker should confirm the proof required for the shipment."],
      ["Is EU import VAT the same in every country?", "No. VAT and import handling depend on the destination and import arrangement."],
      ["Are label languages the same across the EU?", "No. Member-state language and consumer-information requirements can differ. Provide final buyer-approved wording for the destination."],
      ["Do recycling or producer-responsibility labels apply?", "Some destinations may have additional packaging or producer-responsibility obligations. The importer should check the market-specific rules."],
      ["Can EU size conversions be assumed?", "No. Supply the size chart and grading used by your brand; the fit sample is reviewed against that brief."],
      ["How is preferential access described?", "EU preference treatment depends on Pakistan’s eligibility, origin rules and correct evidence. OSD does not guarantee duty-free entry."],
      ["Can one collection have several delivery countries?", "Yes, but label, packing and delivery requirements should be recorded separately for each destination."],
      ["What should an EU importer confirm before dispatch?", "The importer should confirm classification, origin evidence, EORI/customs representation and local compliance obligations."],
      ["Can I provide multi-language label artwork?", "Yes. Supply final artwork and placement requirements before the sample is approved."],
      ["What delivery details should I provide?", "Share the exact country, postcode, recipient and warehouse instructions so shipping can be assessed accurately."],
      ...common.ordering,
    ],
  },
  germany: {
    title: "Clothing Manufacturer for German Brands | OSD Apparels", description: "Custom clothing from OSD Apparels' own factory in Faisalabad, Pakistan, for German brands: 30-piece MOQ, REACH testing agreed before bulk, shipping to Hamburg.", related: ["europe", "france", "italy"],
    faqs: [
      ["Does OSD Apparels have its own factory?", "Yes. OSD Apparels manufactures in its own factory in Faisalabad, Pakistan, with cutting, stitching, printing, finishing and quality control on site."],
      ["Which REACH restrictions apply to garments sold in Germany?", "Clothing placed on the EU market must meet REACH Annex XVII restrictions, including limits on certain azo dyes and formaldehyde and, since 10 October 2026, on PFHxA in clothing for the general public. Tell us the test package you require and we confirm laboratory testing before bulk production."],
      ["Can you send REACH test reports for my garment?", "Test results depend on the fabric, colours and trims used, so they are arranged for your order. Testing and its cost are confirmed in the quotation; we do not supply generic reports."],
      ["Can OSD answer LkSG supplier questionnaires?", "Yes. We share factory information and answer due-diligence questionnaires as part of onboarding. We do not claim third-party social-audit certification on this site."],
      ["Does GSP+ mean duty-free import into Germany?", "Not automatically. GSP+ preference depends on Pakistan's eligibility, which is being renewed from 2027, on the product's tariff line and on valid proof of origin. The duty position is confirmed in each quote with your broker."],
      ["What labelling do garments for German consumers need?", "Fibre composition under EU Regulation 1007/2011, in German for products sold to consumers in Germany, plus care labels as you specify. Provide approved artwork before the sample is made."],
      ["How long does delivery to Germany take?", "Sea freight from Karachi to Hamburg or Bremerhaven typically takes about 3 to 6 weeks depending on carrier and route; air freight takes a few days door to door. Transit is confirmed in each quote."],
      ["Are GOTS or OEKO-TEX certified materials available?", "State the certification your order needs in the quote request. Our certifications page explains the documentation we can provide."],
      ...common.ordering,
    ],
  },
  canada: {
    title: "Custom Apparel Manufacturer for Canada | OSD", description: "Custom knitted and woven apparel manufacturing in Faisalabad, Pakistan for Canadian brands, with paid samples and quote-confirmed shipping.", related: ["usa", "uk", "france"],
    faqs: [
      ["What does a Canadian textile label need?", "Competition Bureau guidance requires fibre content and dealer identity. Generic fibre names and fibre-content information must be in English and French, subject to the rules."],
      ["Can a CA number replace a dealer address?", "A Canadian dealer may use a CA Identification Number in place of its name and address; eligibility and responsibility rest with that Canadian dealer."],
      ["Is care labelling mandatory in Canada?", "Care labelling is voluntary federally, but if included it must be accurate and not misleading. Quebec can have additional French-language requirements."],
      ["How should Quebec label artwork be handled?", "The buyer should provide final Quebec-compliant French wording and confirm its provincial requirements before sampling."],
      ["Does the importer need a CBSA business number?", "The responsible importer should confirm its business-number/import-account and broker requirements with CBSA or its broker."],
      ["How are GST and HST handled?", "Applicable taxes and import charges depend on the shipment and importer. Confirm them with the broker and quotation scope."],
      ["Can cold-season fabric weights be specified?", "Yes. Give a fabric direction, intended use and approved sample requirements; no performance outcome is implied."],
      ["What about children’s garments?", "Confirm the product-specific Canadian consumer-product safety and labelling requirements with the responsible importer."],
      ["Can Canadian size labels be buyer-defined?", "Yes. Provide your measurements and grading. We do not assume a standard Canadian size conversion."],
      ["How are bilingual hang tags handled?", "Provide approved English/French artwork and placement instructions before sample approval."],
      ["Which delivery details matter for Canada?", "Share province or territory, postal code, receiving contact and warehouse instructions."],
      ["What time difference should we plan around?", "Canada spans several time zones; Pakistan is about 8 to 13 hours ahead depending on the province and daylight saving."],
      ...common.ordering,
    ],
  },
  australia: {
    title: "Custom Apparel Manufacturer for Australia | OSD", description: "Custom knitted and woven apparel manufacturing in Faisalabad, Pakistan for Australian brands, with paid samples and quote-confirmed shipping.", related: ["uk", "usa", "canada"],
    faqs: [
      ["Is care labelling mandatory for Australian clothing?", "For products covered by the Consumer Goods (Care Labelling) Information Standard 2023, care instructions are mandatory. Product Safety Australia allows written English instructions, international symbols, or both."],
      ["Is fibre content nationally mandatory in Australia?", "There is no national mandatory fibre-content standard for clothing. If fibre content is stated, it must be accurate; country-of-origin claims must also be truthful."],
      ["What should be checked for children’s sleepwear?", "Children’s sleepwear and drawcord requirements can be subject to mandatory standards. The responsible Australian business should confirm the exact product rule."],
      ["Does an import declaration apply?", "Import declarations and charges depend on the goods and entry. Confirm the required process with your broker and Australian Border Force guidance."],
      ["How is GST charged on imports?", "ABF says taxable importations generally attract GST; confirm the actual duty, GST and processing charges with the importer or broker."],
      ["Can I plan for Southern Hemisphere seasons?", "Yes. Include your launch season and required arrival date, then feasibility is assessed with the full product brief."],
      ["Can teamwear use sublimation?", "Sublimation can be reviewed for the requested fabric and artwork; suitability is confirmed during development."],
      ["How should Australian sizes be specified?", "Provide your own approved size chart and fit references. No generic conversion is assumed."],
      ["What delivery information is needed?", "Share state or territory, postcode, recipient and any remote-area or warehouse requirements."],
      ["Can I provide care symbols?", "Yes. Provide the approved care artwork and confirm symbol-use rights where relevant; it is reviewed with the final label brief."],
      ["How should origin claims be worded?", "Claims must be truthful. OSD garments are manufactured in Faisalabad, Pakistan; confirm the final consumer wording with the responsible seller."],
      ["When are calls easiest?", "Pakistan is about 5 to 6 hours behind Australia’s eastern states. Calls fit comfortably in the Australian afternoon during Pakistan business hours."],
      ...common.ordering,
    ],
  },
  france: {
    title: "Custom Apparel Manufacturer for France | OSD", description: "Custom knitted and woven apparel manufacturing in Faisalabad, Pakistan for French brands, with paid samples and quote-confirmed shipping.", related: ["europe", "italy", "uk"],
    faqs: [
      ["What textile information should a French buyer provide?", "Provide buyer-approved French fibre-composition and consumer-information artwork. EU Regulation 1007/2011 applies to textile composition; the responsible importer should confirm all local duties."],
      ["Are French-language labels required?", "French-market consumer information can require French. The buyer should supply final approved wording and confirm the exact product obligations."],
      ["Does France have recycling or Triman requirements?", "Packaging and product marking obligations can change and depend on the goods. The responsible French business should verify the current requirements."],
      ["How is French VAT handled?", "Import VAT and customs treatment depend on the import arrangement. Confirm the live position with the importer’s broker."],
      ["Can Pakistan origin receive EU preference?", "Any preference depends on Pakistan’s eligibility, product origin and correct proof. We do not guarantee duty-free entry."],
      ["What is a suitable French sizing brief?", "Provide the brand’s own size chart, grading and fit references rather than assuming a numeric conversion."],
      ["Can a capsule collection start with selected styles?", "Yes. Each selected style needs its own specification and meets the general 30-piece minimum per style/design."],
      ["Can French label artwork be reviewed before bulk?", "Yes. Include it in the paid-sample brief so placement and production details can be approved together."],
      ["How is country of origin shown?", "Origin wording must reflect actual manufacturing. OSD garments are made at the Faisalabad facility in Pakistan."],
      ["Can delivery be quoted to Corsica or overseas areas?", "Tell us the exact destination first; shipping and customs arrangements may differ from mainland France."],
      ["What documents should a French importer plan for?", "The importer and broker should confirm commercial, origin and customs documents for the agreed import path."],
      ["What is the time difference with Pakistan?", "Pakistan is generally three hours ahead of mainland France during summer time and four hours ahead during standard time."],
      ...common.ordering,
    ],
  },
  italy: {
    title: "Custom Apparel Manufacturer for Italy | OSD", description: "Custom knitted and woven apparel manufacturing in Faisalabad, Pakistan for Italian brands, with paid samples and quote-confirmed shipping.", related: ["europe", "france", "uk"],
    faqs: [
      ["What textile label information should an Italian buyer provide?", "Provide buyer-approved Italian fibre-composition and consumer-information artwork. EU Regulation 1007/2011 governs textile composition; confirm local requirements with the importer."],
      ["Can an OSD garment be labelled Made in Italy?", "No. Country-of-origin wording must be truthful. Garments manufactured by OSD are made in Faisalabad, Pakistan."],
      ["Is Italian-language artwork needed?", "The responsible Italian seller should confirm language requirements and provide final approved label wording before sampling."],
      ["How should Italian sizing be handled?", "Use your own measurements, grading and fit references. We do not convert sizes without an approved buyer chart."],
      ["Can a boutique range start with limited styles?", "Yes. Each style is quoted separately and follows the general 30-piece minimum per style/design."],
      ["Does EU preference guarantee no duty?", "No. Any preference depends on live eligibility, origin rules and proof. Confirm the current position with your broker."],
      ["What does an Italian importer need to confirm?", "The importer should confirm commodity classification, EORI/customs representation, origin evidence and tax obligations."],
      ["Can labels and packaging be coordinated?", "Yes. Share brand labels, care information, hang tags and packing instructions in the product brief."],
      ["Can delivery go to an Italian island?", "Possibly. Share the complete destination and receiving requirements so shipping can be assessed."],
      ["How are trims specified for Italian collections?", "Set out seams, closures, lining, hardware, finish and placement in the buyer technical brief and sample review."],
      ["Can leather-jacket references be discussed?", "Yes. Material, construction and any compliance requirements must be agreed from the actual brief; no material is assumed from an image."],
      ["What is the time difference with Pakistan?", "Pakistan is generally three hours ahead during Italian summer time and four hours ahead during standard time."],
      ...common.ordering,
    ],
  },
};

export const marketContent = Object.fromEntries(Object.entries(entries).map(([slug, entry]) => [slug, {
  reviewedOn: "12 November 2026",
  ...entry,
  sources: sources[slug],
  note: common.standardNote,
}]));
