import Link from "next/link";
import { CommunityForm } from "@/components/CommunityForm";
import { HeroMedia } from "@/components/HeroMedia";
import { MotionReveal } from "@/components/MotionReveal";

export default function Home() {
  return <>
    <section className="hero cute-hero">
      <HeroMedia />
      <div className="hero-content">
        <MotionReveal><p className="eyebrow">Salt &amp; Serendipity · San Francisco</p></MotionReveal>
        <MotionReveal delay={.08}><h1>Show up.<br /><span className="serif">See what happens.</span></h1></MotionReveal>
        <MotionReveal delay={.16}><p>Meetups and events in San Francisco for good people, low-pressure plans, and the things you only find by being there.</p></MotionReveal>
        <MotionReveal delay={.22} className="hero-actions"><Link className="button button-light" href="/events">Events</Link><Link className="button button-ghost" href="/partner">Partner</Link></MotionReveal>
      </div>
    </section>

    <section className="cute-belief">
      <div className="shell cute-belief-grid">
        <MotionReveal><p className="eyebrow">The club</p><h2>Action first.<br /><span className="serif">Serendipity after.</span></h2></MotionReveal>
        <MotionReveal delay={.08}><p>Salt is the effort. Serendipity is the story that starts because you showed up. We keep it simple: good places, good people, real life.</p></MotionReveal>
      </div>
    </section>

    <section className="cute-feature">
      <div className="shell cute-feature-grid cute-feature-simple">
        <MotionReveal className="cute-feature-note"><p className="eyebrow">Club calendar</p><h2>Plans worth<br /><span className="serif">showing up for.</span></h2></MotionReveal>
        <MotionReveal delay={.08} className="cute-feature-copy"><p className="eyebrow">Next up · Feb 28, 10 AM</p><h2>Cold plunge</h2><p>Our first San Francisco event. Cold water, new people, and a good reason to get out on a Sunday morning. Venue to be announced.</p><Link className="button" href="/events">See the event</Link></MotionReveal>
      </div>
    </section>

    <section className="cute-list" id="join-list">
      <div className="shell cute-list-card">
        <MotionReveal><p className="eyebrow">Join the list</p><h2>Get the next invite.</h2><p>No spam. Just San Francisco events, club updates, and the occasional little nudge to go do something fun.</p></MotionReveal>
        <MotionReveal delay={.08}><CommunityForm /></MotionReveal>
      </div>
    </section>

    <section className="cute-cta">
      <div className="shell"><MotionReveal><p className="eyebrow">Partners</p><h2>Have a cute idea<br /><span className="serif">for the club?</span></h2><p>For venues, brands, creators, founders, and people who know a good thing when they see one.</p><Link className="button button-ghost" href="/partner">Partner with us</Link></MotionReveal></div>
    </section>
  </>;
}
