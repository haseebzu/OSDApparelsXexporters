import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { MOQ } from "@/lib/site-config";

// Market-specific compliance notes. Facts checked 2026-12-16; general
// information only, not legal or customs advice.
const content = {
  germany: {
    eyebrow: "Germany compliance",
    title: "What German buyers ask us before ordering",
    intro: `OSD Apparels manufactures in its own factory in Faisalabad, Pakistan, with a minimum of ${MOQ} pieces per style. These are the compliance points German brands and retailers usually raise, and how we handle them.`,
    blocks: [
      {
        title: "REACH chemical restrictions",
        body: (
          <>
            <p>
              Clothing sold in the EU must meet the REACH Annex XVII restrictions, including limits on certain azo dyes
              and formaldehyde. Since 10 October 2026, PFHxA and related substances are also restricted in clothing for
              the general public.
            </p>
            <p>
              Tell us the test package your brand or retailer requires. We confirm laboratory testing for your fabrics,
              colours and trims before bulk production starts. Test results are specific to each order, so we do not
              supply generic reports.
            </p>
          </>
        ),
      },
      {
        title: "Supply-chain due diligence (LkSG)",
        body: (
          <p>
            German companies covered by the Supply Chain Due Diligence Act (LkSG) often send supplier questionnaires. We
            share information about our factory and answer these questionnaires as part of onboarding. The amended EU
            due-diligence directive (CSDDD) is due to apply to very large companies from 2029, and the same information can
            support that process.
          </p>
        ),
      },
      {
        title: "Duty and GSP+",
        body: (
          <p>
            Pakistan currently benefits from the EU&apos;s GSP+ scheme, which removes or reduces duty on many clothing
            tariff lines when the origin rules are met. The scheme is being renewed from 2027 and eligibility is set by
            the EU, so we do not quote a fixed rate: the duty position for your product is confirmed in each quote.
          </p>
        ),
      },
      {
        title: "Labelling",
        body: (
          <p>
            Garments are labelled with fibre composition under EU Regulation 1007/2011, in German for products sold to
            consumers in Germany, plus care labels as you specify. Send your approved label artwork with the sample brief.
          </p>
        ),
      },
      {
        title: "Shipping to Germany",
        body: (
          <p>
            Sea freight from Karachi to Hamburg or Bremerhaven typically takes about 5 to 7 weeks port to port, depending
            on carrier and route. Air freight takes a few days door to door. The exact transit time and the agreed term
            are confirmed in each quote; see our guide to{" "}
            <Link href="/blog/fob-vs-cif-vs-ddp-shipping-terms">FOB, CIF and DDP shipping terms</Link>.
          </p>
        ),
      },
      {
        title: "Certifications",
        body: (
          <p>
            If your order needs certified materials, state the certification in your quote request. See our{" "}
            <Link href="/certifications">certifications and compliance page</Link> for the documentation we can provide.
          </p>
        ),
      },
    ],
  },
};

export function MarketComplianceSection({ marketSlug }) {
  const data = content[marketSlug];
  if (!data) return null;

  return (
    <section className="section">
      <div className="container">
        <SectionIntro eyebrow={data.eyebrow} title={data.title} text={data.intro} />
        <div className="cards-grid">
          {data.blocks.map((block, index) => (
            <Reveal className="detail-card" delay={index * 0.04} key={block.title}>
              <h3>{block.title}</h3>
              {block.body}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
