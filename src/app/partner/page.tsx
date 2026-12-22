import type { Metadata } from "next";
import { PartnerForm } from "@/components/PartnerForm";

export const metadata: Metadata = { title: "Partner", description: "Sponsor or host a Salt & Serendipity event in San Francisco." };

export default function PartnerPage() {
  return <>
    <section className="page-hero partners-hero"><div className="shell"><p className="eyebrow">Partner</p><h1>Help make <span className="serif">it happen.</span></h1><p>We are looking for San Francisco sponsors, venues, and brands to help bring good people together.</p></div></section>
    <section className="partners-form-section"><div className="shell partners-form-shell"><div className="partner-form-card">
      <div className="partner-form-intro"><p className="eyebrow">Sponsorship inquiry</p><h2>Tell us the idea.</h2><p>Sponsor an event, offer a space, or suggest something we have not thought of yet.</p></div>
      <PartnerForm />
    </div></div></section>
  </>;
}
