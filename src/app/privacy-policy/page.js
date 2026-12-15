import { PageHero } from "@/components/shared/PageHero";
import { buildBreadcrumbSchema, createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "OSD Apparels Privacy Policy | Business Enquiry Details",
  description:
    "Read how OSD Apparels describes handling enquiry details, quote requests, and business contact information for commercial follow-up and project coordination.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Privacy Policy", path: "/privacy-policy" },
      ])).replace(/</g, "\\u003c") }} />
      <PageHero
        eyebrow="Privacy Policy"
        title="Clear handling expectations for enquiries and business communication."
        text="This page outlines how business enquiry details are handled during quotation and project communication."
      />
      <section className="section">
        <div className="container detail-card">
          <p>OSD Apparels collects only the information required to respond to enquiries, prepare quotes, and support business communication.</p>
          <p>Contact data is handled for commercial follow-up, internal review, and project coordination. Booking links open Cal.com, a third-party scheduling service; review its privacy information before submitting booking details. This page is not a legal final draft and should be reviewed before launch.</p>
          <p>Google Analytics is used to measure site usage.</p>
        </div>
      </section>
    </>
  );
}
