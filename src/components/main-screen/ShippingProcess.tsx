"use client";

import { ClipboardList, FileCheck2, PackageCheck } from "lucide-react";
import { Container, IconTile, Reveal, Section, SectionHeading } from "../site/ui";

const steps = [
    {
        icon: ClipboardList,
        title: "Booking & cargo scope",
        description:
            "Share origin, destination, commodity, Incoterms and timelines. We confirm mode, carrier options and cut-off dates.",
    },
    {
        icon: FileCheck2,
        title: "Documentation & customs prep",
        description:
            "Commercial invoices, packing lists, HS codes and export/import filings are aligned before cargo moves, reducing holds at borders.",
    },
    {
        icon: PackageCheck,
        title: "Track, clear and deliver",
        description:
            "Milestone updates and proof of delivery close the loop: one accountable team from origin handover to consignee receipt.",
    },
];

const ShippingProcess: React.FC = () => (
    <Section tone="white" id="process">
        <Container>
            <SectionHeading
                eyebrow="How it works"
                title="From booking to proof of delivery."
                description="A simple, repeatable process, so every shipment moves the same predictable way."
                align="center"
            />
            <div className="relative grid gap-5 lg:grid-cols-3">
                {steps.map((step, i) => (
                    <Reveal key={step.title} delay={i * 0.08}>
                        <div className="relative h-full rounded-2xl border border-line bg-white p-8 text-center">
                            <div className="relative mx-auto flex w-fit items-center justify-center bg-white px-3">
                                <IconTile icon={step.icon} />
                            </div>
                            <p className="mt-6 font-mono text-xs text-faint">Step {String(i + 1).padStart(2, "0")}</p>
                            <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">{step.title}</h3>
                            <p className="mt-3 text-[15px] leading-relaxed text-mute">{step.description}</p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </Container>
    </Section>
);

export default ShippingProcess;
