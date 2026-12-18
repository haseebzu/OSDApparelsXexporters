const image = (folder, file) => `/images/${folder}/${file}`;

export const categories = [
  { slug: "hoodies", title: "Hoodies", folder: "Hoodies", images: ["brown-hoodie-vintage-artwork-back-print.jpg", "black-hoodie-red-white-back-print.jpg", "black-hoodie-gradient-star-dtf-print.jpg", "washed-black-hoodie-red-skull-print.jpg", "black-hoodie-white-tribal-screen-print.jpg", "burgundy-hoodie-puff-print-logo.jpg", "washed-black-hoodie-pink-skull-print.jpg", "white-hoodie-full-colour-car-graphic-print.jpg", "cream-hoodie-black-graphic-screen-print.jpg", "black-pullover-hoodie-slogan-back-print.jpg"], imageAlts: {
    "brown-hoodie-vintage-artwork-back-print.jpg": "Brown pullover hoodie with vintage artwork screen printed on the back",
    "black-hoodie-red-white-back-print.jpg": "Black hoodie with red and white graphic back print",
    "black-hoodie-gradient-star-dtf-print.jpg": "Washed black hoodie with gradient star design in DTF print",
    "washed-black-hoodie-red-skull-print.jpg": "Acid-wash black hoodie with red skull and lightning screen print",
    "black-hoodie-white-tribal-screen-print.jpg": "Black hoodie with white tribal screen print on hood, back and sleeves",
    "burgundy-hoodie-puff-print-logo.jpg": "Burgundy fleece hoodie with puff-printed chest logo and sleeve print",
    "washed-black-hoodie-pink-skull-print.jpg": "Washed black hoodie with pink flaming skull print on front and sleeves",
    "white-hoodie-full-colour-car-graphic-print.jpg": "White hoodie with a full-colour car graphic printed on the back",
    "cream-hoodie-black-graphic-screen-print.jpg": "Cream fleece hoodie with black graphic screen print on the back",
    "black-pullover-hoodie-slogan-back-print.jpg": "Black pullover hoodie with white slogan print on the back",
  }, styles: "Pullover, zip-up, oversized, cropped and boxy hoodie programs", details: "hood shape, pockets, ribbing, zips, drawcords and decoration placement" },
  { slug: "polo-shirts", title: "Polo Shirts", folder: "Polo", images: ["black-white-striped-rugby-polo.jpg", "green-polo-cream-collar-sleeve-stripes.jpg", "red-long-sleeve-polo-white-piping.jpg", "black-zip-polo-cream-collar-front-print.jpg", "black-cropped-zip-polo-shirt.jpg", "cream-polo-brown-collar-embroidery.jpg"], imageAlts: {
    "black-white-striped-rugby-polo.jpg": "Black and white striped long-sleeve rugby polo with zip placket and embroidered chest logo",
    "green-polo-cream-collar-sleeve-stripes.jpg": "Green polo shirt with cream contrast collar, sleeve stripes and chest print",
    "red-long-sleeve-polo-white-piping.jpg": "Red long-sleeve polo shirt with white piping and two-button placket",
    "black-zip-polo-cream-collar-front-print.jpg": "Black zip-placket polo with cream collar and large front print",
    "black-cropped-zip-polo-shirt.jpg": "Black cropped polo shirt with zip placket",
    "cream-polo-brown-collar-embroidery.jpg": "Cream polo shirt with brown contrast collar, raglan piping and chest embroidery",
  }, styles: "Pique, rugby, fashion and uniform polo directions", details: "collars, plackets, cuffs, stripe details, embroidery and button choices" },
  { slug: "t-shirts", title: "T-Shirts", folder: "T-shirts", images: ["acid-wash-black-tshirt-slogan-print.jpg", "white-tshirt-red-spider-front-back-print.jpg", "white-tshirt-car-slogan-back-print.jpg", "burgundy-oversized-tshirt-collage-print.jpg", "black-tshirt-white-spike-shoulder-print.jpg", "black-oversized-tshirt-chrome-shoulder-print.jpg", "black-tshirt-pink-glow-print.jpg", "white-oversized-tshirt-sports-car-back-print.jpg", "black-tshirt-motorsport-graphic-print.jpg"], imageAlts: {
    "acid-wash-black-tshirt-slogan-print.jpg": "Acid-washed black t-shirt front and back with white slogan print",
    "white-tshirt-red-spider-front-back-print.jpg": "White t-shirt front and back with red spider graphic and sleeve print",
    "white-tshirt-car-slogan-back-print.jpg": "White t-shirt with black slogan and car graphic back print",
    "burgundy-oversized-tshirt-collage-print.jpg": "Burgundy oversized t-shirt with newspaper collage back print",
    "black-tshirt-white-spike-shoulder-print.jpg": "Black t-shirt with white spike graphic printed over the shoulders and sleeves",
    "black-oversized-tshirt-chrome-shoulder-print.jpg": "Black oversized t-shirt with grey chrome-style shoulder print",
    "black-tshirt-pink-glow-print.jpg": "Black t-shirt with pink blurred glow-effect front print",
    "white-oversized-tshirt-sports-car-back-print.jpg": "White oversized t-shirt with sports car graphic back print",
    "black-tshirt-motorsport-graphic-print.jpg": "Black t-shirt with red motorsport-style front print",
  }, styles: "Crew, V-neck, long sleeve, oversized, boxy, cropped and graphic tee directions", details: "neckline, sleeve, fit, construction, artwork placement and finish" },
  { slug: "sweatshirts", title: "Sweatshirts", folder: "Sweatshirts", images: ["cream-quarter-zip-sweatshirt.jpg", "beige-crewneck-sweatshirt-tile-graphic-print.jpg", "black-panelled-crewneck-sweatshirt.jpg", "grey-quarter-zip-sweatshirt-collar.jpg", "black-crewneck-sweatshirt-tile-graphic-print.jpg", "cream-crewneck-sweatshirt-mountain-print.jpg", "brown-crewneck-sweatshirt-arch-letter-print.jpg", "burgundy-quarter-zip-sweatshirt.jpg"], imageAlts: {
    "cream-quarter-zip-sweatshirt.jpg": "Cream quarter-zip sweatshirt with metal zip and drop shoulders",
    "beige-crewneck-sweatshirt-tile-graphic-print.jpg": "Beige crewneck sweatshirt with white tile graphic print",
    "black-panelled-crewneck-sweatshirt.jpg": "Black crewneck sweatshirt with grey contrast side panels and embroidered logo",
    "grey-quarter-zip-sweatshirt-collar.jpg": "Grey quarter-zip sweatshirt with stand collar and rib cuffs",
    "black-crewneck-sweatshirt-tile-graphic-print.jpg": "Black crewneck sweatshirt with white tile graphic print",
    "cream-crewneck-sweatshirt-mountain-print.jpg": "Cream crewneck sweatshirt with black mountain and forest screen print",
    "brown-crewneck-sweatshirt-arch-letter-print.jpg": "Brown crewneck sweatshirt with cream arched letter print",
    "burgundy-quarter-zip-sweatshirt.jpg": "Burgundy quarter-zip sweatshirt with stand collar",
  }, styles: "Crewneck, quarter-zip, panelled and graphic sweatshirt programs", details: "neckline, ribbing, fit, panels, zip construction and finishing" },
  { slug: "denim", title: "Denim Products", folder: "Denim Products", images: ["Women denim pants.png", "Washed denim jacket.png", "Straight fit denim pants.png", "Start denim jacket.png", "love denim pants.png", "Girl top denim.png", "Extra baggy denim pants.png", "Denim Zipup.png", "Denim top.png", "denim pant.png", "Cropped girl denims.png", "Cropped denim jacket.png", "Cargo denim jacket.png", "Brown denim pants.png", "Baggy denim pants.png", "baggy denim jacket.png"], styles: "Jeans, denim jackets, skirts, tops and utility-led denim pieces", details: "silhouette, stitching, wash references, pockets, hardware and trim specifications" },
  { slug: "jackets", title: "Jackets", folder: "Jackets", images: ["Womens cropped leather jacket.png", "woemns cropper full arm leather jacket.png", "Suede camel jacket.png", "Suede brown vinatge jacket.png", "pu jacket.png", "Oat suede jacket.png", "Leather puff black jacket.png", "Leather Jacket.png", "Black Puffer jacket.png"], styles: "Puffer, bomber, leather-look, suede-look and cropped jacket directions", details: "shell and lining requests, closures, pockets, quilting, trims and branding" },
  { slug: "activewear-shorts", title: "Sportswear & Activewear", folder: "Activewear & shorts", images: ["Winter active wear.png", "Street style shorts.png", "Street style shorts (2).png", "Saint shorts.png", "Gym Top.png", "gym tanktop.png", "Graphical shorts.png", "activewear compression.png"], styles: "Activewear tops, training sets, gym layers and separate shorts programs", details: "movement needs, fabric direction, seams, waistbands, pockets and artwork" , sections: ["Activewear: tops, tanks, training layers and coordinated sets.", "Shorts: sport, casual and streetwear lengths with buyer-specified waist and pocket details."] },
  { slug: "premium-womenswear", title: "Premium Womenswear", folder: "Premium Womenswear", images: ["wwomens top.png", "womensss Skurit.png", "womens skuirtt.png", "womens shirrt.png", "top.png", "Top womens.png", "Top womens 4.png", "Top womens 2.png", "Top womens  3.png", "squrit 1.png", "short skurit womens.png", "MAxi 2.png", "MAxi 1.png", "Flare Pants.png", "Flare Pants 3.png", "Flare Pants 2.png", "flare pant 5.png", "dress.png", "27.png", "26.png", "25.png", "24.png", "23.png", "22.png", "21.png", "20.png"], styles: "Tops, dresses, skirts, trousers and coordinated womenswear collections", details: "silhouette, drape, fit, construction, finishing and presentation details" },
  { slug: "workwear-uniforms", title: "Kitchen, Workwear & Hospital Wear", folder: "kictchen & Workwear & hospital wear", images: ["workwear uniform.png", "workwear jacket.png", "workwear grey jacket.png", "slevee workwear jacket.png", "Full workwear jacket.png", "Doctor scrub.png", "Doctor scrub 4.png", "Doctor scrub 3.png", "Doctor scrub 2.png", "cheif specail suit.png", "chef coat.png"], styles: "Kitchen uniforms, practical workwear and hospital apparel requests", details: "role-specific garment requirements, fit, pockets, closures, colour coding and branding", sections: ["Kitchen wear: chef coats, kitchen uniforms and role-specific details.", "Workwear: jackets and uniforms designed around the buyer’s practical brief.", "Hospital wear: scrubs and related garments; protection or performance requirements must be specified and agreed separately."] },
  { slug: "loungewear", title: "Loungewear", folder: "Jogger&pants", images: ["X jogger pants.png", "Woemns Floral edittion Jogger pants.png", "Traning jogger pants.png", "Red halloween Jogger pants.png", "LA jogger pants.png", "Halloween jogger pants.png", "Floral jogger pants.png", "Baggy Jogger pants.png", "6 jogger pants.png"], styles: "Lounge sets, matching tops and bottoms, joggers, relaxed bottoms and comfort-led separates", details: "fabric feel, rise, waistband, pockets, fit, matching-set colours and coordinated-label requirements" },
  { slug: "kids", title: "Kids Apparel", href: "/products/kids", image: "/images/Kids.png", styles: "Existing kidswear categories, uniforms, basics and seasonal programs", details: "existing kidswear catalogue and established child-category experience" },
  { slug: "caps", title: "Caps", folder: "Caps", images: ["56.png", "55.png", "54.png", "53.png", "52.png", "51.png", "50.png", "49.png", "48.png", "47.png"], styles: "Six-panel, five-panel, trucker, dad, snapback and fitted cap requests", details: "panels, crown profile, visor shape, closures, embroidery, patches and branded trims", keywords: ["custom caps manufacturer Pakistan", "private label caps", "embroidered caps manufacturer"] },
  { slug: "basic-essentials", title: "Basic Essentials", folder: "Blanks essentails", images: ["46.png", "45.png", "44.png", "43.png", "42.png", "41.png", "40.png", "39.png", "38.png", "37.png", "36.png", "35.png", "34.png"], styles: "Plain tees, tanks, sweat basics, joggers and private-label building blocks", details: "fabric direction, fit, necklines, colour standards and private-label presentation", keywords: ["private label basics manufacturer", "blank apparel manufacturer Pakistan", "custom basic clothing supplier"] },
].map((category) => ({ ...category, href: category.href || `/products/${category.slug}`, gallery: category.images?.map((file) => image(category.folder, file)) || [] }));

