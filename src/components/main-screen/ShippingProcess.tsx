"use client";

import { Container, Section, SectionHeading } from "../site/ui";

const steps = [
    {
        title: "Tell us what you're moving",
        description:
            "Share origin, destination, commodity, Incoterms and timing. We confirm the mode, carrier options and cut-off dates.",
    },
    {
        title: "We prepare the paperwork",
        description:
            "Commercial invoices, packing lists, HS codes and export/import filings are lined up before cargo moves, so it isn't held at the border.",
    },
    {
        title: "Track it to delivery",
        description:
            "You get milestone updates along the way and proof of delivery at the end, from one team that owns the whole move.",
    },
];

const ShippingProcess: React.FC = () => (
    <Section tone="white" id="process">
        <Container>
            <SectionHeading title="How a shipment works with us." />
            <ol className="grid gap-10 lg:grid-cols-3 lg:gap-12">
                {steps.map((step, i) => (
                    <li key={step.title} className="border-t-2 border-ink pt-6">
                        <span className="text-sm font-semibold text-ember-600">{i + 1}</span>
                        <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">{step.title}</h3>
                        <p className="mt-3 text-[15px] leading-relaxed text-mute">{step.description}</p>
                    </li>
                ))}
            </ol>
        </Container>
    </Section>
);

export default ShippingProcess;
