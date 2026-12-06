"use client";

import React from "react";
import Image from "next/image";
import { Container, Reveal, Section, SectionHeading } from "../site/ui";
import { SITE_IMAGES } from "@/lib/services-catalog";

const sectors = [
    {
        title: "Retail & e-commerce",
        description: "Seasonal peaks, store replenishment and cross-border parcels.",
        image: SITE_IMAGES.parcels,
    },
    {
        title: "Industrial & energy",
        description: "Machinery, spare parts and heavy-lift project cargo.",
        image: SITE_IMAGES.projectSite,
    },
    {
        title: "Food, agri & healthcare",
        description: "Temperature-sensitive and regulated goods, handled to spec.",
        image: SITE_IMAGES.distribution,
    },
];

const partners = [
    "Harborline Retail",
    "Veltex Industrial",
    "Nordic Components",
    "Pacific Agri Foods",
    "Sterling MedTech",
    "Crescent Energy",
];

const Partners: React.FC = () => (
    <Section tone="white" id="partners">
        <Container>
            <SectionHeading
                eyebrow="Industries"
                title="Sectors we move cargo for."
                description="Retail, industrial, food, healthcare and energy shippers across the major trade corridors."
            />
            <div className="grid gap-5 md:grid-cols-3">
                {sectors.map((s, i) => (
                    <Reveal key={s.title} delay={i * 0.06}>
                        <figure className="group relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[4/3] md:aspect-[3/4]">
                            <Image
                                src={s.image}
                                alt=""
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-charcoal-950/10 to-transparent" aria-hidden />
                            <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                                <p className="text-lg font-semibold tracking-tight">{s.title}</p>
                                <p className="mt-1 text-sm text-white/70">{s.description}</p>
                            </figcaption>
                        </figure>
                    </Reveal>
                ))}
            </div>

            <div className="mt-16 border-t border-line pt-10">
                <p className="text-center text-sm text-mute">Representative relationships</p>
                <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6" aria-label="Representative clients">
                    {partners.map((p) => (
                        <li key={p} className="text-center text-[15px] font-semibold tracking-tight text-faint">
                            {p}
                        </li>
                    ))}
                </ul>
                <p className="mt-6 text-center text-xs text-faint">
                    Names shown are illustrative examples for marketing purposes.
                </p>
            </div>
        </Container>
    </Section>
);

export default Partners;