const manufacturingLabels = {
  caps: "Custom Cap Manufacturing",
  "basic-essentials": "Custom Basic Essentials Manufacturing",
  hoodies: "Custom Hoodie Manufacturing",
  "polo-shirts": "Custom Polo Shirt Manufacturing",
  "t-shirts": "Custom T-Shirt Manufacturing",
  sweatshirts: "Custom Sweatshirt Manufacturing",
  denim: "Custom Denim Manufacturing",
  jackets: "Custom Jacket Manufacturing",
  "activewear-shorts": "Custom Sportswear & Activewear Manufacturing",
  "premium-womenswear": "Custom Premium Womenswear Manufacturing",
  "workwear-uniforms": "Custom Kitchen, Workwear & Hospital Wear Manufacturing",
  loungewear: "Custom Loungewear Manufacturing",
};

categories.forEach((category) => { category.displayName = manufacturingLabels[category.slug] || category.title; });

export const markets = [
  { slug: "usa", name: "United States", country: "United States", focus: "retail-ready specifications, size grading and clear product information" },
  { slug: "uk", name: "United Kingdom", country: "United Kingdom", focus: "brand presentation, size specifications and buyer-led labelling requirements" },
  { slug: "europe", name: "Europe", country: "Europe", focus: "regional collection planning, materials discussions and documentation to confirm during quotation" },
  { slug: "germany", name: "Germany", country: "Germany", focus: "EU fibre labelling, REACH test requirements, supplier due-diligence questionnaires and delivery to German warehouses" },
  { slug: "canada", name: "Canada", country: "Canada", focus: "seasonal assortment planning, measurements and packaging requirements" },
  { slug: "australia", name: "Australia", country: "Australia", focus: "product specifications, size charts and destination shipping planning" },
  { slug: "france", name: "France", country: "France", focus: "fashion-led product development, finish references and French-market presentation requirements" },
  { slug: "italy", name: "Italy", country: "Italy", focus: "fabric, silhouette and finish details for buyer-led apparel programs" },
];

