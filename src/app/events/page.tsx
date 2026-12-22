import type { Metadata } from "next";
import Link from "next/link";
import { MotionReveal } from "@/components/MotionReveal";

const events = [
  {
    title: "Cold Plunge",
    titleLines: ["Cold", "Plunge"],
    label: "Our first San Francisco event",
    description: "Start your Sunday with cold water and new people. It is hard to stay strangers after that.",
    details: ["Sun, Feb 28, 2027", "10 AM", "San Francisco, CA", "Venue TBD"],
  },
];

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming Salt & Serendipity meetups in San Francisco, starting with a cold plunge on February 28, 2027.",
};

export default function EventsPage() {
  return <>
    <section className="event-drop-hero">
      <div className="event-drop-shell event-drop-shell-stack">
        <MotionReveal className="event-drop-intro" delay={0.04}>
          <p className="eyebrow">San Francisco</p>
          <h1>Upcoming<br /><span>Events</span></h1>
          <p>Meetups for good people, real conversation, and the kind of chance connection that only happens when you show up.</p>
        </MotionReveal>

        <div className={`event-drop-grid${events.length === 1 ? " event-drop-grid-single" : ""}`} aria-label="Upcoming events">
          {events.map((event, index) => (
            <MotionReveal className="event-drop-copy event-drop-card" key={event.title} delay={0.1 + index * 0.08}>
              <p className="eyebrow">{event.label}</p>
              <h2>{event.titleLines[0]}<br /><span>{event.titleLines[1]}</span></h2>
              <p className="event-drop-lede">{event.description}</p>

              <div className="event-drop-details" aria-label={`${event.title} event details`}>
                {event.details.map((detail) => <span key={detail}>{detail}</span>)}
              </div>

              <Link href="/#join-list" className="event-drop-button">Get the details first</Link>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>

    <section className="event-drop-note">
      <div className="shell">
        <MotionReveal className="event-drop-note-grid">
          <div>
            <p className="eyebrow">The vibe</p>
            <h2>A lighter way to meet.</h2>
          </div>
          <p>Come by for relaxed gatherings with people who are open to conversation, collaboration, and the small surprises that happen when the room feels right.</p>
        </MotionReveal>
      </div>
    </section>
  </>;
}
