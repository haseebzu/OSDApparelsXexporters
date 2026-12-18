import Link from "next/link";

// Expanded product-page content (answer-first intro, specs, factory, ordering steps, buyer questions).
// Facts used here are confirmed by OSD: own factory in Faisalabad, 278+ machines, ~2,000 pieces/day,
// MOQ 30 per style, bulk production 3–4 weeks after sample approval, sampling time confirmed per quote.

const factoryBody = "The factory runs 278+ stitching machines with capacity for around 2,000 pieces a day across all products.";

const shippingRow = ["Shipping", "Quoted FOB, CIF or DDP. Air freight takes a few days; sea freight takes several weeks depending on the destination port."];

const moqAnswer = (product) => <>30 pieces per style. The size and colour split is agreed in the quote, and a higher quantity usually lowers the price per piece. {product === "hoodies" ? "Read more in our " : "See our "}<Link href="/blog/understanding-moq-clothing-manufacturing">guide to clothing MOQs</Link>.</>;

export const productDeepContent = {
  hoodies: {
    heroTitle: "Custom Hoodie Manufacturer in Pakistan",
    heroText: "Private-label hoodies made in our own factory in Faisalabad for brands in the USA, UK and Europe, from your tech pack, reference garment or sketch.",
    intro: "OSD Apparels is a custom hoodie manufacturer with its own factory in Faisalabad, Pakistan. We make private-label hoodies from 30 pieces per style. You choose the fabric and GSM, fit and colours. We add screen printing, puff printing, DTF or embroidery, plus your labels and packaging. Then we export to brands in the USA, UK and Europe.",
    specsTitle: "Custom hoodie specifications",
    specsText: "Your style, fabric, weight and decoration, made to your approved sample.",
    specs: [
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
      shippingRow,
    ],
    factoryTitle: "Hoodies made in our own factory in Faisalabad",
    factoryText: "Every hoodie is cut, stitched, printed, finished and quality-checked on site in Faisalabad, Pakistan's main cotton and knitwear centre.",
    factoryBody: `${factoryBody} That lets us handle a 30-piece first drop and also scale your bestsellers to repeat bulk orders without changing supplier. Because decoration happens under the same roof, we can match print placement, colours and wash effects to your approved sample.`,
    stepsTitle: "How to order custom hoodies",
    steps: [
      ["Send your brief", "Share a tech pack, reference hoodie or sketch with your fabric, GSM, colours, sizes and artwork."],
      ["Get a quote", "We confirm the price per piece at your quantity, the sample cost, and FOB, CIF or DDP shipping to your country."],
      ["Approve a sample", "We make a paid sample so you can check fit, fabric, print and labels before bulk. Changes are made at this stage."],
      ["Bulk production", "After sample approval we cut, sew, decorate and finish your order in 3–4 weeks, with QC checks during and after production."],
      ["Packing and shipping", "Hoodies are labelled, packed to your instructions and shipped by sea or air to your warehouse or port."],
    ],
    ctaLabel: "Get a hoodie quote",
    questionsTitle: "Hoodie manufacturing questions",
    questions: [
      ["What is the minimum order for custom hoodies?", moqAnswer("hoodies")],
      ["Can I choose the fabric and GSM?", <>Yes. We work with any fabric used for hoodies, including fleece, French terry, cotton and cotton/polyester blends, in weights up to 460 GSM. Heavy fleece suits streetwear hoodies, while French terry gives a lighter, more breathable feel. See our <Link href="/blog/fabric-gsm-guide-tshirts-hoodies-sportswear">fabric GSM guide</Link>.</>],
      ["Do you make private-label hoodies with my own labels?", "Yes. We sew in your woven or printed neck labels, care and size labels and hang tags, and pack to your instructions. The hoodies carry only your brand."],
      ["Which printing method is best for hoodies?", "Screen printing suits bold designs in bulk. Puff printing adds a raised 3D effect. DTF works well for full-colour and detailed artwork, and embroidery gives a premium look for logos. We recommend a method based on your artwork, fabric and quantity."],
      ["How long does it take to make custom hoodies?", "Bulk production takes 3–4 weeks after you approve the sample. Sampling time is confirmed in your quote. Shipping time is extra and depends on whether you choose air or sea freight."],
      ["Do you ship hoodies to the USA, UK and Europe?", <>Yes. We export to brands in the <Link href="/markets/usa">USA</Link>, the <Link href="/markets/uk">UK</Link>, <Link href="/markets/germany">Germany</Link> and across Europe, quoted FOB, CIF or DDP. Our <Link href="/blog/fob-vs-cif-vs-ddp-shipping-terms">FOB, CIF and DDP guide</Link> explains what each term includes.</>],
      ["Can I get a sample before placing a bulk order?", "Yes. Samples are paid and made to your specification. Bulk production only starts after you approve the sample."],
      ["Why manufacture hoodies in Pakistan?", "Pakistan grows its own cotton and has a large knitwear industry around Faisalabad, which gives brands quality fleece and French terry at competitive prices. With our own factory you deal directly with the manufacturer, not a middleman."],
    ],
  },
  "polo-shirts": {
    heroTitle: "Custom Polo Shirt Manufacturer in Pakistan",
    heroText: "Private-label and uniform polo shirts made in our own factory in Faisalabad for brands and companies in the USA, UK and Europe.",
    intro: "OSD Apparels is a custom polo shirt manufacturer with its own factory in Faisalabad, Pakistan. We make private-label and uniform polos from 30 pieces per style in cotton pique, jersey or performance fabric. Choose your collar, placket and colours, add embroidered or printed logos and your own labels, and we export to the USA, UK and Europe.",
    specsTitle: "Custom polo shirt specifications",
    specsText: "Your fabric, collar, placket and logo, made to your approved sample.",
    specs: [
      ["Polo styles", "Classic short-sleeve, long-sleeve, rugby, zip-placket, cropped and oversized polos, plus uniform and sports polos."],
      ["Fabrics", "Cotton pique, single jersey, interlock, cotton/polyester blends, and moisture-wicking performance polyester for sports, golf and workwear."],
      ["Fabric weight (GSM)", "Pique 180–240 GSM, jersey 160–200 GSM, and performance/sports polyester 140–180 GSM. Custom weights on request."],
      ["Collars", "Flat-knit rib collar, self-fabric collar, contrast or tipped collar, and stand-up collar."],
      ["Plackets", "2- or 3-button placket, hidden-button placket, zip placket, and contrast placket facing."],
      ["Sleeves and hem", "Rib cuffs or hemmed sleeves, sleeve tipping or stripes, and side vents with a straight or drop-tail hem."],
      ["Logo and decoration", "Chest, sleeve and back-neck embroidery, plus screen printing, heat transfer and DTF prints."],
      ["Branding and packing", "Woven or printed neck labels, care and size labels, hang tags, polybags and your packing instructions."],
      ["Minimum order", "30 pieces per style. The colour and size split is confirmed in your quote."],
      ["Sampling time", "Confirmed in your quote once your tech pack and logo artwork are ready."],
      ["Bulk production", "3–4 weeks after you approve the sample."],
      shippingRow,
    ],
    factoryTitle: "Polo shirts made in our own factory in Faisalabad",
    factoryText: "Every polo is cut, stitched, embroidered or printed, finished and quality-checked on site in Faisalabad, Pakistan's main cotton and knitwear centre.",
    factoryBody: `${factoryBody} This lets us take a 30-piece first order and then repeat the same polo for uniform reorders, matched to your approved sample for colour, collar and logo placement.`,
    stepsTitle: "How to order custom polo shirts",
    steps: [
      ["Send your brief", "Share a tech pack, reference polo or photo with your fabric, colours, collar and placket style, sizes and logo artwork."],
      ["Get a quote", "We confirm the price per piece at your quantity, the sample cost, and FOB, CIF or DDP shipping to your country."],
      ["Approve a sample", "We make a paid sample so you can check fit, fabric, collar, embroidery and labels before bulk."],
      ["Bulk production", "After sample approval we cut, sew, embroider or print and finish your order in 3–4 weeks, with QC checks during and after production."],
      ["Packing and shipping", "Polos are labelled, folded and packed to your instructions, then shipped by sea or air."],
    ],
    ctaLabel: "Get a polo shirt quote",
    questionsTitle: "Polo shirt manufacturing questions",
    questions: [
      ["What is the minimum order for custom polo shirts?", moqAnswer("polo-shirts")],
      ["Which fabric is best for polo shirts?", "Cotton pique (180–240 GSM) is the classic choice: textured, breathable and holds its shape. Jersey (160–200 GSM) gives a smoother, softer finish for fashion polos. Performance polyester (140–180 GSM) wicks moisture for sports, golf and active workwear. Cotton/polyester blends are a durable, easy-care option for staff uniforms. Custom weights are available on request."],
      ["Can you embroider our logo on the polos?", <>Yes. We embroider logos on the chest, sleeve or back neck, and can also screen print, heat transfer or DTF print. Our <Link href="/blog/embroidery-vs-screen-printing-corporate-uniforms">embroidery vs screen printing guide</Link> explains which suits your logo.</>],
      ["Which collar and placket options can I choose?", "Flat-knit rib, self-fabric, tipped or contrast collars, with 2- or 3-button, hidden-button or zip plackets. Sleeve tipping, side vents and drop-tail hems are also available."],
      ["Do you make polo shirts for company uniforms?", <>Yes. We make polos for staff uniforms, hospitality, events and sports clubs. Reorders are matched to your approved sample, so colours and logos stay consistent. See our <Link href="/blog/workwear-uniform-manufacturing-guide">workwear and uniform manufacturing guide</Link> and <Link href="/products/workwear-uniforms">workwear page</Link>.</>],
      ["How long does it take to make custom polo shirts?", "Bulk production takes 3–4 weeks after you approve the sample. Sampling time is confirmed in your quote. Shipping time is extra and depends on air or sea freight."],
      ["Do you ship polo shirts to the USA, UK and Europe?", <>Yes. We export to brands and companies in the <Link href="/markets/usa">USA</Link>, the <Link href="/markets/uk">UK</Link>, <Link href="/markets/germany">Germany</Link> and across Europe, quoted FOB, CIF or DDP. Our <Link href="/blog/fob-vs-cif-vs-ddp-shipping-terms">FOB, CIF and DDP guide</Link> explains each term.</>],
      ["Can the polos carry our own brand labels?", "Yes. We add your woven or printed neck labels, care and size labels and hang tags, and pack to your instructions, so the polos carry only your brand."],
    ],
  },
};
