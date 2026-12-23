import type { Metadata } from "next";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { contactEmail } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with Salt & Serendipity in the San Francisco Bay Area." };

export default function ContactPage() {
  return <section className="page-form"><div className="shell page-form-grid">
    <div className="page-form-copy">
      <h1>Say <em>hello.</em></h1>
      <p>Questions about an event, an idea for the next one, or someone we should meet. We would love to hear it.</p>
      <p>Prefer to write directly? <a className="text-link" href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
      <p>Want to sponsor or host? <Link className="text-link" href="/partner">Go to the partner page</Link></p>
    </div>
    <InquiryForm subject="Salt & Serendipity" messageLabel="Your message" topics={["A question about an event", "An event idea", "Something else"]} />
  </div></section>;
}
