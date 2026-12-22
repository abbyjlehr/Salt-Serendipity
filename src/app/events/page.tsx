import type { Metadata } from "next";
import Script from "next/script";
import { MotionReveal } from "@/components/MotionReveal";

const events = [
  {
    title: "Beach & Brainstorm",
    titleLines: ["Beach &", "Brainstorm"],
    label: "Limited to 35 guests",
    description: "Come with an idea, a problem, or something you are working through. Leave with new perspectives, useful introductions, and people you probably would not have met otherwise.",
    details: ["Oct 3, 2026", "2-5 PM", "Moonlight State Beach", "Encinitas, CA", "Approval required"],
    href: "https://luma.com/event/evt-OpbQUFayugU1hjL",
    lumaEventId: "evt-OpbQUFayugU1hjL",
  },
  {
    title: "Happy Hour",
    titleLines: ["Happy", "Hour"],
    label: "Free to attend",
    description: "A curated happy hour for founders, creatives, professionals, business owners, and interesting people across San Diego. Come for a drink, meet someone working on something completely different, and let the right conversations happen.",
    details: ["Oct 15, 2026", "4-6 PM", "333 Pacific", "Oceanside, CA", "Approval required"],
    href: "https://luma.com/event/evt-1c0WNQUhLyCNkkZ",
    lumaEventId: "evt-1c0WNQUhLyCNkkZ",
  },
];

export const metadata: Metadata = {
  title: "Events | Salt & Serendipity",
  description: "Upcoming Salt & Serendipity gatherings, including Happy Hour and Beach & Brainstorm.",
};

export default function EventsPage() {
  return <>
    <Script id="luma-checkout" src="https://embed.lu.ma/checkout-button.js" strategy="afterInteractive" />

    <section className="event-drop-hero">
      <div className="event-drop-shell event-drop-shell-stack">
        <MotionReveal className="event-drop-intro" delay={0.04}>
          <p className="eyebrow">Salt &amp; Serendipity</p>
          <h1>Upcoming<br /><span>Events</span></h1>
          <p>Two small gatherings for good people, real conversation, and the kind of chance connection that only happens when you show up.</p>
        </MotionReveal>

        <div className="event-drop-grid" aria-label="Upcoming events">
          {events.map((event, index) => (
            <MotionReveal className="event-drop-copy event-drop-card" key={event.lumaEventId} delay={0.1 + index * 0.08}>
              <p className="eyebrow">{event.label}</p>
              <h2>{event.titleLines[0]}<br /><span>{event.titleLines[1]}</span></h2>
              <p className="event-drop-lede">{event.description}</p>

              <div className="event-drop-details" aria-label={`${event.title} event details`}>
                {event.details.map((detail) => <span key={detail}>{detail}</span>)}
              </div>

              <a
                href={event.href}
                className="luma-checkout--button event-drop-button"
                data-luma-action="checkout"
                data-luma-event-id={event.lumaEventId}
              >
                Register for Event
              </a>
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

