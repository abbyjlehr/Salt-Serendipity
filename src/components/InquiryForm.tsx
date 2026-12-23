"use client";

import { FormEvent, useState } from "react";
import { contactEmail, mailto } from "@/data/site";

export function InquiryForm({ subject, topics, askCompany = false, messageLabel }: { subject: string; topics: string[]; askCompany?: boolean; messageLabel: string }) {
  const [href, setHref] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => String(form.get(key) ?? "").trim();
    const link = mailto(`${subject}: ${value("company") || value("name")}`, [
      `Name: ${value("name")}`,
      ...(askCompany ? [`Company or brand: ${value("company") || "Not given"}`] : []),
      `Email: ${value("email")}`,
      `About: ${value("topic")}`,
      "",
      value("message").replace(/\r?\n/g, "\r\n"),
    ].join("\r\n"));
    setHref(link);
    window.location.href = link;
  }

  return <form className="inquiry-form" onSubmit={submit}>
    <label><span>Name</span><input required name="name" autoComplete="name" maxLength={100} /></label>
    <label><span>Email</span><input required name="email" type="email" autoComplete="email" maxLength={200} /></label>
    {askCompany && <label><span>Company or brand <em>(optional)</em></span><input name="company" autoComplete="organization" maxLength={100} /></label>}
    <label className={askCompany ? undefined : "wide"}><span>What is it about?</span><select name="topic">{topics.map((topic) => <option key={topic}>{topic}</option>)}</select></label>
    <label className="wide"><span>{messageLabel}</span><textarea required name="message" rows={6} maxLength={1200} /></label>
    <div className="wide form-end">
      <button className="button" type="submit">Continue to email</button>
      <p className="form-note" role="status">{href
        ? <>Your email app should be open with your note ready. Press send there to finish. Nothing opened? <a href={href}>Try again</a> or write to {contactEmail}.</>
        : "This opens your email app with everything filled in, ready to send."}</p>
    </div>
  </form>;
}
