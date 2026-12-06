"use client";

import React from "react";
import { Globe, Headphones, Shield, Timer } from "lucide-react";
import {
  Container,
  GridBackdrop,
  IconTile,
  Reveal,
  Section,
  SectionHeading,
} from "../site/ui";

const features = [
  {
    icon: Globe,
    title: "Multimodal coverage",
    description:
      "Ocean, air, road and rail stitched into one plan, so you are not juggling multiple forwarders per lane.",
  },
  {
    icon: Headphones,
    title: "A real operations desk",
    description:
      "Dedicated coordinators for exceptions: rollovers, customs queries, and rebooking when schedules shift.",
  },
  {
    icon: Shield,
    title: "Compliance first",
    description:
      "Documentation, HS classification support, and insurance options aligned to commodity and country rules.",
  },
  {
    icon: Timer,
    title: "Predictable transit",
    description:
      "Carrier performance tracking and milestone reporting keep finance and warehouse teams aligned on ETA.",
  },
];

const stats = [
  { value: "85+", label: "Countries & territories served" },
  { value: "12k+", label: "TEU ocean volume per year" },
  { value: "96%", label: "On-time milestone hit rate" },
  { value: "4.2k+", label: "Road & intermodal legs per year" },
];

const WhyChooseUs: React.FC = () => (
  <Section tone="dark" id="why" className="relative overflow-hidden">
    <GridBackdrop onDark />
    <Container className="relative">
      <SectionHeading
        onDark
        eyebrow="Why Cargo Pulse"
        title="Built for importers, exporters and project shippers."
        description="International freight is a coordination problem. We invest in experienced operators, clear processes and tools your team can audit, so cargo keeps moving when schedules change."
      />

      <div className="grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.06} className="h-full">
            <div className="h-full bg-charcoal-950 p-8">
              <IconTile icon={f.icon} tone="dark" />
              <h3 className="mt-8 text-lg font-semibold tracking-tight text-white">
                {f.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/55">
                {f.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-y-10 border-t border-white/10 pt-12 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse pr-6">
            <dt className="mt-3 text-sm text-white/50">{s.label}</dt>
            <dd className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-10 text-xs text-white/35">
        Representative program volumes; actual figures vary by lane and contract
        year.
      </p>
    </Container>
  </Section>
);

export default WhyChooseUs;
