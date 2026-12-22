"use client";

import { FormEvent, useState } from "react";

const partnerEmail = "contact@seaforthstrategies.com";

export function PartnerForm() {
  const [opened, setOpened] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => String(form.get(key) ?? "").trim();
    const subject = `Salt & Serendipity sponsorship: ${value("company") || value("name")}`;
    const body = [
      `Name: ${value("name")}`,
      `Company or brand: ${value("company") || "Not given"}`,
      `Email: ${value("email")}`,
      `Interested in: ${value("interest")}`,
      "",
      value("message"),
    ].join("\r\n");

    window.location.href = `mailto:${partnerEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return <form className="partner-form" onSubmit={submit}>
    <div className="partner-form-grid">
      <label><span>Name</span><input required name="name" autoComplete="name" maxLength={100} /></label>
      <label><span>Email</span><input required name="email" type="email" autoComplete="email" maxLength={200} /></label>
      <label><span>Company or brand</span><input name="company" autoComplete="organization" maxLength={100} /></label>
      <label><span>Interested in</span><select name="interest" defaultValue="Sponsoring an event">
        <option>Sponsoring an event</option>
        <option>Hosting at a venue</option>
        <option>Product or in-kind support</option>
        <option>Something else</option>
      </select></label>
    </div>
    <label><span>What do you have in mind?</span><textarea required name="message" maxLength={1200} /></label>
    <div className="partner-form-footer">
      <p role="status">{opened
        ? <>Your email app should be open with your note ready. Press send there to finish. If nothing opened, email <a className="underline" href={`mailto:${partnerEmail}`}>{partnerEmail}</a>.</>
        : "This opens your email app with everything filled in, ready to send."}</p>
      <button className="button" type="submit">Continue to email</button>
    </div>
  </form>;
}
