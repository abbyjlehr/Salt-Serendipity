import Link from "next/link";

export default function NotFound() {
  return <section className="page-head not-found"><div className="shell"><h1>Wrong turn. <em>Maybe a good one.</em></h1><p>This page does not exist, but there is something on the calendar.</p><Link className="button" href="/events">See what&rsquo;s on</Link></div></section>;
}
