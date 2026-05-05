import React from "react";
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
  Row,
  Column,
  Hr,
  Tailwind,
} from "@react-email/components";
import type { NewsletterData } from "./types";

const config = {
  theme: {
    extend: {
      colors: {
        brand: "#8B4513",
        "brand-light": "#D2B48C",
        "brand-muted": "#A0845C",
        ink: "#111111",
        muted: "#888888",
        surface: "#f7f5f2",
        "hero-bg": "#0f0e0d",
        "hero-fg": "#f5f4f2",
        "hero-muted": "#a09088",
        "badge-bg": "#2a2622",
        border: "#e8e8e8",
      },
      fontFamily: {
        sans: ["Arial", "'Helvetica Neue'", "Helvetica", "sans-serif"],
        serif: ["Georgia", "'Times New Roman'", "serif"],
      },
    },
  },
};

export default function MonthlyUpdate({
  month = "May 2026",
  intro = "It's Ricardo here with the monthly Yonko Level update.",
  senderName = "Ricardo",
  highlight,
  otherUpdates = [],
  news = [],
  picks = [],
}: NewsletterData) {
  return (
    <Html lang="en">
      <Head />
      <Preview>Yonko Level — {month} update</Preview>
      <Tailwind config={config}>
        <Body className="bg-white m-0 p-0">
          <Container className="max-w-[600px] mx-auto">

            {/* ── HEADER ── */}
            <Section className="bg-hero-bg px-10 py-6">
              <Row>
                <Column>
                  <Link
                    href="https://yonkolevel.com"
                    className="text-brand-light font-sans text-lg font-bold tracking-widest uppercase no-underline"
                  >
                    Yonko Level
                  </Link>
                </Column>
                <Column className="text-right">
                  <Text className="text-hero-muted font-sans text-[11px] tracking-widest uppercase m-0">
                    {month}
                  </Text>
                </Column>
              </Row>
            </Section>

            {/* ── INTRO ── */}
            <Section className="px-10 pt-10 pb-8">
              <Text className="font-serif text-base text-ink leading-relaxed m-0 mb-3">
                Hey,
              </Text>
              <Text className="font-serif text-base text-ink leading-relaxed m-0">
                {intro}
              </Text>
            </Section>

            {/* ── HIGHLIGHT HERO IMAGE ── */}
            {highlight.imageUrl ? (
              <Section className="p-0">
                <Img
                  src={highlight.imageUrl}
                  alt={highlight.name}
                  width="600"
                  className="block w-full"
                />
              </Section>
            ) : null}

            {/* ── HIGHLIGHT HERO TEXT ── */}
            <Section className="bg-hero-bg px-10 pt-10 pb-12">
              {highlight.version && (
                <Text className="inline-block font-sans text-[11px] text-brand-light bg-badge-bg px-3 py-1 tracking-widest uppercase m-0 mb-5 rounded-sm">
                  {highlight.version}
                </Text>
              )}
              <Heading
                as="h1"
                className="font-sans text-5xl font-black text-hero-fg tracking-tight leading-none m-0 uppercase"
              >
                {highlight.headline}
              </Heading>
            </Section>

            {/* ── HIGHLIGHT BODY ── */}
            <Section className="px-10 py-10">
              <Heading
                as="h2"
                className="font-sans text-2xl font-bold text-ink tracking-tight m-0 mb-4"
              >
                {highlight.name}
              </Heading>
              <Text className="font-serif text-base text-ink leading-[1.75] m-0 mb-5">
                {highlight.description}
              </Text>

              {highlight.updates && highlight.updates.length > 0 && (
                <>
                  <Text className="font-serif text-base text-ink leading-[1.75] m-0 mb-3">
                    This month:
                  </Text>
                  {highlight.updates.map((u, i) => (
                    <Text
                      key={i}
                      className="font-serif text-[15px] text-ink leading-[1.7] m-0 mb-2"
                    >
                      <span className="font-bold">· {u.title}:</span>{" "}
                      {u.description}
                    </Text>
                  ))}
                </>
              )}

              {highlight.ctaUrl && highlight.ctaText && (
                <Button
                  href={highlight.ctaUrl}
                  className="bg-brand text-white font-sans text-[13px] font-semibold tracking-widest uppercase px-6 py-3 mt-5 no-underline inline-block"
                >
                  {highlight.ctaText} →
                </Button>
              )}
            </Section>

            {/* ── OTHER PRODUCT SECTIONS ── */}
            {otherUpdates.map((product, i) => (
              <React.Fragment key={i}>
                <Hr className="border-border mx-10 my-0" />

                {product.imageUrl ? (
                  <Section className="p-0">
                    <Img
                      src={product.imageUrl}
                      alt={product.name}
                      width="600"
                      className="block w-full"
                    />
                  </Section>
                ) : null}

                <Section className="px-10 py-10">
                  <Heading
                    as="h2"
                    className="font-sans text-2xl font-bold text-ink tracking-tight m-0 mb-4"
                  >
                    {product.name}
                  </Heading>
                  <Text className="font-serif text-base text-ink leading-[1.75] m-0 mb-4">
                    {product.description}
                  </Text>

                  {product.updates?.map((u, j) => (
                    <Text
                      key={j}
                      className="font-serif text-[15px] text-ink leading-[1.7] m-0 mb-2"
                    >
                      <span className="font-bold">· {u.title}:</span>{" "}
                      {u.description}
                    </Text>
                  ))}

                  {product.ctaUrl && product.ctaText && (
                    <Link
                      href={product.ctaUrl}
                      className="text-brand font-sans text-[13px] font-semibold tracking-wide no-underline inline-block mt-2"
                    >
                      {product.ctaText} →
                    </Link>
                  )}
                </Section>
              </React.Fragment>
            ))}

            {/* ── IN OTHER NEWS ── */}
            {news.length > 0 && (
              <Section className="bg-surface px-10 py-9">
                <Heading
                  as="h2"
                  className="font-sans text-[13px] font-bold text-ink uppercase tracking-widest m-0 mb-5"
                >
                  In Other News
                </Heading>
                {news.map((item, i) => (
                  <Text
                    key={i}
                    className="font-serif text-[15px] text-ink leading-[1.7] m-0 mb-2"
                  >
                    · {item.text}
                    {item.linkText && item.linkUrl && (
                      <>
                        {" "}
                        <Link
                          href={item.linkUrl}
                          className="text-brand no-underline"
                        >
                          {item.linkText}
                        </Link>
                      </>
                    )}
                  </Text>
                ))}
              </Section>
            )}

            {/* ── PICKS ── */}
            {picks.length > 0 && (
              <>
                <Hr className="border-border mx-10 my-0" />
                <Section className="px-10 py-9">
                  <Heading
                    as="h2"
                    className="font-sans text-[13px] font-bold text-ink uppercase tracking-widest m-0 mb-1"
                  >
                    What I&apos;ve Been Into
                  </Heading>
                  <Text className="font-serif text-sm text-muted italic m-0 mb-5">
                    A few things worth sharing this month.
                  </Text>
                  {picks.map((pick, i) => (
                    <Text
                      key={i}
                      className="font-serif text-[15px] text-ink leading-[1.7] m-0 mb-3"
                    >
                      · {pick.description}
                      {pick.linkText && pick.linkUrl && (
                        <>
                          {" "}
                          <Link
                            href={pick.linkUrl}
                            className="text-brand no-underline"
                          >
                            {pick.linkText}
                          </Link>
                        </>
                      )}
                    </Text>
                  ))}
                </Section>
              </>
            )}

            {/* ── SIGN-OFF ── */}
            <Hr className="border-border mx-10 my-0" />
            <Section className="px-10 py-9">
              <Text className="font-serif text-base text-ink leading-[1.75] m-0 mb-6">
                That&apos;s it for {month}. See you next month.
              </Text>
              <Text className="font-serif text-base text-ink italic m-0">
                — {senderName}
              </Text>
            </Section>

            {/* ── FOOTER ── */}
            <Section className="bg-hero-bg px-10 py-6 text-center">
              <Text className="font-sans text-[11px] text-[#666] uppercase tracking-widest m-0 mb-2">
                Yonko Level
              </Text>
              <Link
                href="{{unsubscribe_url}}"
                className="font-sans text-[11px] text-[#555] underline"
              >
                Unsubscribe
              </Link>
            </Section>

          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

MonthlyUpdate.PreviewProps = {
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
        description: "Each track can now run at its own step length independently.",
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
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=300&fit=crop&q=80",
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
    { text: "Midicircuit is now featured on the App Store front page in the UK." },
    {
      text: "Appeared on the Splice blog talking about the sequencer rebuild.",
      linkText: "Read it here",
      linkUrl: "https://splice.com",
    },
  ],
  picks: [
    {
      description: "Been listening to Floating Points' Promises non-stop this month.",
      linkText: "Listen",
      linkUrl: "https://open.spotify.com",
    },
    { description: "Picked up a Roland SP-404 MK2. Changed how I work completely." },
  ],
} satisfies NewsletterData;
