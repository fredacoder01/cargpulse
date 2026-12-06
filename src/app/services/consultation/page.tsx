"use client";

import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import Layout1 from "@/components/layout/Layout1";
import { ButtonLink, Container, PageHero, Reveal, Section, SectionHeading } from "@/components/site/ui";
import { SITE_IMAGES } from "@/lib/services-catalog";

const benefits = [
    "A review of your current lanes, carriers and costs",
    "Routing options compared on cost, transit time and risk",
    "Checks on documentation and customs compliance",
    "Advice on consolidation and warehousing",
    "A plan for peak season and port disruptions",
    "Tracking and reporting your team can actually use",
]

const features = [
    {
        title: "Lane and cost review",
        description: "We compare what you pay per lane against current market rates and alternative routings.",
    },
    {
        title: "Freight specialists, not generalists",
        description: "You talk to people who book ocean, air and road freight every day.",
    },
    {
        title: "Written recommendations",
        description: "You get a short written plan with the changes we'd make and what each one is expected to save.",
    },
];

const process = [
    { title: "Initial call", description: "We talk through your lanes, volumes and the problems you want solved." },
    { title: "Review", description: "We look at recent shipments, invoices and transit times." },
    { title: "Recommendations", description: "We send a plan covering routing, carriers, documentation and timing." },
    { title: "Rollout", description: "If you go ahead, we help move the first shipments onto the new setup." },
];

export default function ConsultationPage() {
    return (
        <Layout1>
            <PageHero
                crumbs={[{ label: "Services", href: "/services" }, { label: "Consultation" }]}
                title="Logistics consultation that pays for itself."
                description="Expert guidance to optimize your supply chain and logistics operations, from lane strategy to compliance."
                actions={
                    <>
                        <ButtonLink href="/contact" size="lg">
                            Schedule a consultation
                            <ArrowRight className="h-4 w-4" aria-hidden />
                        </ButtonLink>
                        <ButtonLink href="/services" variant="secondary" size="lg">
                            View all services
                        </ButtonLink>
                    </>
                }
            />

            <Section tone="white">
                <Container>
                    <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
                        <div>
                            <SectionHeading
                                className="!mb-0"
                                title="A clear plan for a complex supply chain."
                            />
                            <Reveal delay={0.05}>
                                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                                    {benefits.map((b) => (
                                        <li key={b} className="flex items-start gap-3 text-[15px] text-ink">
                                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-charcoal-700 text-white">
                                                <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                                            </span>
                                            {b}
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                        </div>
                        <Reveal delay={0.1}>
                            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                                <Image
                                    src={SITE_IMAGES.portAerial}
                                    alt="Aerial view of a container terminal"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                />
                            </div>
                        </Reveal>
                    </div>

                    <dl className="mt-20 grid gap-10 md:grid-cols-3">
                        {features.map((f) => (
                            <div key={f.title} className="border-t border-line pt-6">
                                <dt className="text-lg font-semibold tracking-tight text-ink">{f.title}</dt>
                                <dd className="mt-2 text-[15px] leading-relaxed text-mute">{f.description}</dd>
                            </div>
                        ))}
                    </dl>
                </Container>
            </Section>

            <Section tone="canvas">
                <Container>
                    <SectionHeading
                        title="Four steps from first call to results."
                    />
                    <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                        {process.map((p, i) => (
                            <li key={p.title} className="border-t-2 border-ink pt-6">
                                <span className="text-sm font-semibold text-ember-600">{i + 1}</span>
                                <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">{p.title}</h3>
                                <p className="mt-2 text-[15px] leading-relaxed text-mute">{p.description}</p>
                            </li>
                        ))}
                    </ol>
                </Container>
            </Section>
        </Layout1>
    );
}
