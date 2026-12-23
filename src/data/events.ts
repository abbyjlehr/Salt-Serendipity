export type ClubEvent = {
  slug: string;
  title: string;
  /** Start and end in ISO format with the Bay Area offset (-08:00 in winter, -07:00 in summer). */
  startsAt: string;
  endsAt: string;
  /** Leave false until the finish time is announced. endsAt still decides when the event drops off the site. */
  showEndTime: boolean;
  city: string;
  venue: string | null;
  /** Paste the Luma event link here when tickets go on sale. */
  ticketUrl: string | null;
  tag: string;
  summary: string;
  description: string;
  bring: string[];
  note?: string;
  image: { src: string; alt: string };
};

/** Add new events here. The home and events pages update themselves, and past events disappear. */
const events: ClubEvent[] = [
  {
    slug: "cold-plunge",
    title: "Cold Plunge",
    startsAt: "2027-02-28T10:00:00-08:00",
    endsAt: "2027-02-28T13:00:00-08:00",
    showEndTime: false,
    city: "San Francisco",
    venue: null,
    ticketUrl: null,
    tag: "Our first Bay Area event",
    summary: "Cold water, new people, and a very good reason to get out on a Sunday morning.",
    description: "Come take the plunge with us. You do not need to know anyone, and you do not need to have done it before. It is hard to stay strangers after that.",
    bring: ["Swimsuit", "towel", "warm layers for after"],
    note: "Cold water is not for everyone. If you have a heart condition or any other health concern, check with your doctor first.",
    image: { src: "/images/cold-plunge.jpg", alt: "" },
  },
];

const timeZone = "America/Los_Angeles";
const format = (iso: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { timeZone, ...options }).format(new Date(iso));

export function getUpcomingEvents(now = new Date()) {
  return events
    .filter((event) => new Date(event.endsAt) > now)
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
}

export function eventDate(event: ClubEvent) {
  const time = (iso: string) => format(iso, { hour: "numeric", minute: "2-digit" }).replace(":00", "");
  return {
    month: format(event.startsAt, { month: "short" }),
    day: format(event.startsAt, { day: "numeric" }),
    weekday: format(event.startsAt, { weekday: "long" }),
    full: format(event.startsAt, { weekday: "long", month: "long", day: "numeric", year: "numeric" }),
    time: event.showEndTime ? `${time(event.startsAt)} to ${time(event.endsAt)}` : time(event.startsAt),
  };
}
