"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plane, Ship, Train, Truck } from "lucide-react";
import { Container, Reveal, Section, SectionHeading } from "../site/ui";
import { SITE_IMAGES } from "@/lib/services-catalog";

const modes = [
    {
        title: "Ocean freight",
        description: "FCL and LCL programs with carrier allocation, documentation, and port-to-door options.",
        href: "/services/ocean-freight",
        image: SITE_IMAGES.containerShip,
        icon: Ship,
    },
    {
        title: "Air freight",
        description: "Express and deferred air cargo for high-value and time-sensitive international lanes.",
        href: "/services/air-freight",
        image: SITE_IMAGES.planeLanding,
        icon: Plane,
    },
    {
        title: "Road freight",
        description: "FTL and LTL across borders: vetted carriers, permits, and milestone visibility.",
        href: "/services/road-freight",
        image: SITE_IMAGES.truckRoad,
        icon: Truck,
    },
    {
        title: "Rail & intermodal",
        description: "Cost-efficient rail and sea–rail for bulk, project, and recurring volumes.",
        href: "/services/rail-freight",
        image: SITE_IMAGES.train,
        icon: Train,
    },
];

const Modes: React.FC = () => (
    <Section tone="white" id="modes">
        <Container>
            <SectionHeading
                eyebrow="Every mode, one partner"
                title="The right route for every shipment."
                description="We compare modes on cost, transit time and risk, then combine them when that serves your cargo better."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {modes.map(({ title, description, href, image, icon: Icon }, i) => (
                    <Reveal key={title} delay={i * 0.06}>
                        <Link href={href} className="group block h-full">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-canvas">
                                <Image
                                    src={image}
                                    alt=""
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                />
                                <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-charcoal-700">
                                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                                </span>
                            </div>
                            <div className="mt-5 flex items-start justify-between gap-4">
                                <div>
                                    <h3 className="text-lg font-semibold tracking-tight text-ink">{title}</h3>
                                    <p className="mt-2 text-[15px] leading-relaxed text-mute">{description}</p>
                                </div>
                                <ArrowUpRight
                                    className="mt-1 h-5 w-5 shrink-0 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                                    aria-hidden
                                />
                            </div>
                        </Link>
                    </Reveal>
                ))}
            </div>
        </Container>
    </Section>
);

export default Modes;
