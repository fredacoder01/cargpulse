"use client";

import Image from "next/image";
import { ArrowRight, BarChart3, Check, Lightbulb, Rocket, Timer, Users } from "lucide-react";
import Layout1 from "@/components/layout/Layout1";
import { ButtonLink, Container, IconTile, PageHero, Reveal, Section, SectionHeading } from "@/components/site/ui";
import { SITE_IMAGES } from "@/lib/services-catalog";

const benefits = [
    "Custom logistics strategy tailored to your business",
    "Cost optimization analysis",
    "Supply chain efficiency review",
    "Technology integration recommendations",
    "Risk assessment and mitigation strategies",
    "Compliance and regulatory guidance",
];

const features = [
    {
        icon: BarChart3,
        title: "Performance optimization",
        description: "Improve efficiency and reduce costs with data-driven insights.",
    },
    {
        icon: Users,
        title: "Expert team",
        description: "Experienced logistics consultants with proven track records.",
    },
    {
        icon: Timer,
        title: "Quick turnaround",
        description: "Fast analysis and actionable recommendations.",
    },
];

const process = [
    { icon: Users, title: "Initial consultation", description: "We discuss your logistics challenges and requirements." },
    { icon: BarChart3, title: "Analysis & assessment", description: "Our experts analyze your current operations." },
    { icon: Lightbulb, title: "Custom solution design", description: "We create a tailored logistics strategy." },
    { icon: Rocket, title: "Implementation support", description: "We help you implement and optimize the solution." },
];

export default function ConsultationPage() {
    return (
        <Layout1>
            <PageHero
                crumbs={[{ label: "Services", href: "/services" }, { label: "Consultation" }]}
                eyebrow="Expert consultation"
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
                                eyebrow="Why consult with us"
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

                    <div className="mt-20 grid gap-5 md:grid-cols-3">
                        {features.map((f, i) => (
                            <Reveal key={f.title} delay={i * 0.06} className="h-full">
                                <div className="h-full rounded-2xl border border-line p-7">
                                    <IconTile icon={f.icon} />
                                    <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">{f.title}</h3>
                                    <p className="mt-2 text-[15px] leading-relaxed text-mute">{f.description}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </Container>
            </Section>

            <Section tone="canvas">
                <Container>
                    <SectionHeading
                        eyebrow="Our process"
                        title="Four steps from first call to results."
                        description="A structured approach to optimizing your logistics."
                        align="center"
                    />
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {process.map((p, i) => (
                            <Reveal key={p.title} delay={i * 0.06} className="h-full">
                                <div className="h-full rounded-2xl border border-line bg-white p-7">
                                    <div className="flex items-center justify-between">
                                        <IconTile icon={p.icon} />
                                        <span className="font-mono text-sm text-faint">{String(i + 1).padStart(2, "0")}</span>
                                    </div>
                                    <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">{p.title}</h3>
                                    <p className="mt-2 text-[15px] leading-relaxed text-mute">{p.description}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </Container>
            </Section>
        </Layout1>
    );
}
