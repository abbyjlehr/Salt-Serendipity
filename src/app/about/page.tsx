import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JoinSection } from "@/components/JoinSection";

export const metadata: Metadata = { title: "About", description: "Why Salt & Serendipity brings people together around the San Francisco Bay Area." };

export default function AboutPage() {
  return <>
    <section className="page-head"><div className="shell"><h1>Luck likes people <em>who leave the house.</em></h1><p>We are a Bay Area community for people willing to put in the effort and stay open to what comes next.</p></div></section>
    <div className="shell"><div className="wide-image"><Image src="/images/del-mar-dinner.jpg" alt="Friends talking around a long dinner table at dusk" fill loading="eager" sizes="(min-width: 80rem) 76rem, 100vw" /></div></div>
    <article className="shell story">
      <section><h2>Salt</h2><p>Salt is the work. The early mornings, the risks, the missed shots, and the conversations that went nowhere. It is the habit of showing up when nobody is watching.</p></section>
      <section><h2>Serendipity</h2><p>Serendipity is what happens next. Most people call it luck, but the people who find it most often are usually already moving. They took the meeting. They sent the message. They came to the thing.</p></section>
      <section><h2>Why we get together</h2><p>The Bay is full of interesting people who never meet. We make it easier with simple plans, good places, and groups where it is normal to talk to someone new.</p></section>
    </article>
    <section className="section section-tide"><div className="shell">
      <h2 className="center-title">How to be good company</h2>
      <ul className="code"><li><h3>Show up</h3><p>If you say yes, come. The day depends on who is there.</p></li><li><h3>Stay curious</h3><p>Ask about more than what someone does for work.</p></li><li><h3>Bring someone good</h3><p>Know someone who would fit right in? Send them the invite.</p></li></ul>
      <p className="center-action"><Link className="button" href="/events">See what&rsquo;s on</Link></p>
    </div></section>
    <JoinSection />
  </>;
}
