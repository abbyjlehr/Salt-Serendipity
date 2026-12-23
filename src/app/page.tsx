import Image from "next/image";
import Link from "next/link";
import { JoinSection } from "@/components/JoinSection";
import { Wave } from "@/components/Wave";
import { eventDate, getUpcomingEvents } from "@/data/events";

export const revalidate = 3600;

const ideas = [
  { title: "Walks before work", copy: "Fresh air, strong coffee, and a few good ideas before the inbox wakes up." },
  { title: "Small dinners", copy: "One table, interesting people, and conversations that go somewhere." },
  { title: "Working sessions", copy: "Bring the project you keep putting off and get it moving next to other people." },
  { title: "Sunset drinks", copy: "Low pressure, good light, and someone you would not have met otherwise." },
];

export default function Home() {
  const [next] = getUpcomingEvents();
  const date = next && eventDate(next);

  return <>
    <section className="hero">
      <Image src="/images/bay-hero.jpg" alt="Friends walking toward the water at sunrise with the Golden Gate Bridge behind them" fill preload sizes="100vw" />
      <div className="shell hero-copy">
        <h1>Show up. <em>See what happens.</em></h1>
        <p>Salt &amp; Serendipity is a Bay Area community that gets people together in real life, for cold plunges, meetups, and plans you will be glad you said yes to.</p>
        <div className="actions"><Link className="button button-light" href="/events">See what&rsquo;s on</Link><Link className="button button-outline" href="#join">Join the list</Link></div>
      </div>
    </section>

    {next && date && <section className="next-event" aria-labelledby="next-event-title">
      <Link href={`/events#${next.slug}`} className="shell ticket">
        <span className="ticket-date"><span>{date.month}</span><strong>{date.day}</strong><span>{date.weekday}</span></span>
        <span className="ticket-body"><span className="ticket-tag">{next.tag}</span><h2 id="next-event-title">{next.title}</h2><span>{next.summary}</span></span>
        <span className="ticket-meta"><span>{date.time}</span><span>{next.city}</span><span>{next.venue ?? "Venue to be announced"}</span><b>Event details</b></span>
      </Link>
    </section>}

    <section className="section">
      <div className="shell belief">
        <Wave />
        <h2>Salt is the effort. <em>Serendipity is what happens because of it.</em></h2>
        <p>You cannot plan a chance meeting. You can put yourself somewhere it is more likely to happen. That is all we do: pick a good spot, invite good people, and leave room for the rest.</p>
        <Link className="text-link" href="/about">Read our story</Link>
      </div>
    </section>

    <section className="section section-tide">
      <div className="shell ideas">
        <div className="ideas-intro"><h2>More we want to do around the Bay</h2><p>These are on our wish list. Dates go to the email list as soon as they are set.</p></div>
        <ul>{ideas.map((idea) => <li key={idea.title}><h3>{idea.title}</h3><p>{idea.copy}</p></li>)}</ul>
      </div>
    </section>

    <JoinSection />

    <section className="section">
      <div className="shell partner-cta"><h2>Have a space, a brand, or an idea?</h2><p>We are looking for Bay Area venues and sponsors to help make these happen.</p><Link className="button" href="/partner">Partner with us</Link></div>
    </section>
  </>;
}
