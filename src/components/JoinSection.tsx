import { JoinForm } from "./JoinForm";

export function JoinSection() {
  return <section className="join" id="join">
    <div className="shell join-grid">
      <div><h2>Get the next invite</h2><p>Venues, times and new plans go to the list first.</p></div>
      <JoinForm />
    </div>
  </section>;
}
