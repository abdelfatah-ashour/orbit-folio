"use client";

import { useEffect, useRef, useState } from "react";
import { studio } from "../data/projects";

type CopyState = "idle" | "pending" | "copied" | "failed";

const messages: Record<CopyState, string> = {
  idle: "Select the address to copy it to your clipboard.",
  pending: "Copying…",
  copied: "Email address copied to clipboard.",
  failed: `Copying was blocked by the browser. Select ${studio.email} and copy it manually.`,
};

export function ContactSection() {
  const [state, setState] = useState<CopyState>("idle");
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copyEmail() {
    window.clearTimeout(resetTimer.current);
    setState("pending");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(studio.email);
      setState("copied");
      resetTimer.current = window.setTimeout(() => setState("idle"), 4000);
    } catch {
      setState("failed");
    }
  }

  return (
    <section
      id="contact"
      className="section contact"
      aria-labelledby="contact-title"
    >
      <h2 id="contact-title" className="section-title">
        Start a project
      </h2>
      <p className="section-intro">
        Tell us what you’re making, who it’s for and when it needs to ship. We
        reply within two working days.
      </p>

      <button
        type="button"
        className="copy-email"
        data-state={state}
        aria-busy={state === "pending"}
        onClick={copyEmail}
      >
        <span className="copy-email-address">{studio.email}</span>
        <span className="copy-email-hint">
          {state === "copied" ? "Copied" : "Copy"}
        </span>
      </button>
      <p
        role="status"
        className="copy-status"
        data-state={state}
      >
        {messages[state]}
      </p>
      <a className="text-link" href={`mailto:${studio.email}`}>
        Or write from your mail app
      </a>
    </section>
  );
}
