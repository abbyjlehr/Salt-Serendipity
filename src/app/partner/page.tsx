import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = { title: "Partner", description: "Sponsor or host a Salt & Serendipity event in the San Francisco Bay Area." };

export default function PartnerPage() {
  return <section className="page-form"><div className="shell page-form-grid">
    <div className="page-form-copy">
      <h1>Help us <em>make it happen.</em></h1>
      <p>We are just getting started in the Bay Area, and the right partners will shape what this becomes.</p>
      <ul><li><h2>Sponsor an event</h2><p>Help cover the costs and meet the people who come.</p></li><li><h2>Offer a space</h2><p>We need a venue for our first cold plunge, and more after that.</p></li><li><h2>Share a product</h2><p>Coffee, towels, snacks. Things people will actually use on the day.</p></li></ul>
    </div>
    <InquiryForm subject="Salt & Serendipity sponsorship" askCompany messageLabel="What do you have in mind?" topics={["Sponsoring an event", "Offering a venue", "Sharing a product", "Something else"]} />
  </div></section>;
}
