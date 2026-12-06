"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink, Container, Reveal, Section, SectionHeading } from "../site/ui";

const teamMembers = [
    {
        name: "David M. Lalan",
        position: "Head of Ocean & Air Procurement",
        image: "/images/davidmlalan.jpg",
        description: "Negotiates carrier capacity and service levels across Asia–Europe and trans-Pacific lanes.",
    },
    {
        name: "Sarah Johnson",
        position: "Director of Global Operations",
        image: "/images/sarahjohnson.jpg",
        description: "Owns milestone SLAs, exception playbooks, and cross-desk coordination for key accounts.",
    },
    {
        name: "Michael Chen",
        position: "Intermodal & Road Lead",
        image: "/images/michaelchen.jpg",
        description: "Plans trucking, rail, and cross-dock legs with permits and border-ready documentation.",
    },
    {
        name: "Emily Rodriguez",
        position: "Customer Operations Lead",
        image: "/images/emilyrodriguez.jpg",
        description: "Single point of contact for booking confirmations, invoices, and delivery milestones.",
    },
];

const stats = [
    { number: "120+", label: "Freight specialists" },
    { number: "40+", label: "Trade-lane experts" },
    { number: "24/7", label: "Exception desk" },
];

function MemberPhoto({ src, name }: { src: string; name: string }) {
    const [failed, setFailed] = useState(false);
    if (failed) {
        return (
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-charcoal-100 text-lg font-semibold text-charcoal-800">
                {name.charAt(0)}
            </span>
        );
    }
    return (
        <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-canvas ring-1 ring-line">
            <Image src={src} alt={`${name} portrait`} fill sizes="64px" className="object-cover" onError={() => setFailed(true)} />
        </span>
    );
}

const Team: React.FC = () => (
    <Section tone="white" id="team">
        <Container>
            <div className="grid gap-14 lg:grid-cols-12">
                <div className="lg:col-span-4">
                    <SectionHeading
                        className="!mb-0"
                        eyebrow="People"
                        title="The team behind your shipments."
                        description="Commercial, operations and customs specialists working as one crew."
                    />
                    <Reveal delay={0.1}>
                        <dl className="mt-10 grid grid-cols-3 divide-x divide-line border-y border-line py-6">
                            {stats.map((s) => (
                                <div key={s.label} className="flex flex-col-reverse px-4 first:pl-0">
                                    <dt className="mt-1 text-sm text-mute">{s.label}</dt>
                                    <dd className="text-2xl font-semibold tracking-tight text-ink">{s.number}</dd>
                                </div>
                            ))}
                        </dl>
                        <div className="mt-10 rounded-2xl bg-canvas p-6">
                            <p className="font-semibold text-ink">We&apos;re hiring</p>
                            <p className="mt-2 text-[15px] leading-relaxed text-mute">
                                Operators, analysts and customer advocates who like solving cross-border problems.
                            </p>
                            <ButtonLink href="/contact" variant="secondary" size="sm" className="mt-5">
                                Introduce yourself
                                <ArrowRight className="h-4 w-4" aria-hidden />
                            </ButtonLink>
                        </div>
                    </Reveal>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
                    {teamMembers.map((m, i) => (
                        <Reveal key={m.name} delay={i * 0.06} className="h-full">
                            <article className="h-full rounded-2xl border border-line p-7">
                                <div className="flex items-center gap-4">
                                    <MemberPhoto src={m.image} name={m.name} />
                                    <div className="min-w-0">
                                        <h3 className="text-base font-semibold tracking-tight text-ink">{m.name}</h3>
                                        <p className="mt-0.5 text-sm text-charcoal-600">{m.position}</p>
                                    </div>
                                </div>
                                <p className="mt-6 text-[15px] leading-relaxed text-mute">{m.description}</p>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </Container>
    </Section>
);

export default Team;
