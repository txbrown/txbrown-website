import React from "react";
import { readFileSync } from "fs";
import { Resend } from "resend";
import { render } from "@react-email/render";
import MonthlyUpdate from "../src/emails/MonthlyUpdate";
import type { NewsletterData } from "../src/emails/types";

// Load .env.local without needing dotenv
try {
  readFileSync(".env.local", "utf-8")
    .split("\n")
    .filter((l) => l && !l.startsWith("#") && l.includes("="))
    .forEach((l) => {
      const [k, ...rest] = l.split("=");
      process.env[k.trim()] ??= rest.join("=").trim();
    });
} catch {
  // .env.local not found — rely on environment variables being set externally
}

const resend = new Resend(process.env.RESEND_API_KEY);

// Edit this each month before sending
const data: NewsletterData = {
  month: "May 2026",
  intro:
    "It's Ricardo here with the monthly Yonko Level update. A big one this month — Midicircuit got a serious overhaul.",
  senderName: "Ricardo",
  highlight: {
    name: "Midicircuit",
    version: "v2.1",
    headline: "New sequencer engine",
    description:
      "Midicircuit's core sequencer has been rebuilt from scratch. It's faster, more stable, and unlocks a bunch of features we couldn't build before.",
    updates: [
      {
        title: "Polyrhythmic steps",
        description:
          "Each track can now run at its own step length independently.",
      },
      {
        title: "MIDI CC automation",
        description: "Draw in per-step CC values for any connected device.",
      },
      {
        title: "Performance improvements",
        description: "50% reduction in latency on older devices.",
      },
    ],
    ctaText: "Try Midicircuit",
    ctaUrl: "https://midicircuit.com",
  },
  otherUpdates: [
    {
      name: "Music — Horizons",
      headline: "Out now",
      description:
        "Horizons is the latest EP — four tracks recorded over the winter. Available on Bandcamp and all streaming platforms.",
      ctaText: "Listen on Bandcamp",
      ctaUrl: "https://txbrown.bandcamp.com",
    },
  ],
  news: [
    {
      text: "Midicircuit is now featured on the App Store front page in the UK.",
    },
  ],
  picks: [
    {
      description:
        "Been listening to Floating Points' Promises non-stop this month.",
      linkText: "Listen",
      linkUrl: "https://open.spotify.com",
    },
  ],
};

// Send to a single address for testing, or a list for the full send
const TO = process.argv[2] ?? "ricardo@yonkolevel.com";

async function main() {
  const html = await render(<MonthlyUpdate {...data} />);

  const { data: result, error } = await resend.emails.send({
    from: "Yonko Level <newsletter@yonkolevel.com>",
    to: [TO],
    subject: `Yonko Level — ${data.month} Update`,
    html,
  });

  if (error) {
    console.error("Failed to send:", error);
    process.exit(1);
  }

  console.log(`Sent! ID: ${result?.id}`);
}

main();
