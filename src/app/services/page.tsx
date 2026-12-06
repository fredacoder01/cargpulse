"use client";

import Link from "next/link";
import { ArrowRight, Briefcase } from "lucide-react";
import Layout1 from "@/components/layout/Layout1";
import { ButtonLink, Container, PageHero, Reveal, Section } from "@/components/site/ui";
import { ServiceCard, ServiceCardSkeleton, useServices } from "@/components/site/services";

export default function ServicesPage() {
    const { services, loading } = useServices();

    return (
        <Layout1>
            <PageHero
                crumbs={[{ label: "Services" }]}
                eyebrow="International freight & forwarding"
                title="Services built around your cargo."
                description="Ocean, air, road, rail, customs and warehousing, structured for cross-border supply chains and managed by one accountable team."
                actions={
                    <>
                        <ButtonLink href="/contact" size="lg">
                            Get a quote
                            <ArrowRight className="h-4 w-4" aria-hidden />
                        </ButtonLink>
                        <ButtonLink href="/services/consultation" variant="secondary" size="lg">
                            Book a consultation
                        </ButtonLink>
                    </>
                }
            />

            <Section tone="white">
                <Container>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {loading && services.length === 0
                            ? Array.from({ length: 6 }).map((_, i) => <ServiceCardSkeleton key={i} />)
                            : services.map((s, i) => (
                                <Reveal key={s._id || s.slug} delay={(i % 3) * 0.06} className="h-full">
                                    <ServiceCard service={s} />
                                </Reveal>
                            ))}
                    </div>

                    <Reveal>
                        <div className="mt-16 flex flex-col gap-6 rounded-2xl border border-line bg-canvas p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
                            <div className="flex items-start gap-5">
                                <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-charcoal-700 ring-1 ring-line sm:flex">
                                    <Briefcase className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                                </span>
                                <div>
                                    <h2 className="text-xl font-semibold tracking-tight text-ink">Need something custom?</h2>
                                    <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-mute">
                                        Our specialists design strategies for capacity, lanes and compliance, aligned to
                                        your KPIs.
                                    </p>
                                </div>
                            </div>
                            <Link
                                href="/services/consultation"
                                className="inline-flex shrink-0 items-center gap-2 text-[15px] font-medium text-charcoal-700 hover:underline"
                            >
                                Get a free consultation
                                <ArrowRight className="h-4 w-4" aria-hidden />
                            </Link>
                        </div>
                    </Reveal>
                </Container>
            </Section>
        </Layout1>
    );
}
