import type { Metadata } from "next";
import Link from "next/link";
import { contactEmail, mailto } from "@/data/site";

export const metadata: Metadata = {
  title: "Event terms",
  description: "The risks and liability terms for attending a Salt & Serendipity event.",
};

export default function EventTermsPage() {
  return <>
    <section className="page-head"><div className="shell">
      <h1>Event terms</h1>
      <p>Please read this before you come. By registering for or attending a Salt &amp; Serendipity event, you agree to these terms.</p>
    </div></section>
    <article className="shell story terms">
      <section><h2>You attend at your own risk</h2><p>Our events can involve physical activity, cold water, slippery surfaces, food and drink, and other people. These carry risks, including illness, serious injury, permanent disability, death, and lost or damaged property. You choose to take part, and you accept those risks, whether or not we have listed them here.</p></section>
      <section><h2>We are not liable</h2><p><strong>To the fullest extent the law allows, Salt &amp; Serendipity and its founder, organizers, volunteers, hosts, venues, sponsors and partners are not liable for any injury, illness, death, loss or damage connected to an event, including when it is caused by their ordinary negligence.</strong></p><p>You release them from those claims and agree not to sue them over those claims, for yourself and for your family, heirs and estate.</p></section>
      <section><h2>Cold water</h2><p>Cold water can cause shock, loss of breath or muscle control, hypothermia, heart problems and drowning, even in healthy people. Do not take part if you have been drinking or using drugs. If you are pregnant, or have a heart condition or any other health concern, speak to a doctor first. You can sit it out or get out at any time.</p></section>
      <section><h2>Your responsibility</h2><p>You are responsible for deciding whether you are fit to take part, for following safety instructions, for your own belongings, and for any medical costs. In an emergency, we may call for medical help for you.</p></section>
      <section><h2>What this does not cover</h2><p>These terms do not limit any liability that cannot be limited by law, such as for gross negligence or intentional harm. If one part cannot be enforced, the rest still applies. California law governs these terms. Some events may also ask you to sign a separate waiver.</p></section>
      <section><h2>Questions</h2><p>If you do not agree to these terms, please do not attend. Ask us anything first at <a className="text-link" href={mailto("Event terms question")}>{contactEmail}</a>.</p></section>
    </article>
    <div className="shell terms-end"><p>Last updated December 23, 2026</p><Link className="button" href="/events">See what&rsquo;s on</Link></div>
  </>;
}
