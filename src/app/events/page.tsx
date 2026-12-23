import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JoinSection } from "@/components/JoinSection";
import { eventDate, getUpcomingEvents } from "@/data/events";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming Salt & Serendipity events and meetups around the San Francisco Bay Area.",
};

export default function EventsPage() {
  const events = getUpcomingEvents();

  return <>
    <section className="page-head"><div className="shell"><h1>What&rsquo;s on</h1><p>Come alone or bring someone good. Most people will be meeting for the first time.</p></div></section>

    <div className="shell event-list">
      {events.length === 0 && <div className="event-empty"><h2>The next one is being planned</h2><p>Join the list below and you will hear about it first.</p></div>}
      {events.map((event) => {
        const date = eventDate(event);
        return <article className="event" id={event.slug} key={event.slug}>
          <div className="event-image"><Image src={event.image.src} alt={event.image.alt} fill sizes="(min-width: 60rem) 40vw, 100vw" loading="eager" /></div>
          <div className="event-copy">
            <p className="ticket-tag">{event.tag}</p>
            <h2>{event.title}</h2>
            <p className="event-lede">{event.description}</p>
            <dl>
              <div><dt>When</dt><dd><time dateTime={event.startsAt}>{date.full}<br />{date.time}</time></dd></div>
              <div><dt>Where</dt><dd>{event.city}<br />{event.venue ?? "Venue TBD"}</dd></div>
              <div><dt>Tickets</dt><dd>{event.ticketUrl ? "On sale now" : "Coming soon"}</dd></div>
              <div><dt>Bring</dt><dd>{event.bring.join(", ")}</dd></div>
            </dl>
            {event.ticketUrl
              ? <a className="button" href={event.ticketUrl} target="_blank" rel="noreferrer">Get your ticket</a>
              : <Link className="button" href="#join">Hear when tickets open</Link>}
            <p className="liability"><strong>You attend at your own risk.</strong> Salt &amp; Serendipity is not liable for injury, illness, loss or damage, to the fullest extent the law allows. By registering or attending, you agree to our <Link className="text-link" href="/event-terms">event terms</Link>.</p>
            {event.note && <p className="form-note">{event.note}</p>}
          </div>
        </article>;
      })}
    </div>

    <JoinSection />
  </>;
}
