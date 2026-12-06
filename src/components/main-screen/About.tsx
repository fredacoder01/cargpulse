"use client";

import Image from "next/image";
import { ArrowRight, Check, Mail } from "lucide-react";
import {
  ButtonLink,
  Container,
  Reveal,
  Section,
  SectionHeading,
} from "../site/ui";
import { SITE_EMAIL } from "@/lib/site-content";
import { SITE_IMAGES } from "@/lib/services-catalog";

const points = [
  "Carriers, documents and milestones aligned before cargo moves",
  "One accountable coordinator from origin to consignee",
  "Live status updates you can share with finance and operations",
];

const About: React.FC = () => (
  <Section tone="canvas" id="about">
    <Container>
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src={SITE_IMAGES.forklift}
                alt="Warehouse team moving palletised cargo"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 right-6 rounded-2xl border border-line bg-white px-6 py-5 sm:right-10">
              <p className="text-3xl font-semibold tracking-tight text-ink">
                25+ yrs
              </p>
              <p className="mt-1 text-sm text-mute">
                combined leadership in freight
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            className="!mb-0"
            eyebrow="About us"
            title="Freight forwarding built for international trade."
            description="Cargo Pulse plans and executes multimodal cargo moves for businesses that import and export across borders. We align carriers, documentation and milestones so your goods clear customs and reach consignees with predictable handoffs, not surprises."
          />
          <Reveal delay={0.1}>
            <ul className="mt-8 space-y-4">
              {points.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 text-[15px] text-ink"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-charcoal-700 text-white">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="group flex items-center gap-3"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-charcoal-700 ring-1 ring-line">
                  <Mail className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </span>
                <span>
                  <span className="block text-sm text-mute">
                    Talk to our team
                  </span>
                  <span className="block font-medium text-ink group-hover:underline">
                    {SITE_EMAIL}
                  </span>
                </span>
              </a>
              <ButtonLink href="/contact" variant="dark">
                Contact commercial team
                <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </Container>
  </Section>
);

export default About;
