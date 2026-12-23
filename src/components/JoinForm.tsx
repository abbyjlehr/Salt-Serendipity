"use client";

import { FormEvent, useState } from "react";
import { contactEmail, mailto } from "@/data/site";

type State = { status: "idle" | "loading" | "sent" } | { status: "error"; message: string } | { status: "email"; href: string };

export function JoinForm() {
  const [state, setState] = useState<State>({ status: "idle" });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    setState({ status: "loading" });
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok) return setState({ status: "sent" });
      if (result.code === "list_not_connected") {
        return setState({ status: "email", href: mailto("Add me to the Salt & Serendipity list", `Hi! Please add me to the list.\r\n\r\nName: ${name}\r\nEmail: ${email}`) });
      }
      setState({ status: "error", message: result.error ?? "Something went wrong. Please try again." });
    } catch {
      setState({ status: "error", message: "We could not connect. Please check your connection and try again." });
    }
  }

  if (state.status === "sent") return <p className="form-done" role="status">You&rsquo;re on the list. See you out there.</p>;
  if (state.status === "email") return <div className="form-done" role="status">
    <p>One more step.</p>
    <p className="form-done-copy">Send us this quick email and we will add you ourselves.</p>
    <a className="button button-accent" href={state.href}>Open the email</a>
    <p className="form-note">Or write to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
  </div>;

  return <form className="join-form" onSubmit={submit}>
    <label><span>First name</span><input required name="name" autoComplete="given-name" maxLength={100} /></label>
    <label><span>Email</span><input required name="email" type="email" autoComplete="email" maxLength={200} /></label>
    <button className="button button-accent" disabled={state.status === "loading"}>{state.status === "loading" ? "Joining..." : "Join the list"}</button>
    <p className="form-note" role="status">{state.status === "error" ? state.message : "New events only. No spam."}</p>
  </form>;
}
