"use client";

import React from "react";
import { Container, Section, SectionHeading } from "../site/ui";

const features = [
  {
    title: "Every mode in one plan",
    description:
      "Ocean, air, road and rail booked together, so you are not juggling a separate forwarder for each leg.",
  },
  {
    title: "People who pick up the phone",
    description:
      "A named coordinator handles exceptions: rolled bookings, customs queries and rebooking when schedules shift.",
  },
  {
    title: "Paperwork checked before cargo moves",
    description:
      "Commercial documents, HS classification and insurance options are lined up against the rules for your commodity and destination.",
  },
  {
    title: "ETAs your team can plan around",
    description:
      "Milestone updates go to the people who need them, so finance and the warehouse work from the same arrival date.",
  },
];

const WhyChooseUs: React.FC = () => (
  <Section tone="dark" id="why">
    <Container>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <SectionHeading
          onDark
          className="!mb-0 lg:col-span-5"
          title="Why shippers stay with Cargo Pulse."
          description="International freight is mostly coordination. We put experienced operators and clear processes behind every booking, so cargo keeps moving when plans change."
        />

        <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
          {features.map((f) => (
            <div key={f.title} className="border-t border-white/15 pt-6">
              <dt className="text-lg font-semibold tracking-tight text-white">{f.title}</dt>
              <dd className="mt-3 text-[15px] leading-relaxed text-white/65">{f.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Container>
  </Section>
);

export default WhyChooseUs;