export const categoryOptions = {
  caps: {
    styles: ["Structured baseball caps", "Unstructured casual caps", "Five-panel and six-panel constructions", "Trucker styles with mesh-back panels", "Flat-peak or curved-peak designs", "Adjustable closure or fitted-size requests"],
    specs: [["Fabric", "Cotton twill, canvas, polyester or fabric-blend requests; mesh for relevant panels."], ["Crown & panels", "Structured or unstructured crown, profile/depth and five- or six-panel construction."], ["Peak & fit", "Flat or curved peak, stitching details, head circumference and crown-depth requirements."], ["Closure & details", "Snap fastening, fabric strap/buckle or hook-and-loop requests; eyelets, sweatband and seam tape."]],
    decoration: "Front, side or back logo placement; flat embroidery, raised-embroidery requests subject to artwork review, printed or woven patches, and contrast stitching.", trims: "Confirm crown profile, peak shape, closure, eyelets, sweatband, internal tape and decoration area before sampling.", packaging: "Internal labels, size identification, hang tags and packing that protects the approved crown and peak shape."
  },
  denim: {
    styles: ["Straight, relaxed, slim or wide-leg jeans", "Denim jackets and overshirts", "Denim shorts and skirts", "Cargo and utility-inspired denim", "Coordinated denim sets", "Patchwork or panelled designs for development review"],
    specs: [["Fabric & weight", "Rigid cotton denim or stretch-denim requests, with buyer-selected GSM or ounces per square yard."], ["Fit", "Rise, waist, hip, thigh, leg opening and garment-length requirements."], ["Colour & construction", "Indigo, black, ecru or other directions; pocket shapes, seams, yokes, loops and reinforcement."], ["Hardware & appearance", "Buttons, rivets, zips and branded-hardware requests; wash reference, fading placement and finish approval."]],
    decoration: "Embroidery, patches, contrast topstitching, suitable print, wash and faded-effect requests. Distressing and raw-edge placement are reviewed on the sample.", trims: "Pocket construction, stitching, yokes, belt loops, buttons, rivets, zips, patches and wash sequencing are reviewed together.", packaging: "Waistband labels, brand patches, size/care labels, hang tags and buyer packing instructions are reviewed with the wash process."
  },
  jackets: {
    styles: ["Bomber jackets", "Track jackets", "Harrington-style jackets", "Lightweight windbreaker-style jackets", "Quilted jackets", "Overshirts and casual utility jackets", "Leather-jacket design references and synthetic-alternative requests"],
    specs: [["Outer fabric", "Cotton twill, denim, polyester, nylon or suitable blend requests."], ["Lining & padding", "Unlined, full or partial lining; fill type, weight and quilting pattern where required."], ["Fit & closure", "Regular, relaxed, oversized or cropped fit; zip, button, snap and storm-flap requests."], ["Pockets & finishing", "Patch, welt, zipped or internal pockets; rib cuffs, adjustable hems, collar, hood and sleeve details."]],
    decoration: "Chest, sleeve and back branding, embroidery, patches, suitable print/transfer applications, contrast panels and stitching are reviewed before assembly.", trims: "Leather Jackets: define silhouette, collar or lapel, front closure, pocket layout, lining, cuffs, hem, hardware finish, branding placement and sample/material approval. Genuine leather is not assumed from an image; requested materials and alternatives are reviewed in the brief. Other jackets: closures, pockets, lining, cuffs, hems, collars, hoods, hardware and decoration access are confirmed in the technical brief.", packaging: "Brand labels, shell/lining composition information, care labels, hang tags and packing suited to jacket structure."
  },
  "premium-womenswear": {
    styles: ["Dresses", "Blouses and shirts", "Tops and camisole-style requests", "Skirts", "Trousers and coordinated sets", "Tailored or occasion-led designs for construction review"],
    specs: [["Fabric direction", "Cotton, linen/blend, viscose/blend, jersey and suitable woven-fabric requests."], ["Surface & composition", "Poplin, twill, crepe or satin constructions where appropriate; actual fibre composition agreed separately."], ["Fit & measurements", "Fitted, relaxed, oversized or buyer-defined silhouette; bust, waist, hip, length and garment measurements."], ["Construction", "Darts, pleats, gathers, panels, facings, lining, buttons, concealed zips, ties or elasticated sections."]],
    decoration: "Placement print, suitable all-over-print requests, embroidery, decorative panels, piping, trim and embellishment requests are reviewed during development.", trims: "Neckline, sleeves, closures, facings, lining, seam finish, hem treatment, trim placement and pressing requirements.", packaging: "Brand/size labels, care/composition labels, hang tags and agreed folding or hanging requirements."
  },
  "workwear-uniforms": {
    styles: ["Kitchen: chef jackets, chef trousers, bib or waist aprons and kitchen uniforms", "Workwear: work shirts, polos, cargo trousers, work jackets, overshirts and non-certified coveralls", "Hospital: scrub tops, scrub trousers/sets, staff tunics and lab-coat-style non-protective garments"],
    specs: [["Intended use", "Kitchen, hospitality, general workwear or non-protective healthcare uniform."], ["Fabric & fit", "Composition, construction, weight, comfort requirements and buyer-approved movement allowance."], ["Pockets & identification", "Pocket position, quantity, dimensions, closures, logo, staff name, role or department."], ["Laundering & performance", "Intended wash process and any specialist requirement are assessed separately before acceptance."]],
    decoration: "Suitable logos, staff names, department identification, patches or print are selected for the fabric and intended laundering process.", trims: "Kitchen: sleeve/cuff, closure, apron-strap and pocket requests. Workwear: pocket layout, reinforcement, closures and belt loops. Hospital: neckline, sleeve, waistband and pocket requests.", packaging: "Brand, size and care labels; garment identification; packing by size, staff allocation or department where agreed."
  },
};

export function getCategory(slug) { return categories.find((item) => item.slug === slug); }
export function getMarket(slug) { return markets.find((item) => item.slug === slug); }
