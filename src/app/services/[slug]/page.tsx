"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Clock, FileCheck2, Headphones, PackageSearch } from "lucide-react";
import Layout1 from "@/components/layout/Layout1";
import { api } from "@/api/axios";
import { ButtonLink, Container, PageHero, Reveal, Section, cardClass } from "@/components/site/ui";
import { ServiceCard, serviceIcon, useServices } from "@/components/site/services";
import { findCatalogService, type CatalogService } from "@/lib/services-catalog";

const promises = [
    { icon: Headphones, label: "One coordinator from booking to delivery" },
    { icon: FileCheck2, label: "Documents checked before cargo moves" },
    { icon: Clock, label: "Quotes within one business day" },
    { icon: PackageSearch, label: "Milestone tracking you can share" },
];

export default function ServiceDetailPage() {
    const params = useParams();
    const slug = params.slug as string;
    const [service, setService] = useState<CatalogService | null>(null);
    const [loading, setLoading] = useState(true);
    const { services } = useServices();

    useEffect(() => {
        if (!slug) return;
        api.get(`/service/slug/${slug}`)
            .then((res) => setService(res.data?.service ?? findCatalogService(slug)))
            .catch(() => setService(findCatalogService(slug)))
            .finally(() => setLoading(false));
    }, [slug]);

    const related = useMemo(() => services.filter((s) => s.slug !== slug).slice(0, 3), [services, slug]);

    if (loading) {
        return (
            <Layout1>
                <div className="border-b border-line bg-canvas">
                    <Container className="animate-pulse py-24">
                        <div className="h-4 w-40 rounded bg-line" />
                        <div className="mt-8 h-12 w-2/3 rounded bg-line" />
                        <div className="mt-6 h-5 w-1/2 rounded bg-line" />
                    </Container>
                </div>
                <Container className="py-20">
                    <div className="aspect-[21/9] animate-pulse rounded-3xl bg-canvas" />
                </Container>
            </Layout1>
        );
    }

    if (!service) {
        return (
            <Layout1>
                <PageHero
                    crumbs={[{ label: "Services", href: "/services" }, { label: "Not found" }]}
                    title="Service not found."
                    description="The service you're looking for doesn't exist or has been removed."
                    actions={
                        <ButtonLink href="/services" variant="dark" size="lg">
                            <ArrowLeft className="h-4 w-4" aria-hidden />
                            Back to services
                        </ButtonLink>
                    }
                />
            </Layout1>
        );
    }

    const Icon = serviceIcon(service);

    return (
        <Layout1>
            <PageHero
                crumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
                title={service.title}
                description={service.description}
                actions={
                    <>
                        <ButtonLink href="/contact" size="lg">
                            Get a quote
                            <ArrowRight className="h-4 w-4" aria-hidden />
                        </ButtonLink>
                        <ButtonLink href="/tracking" variant="secondary" size="lg">
                            Track a shipment
                        </ButtonLink>
                    </>
                }
            >
                <span className="absolute right-8 top-20 hidden h-16 w-16 items-center justify-center rounded-2xl bg-white text-charcoal-700 ring-1 ring-line lg:flex">
                    <Icon className="h-7 w-7" strokeWidth={1.5} aria-hidden />
                </span>
            </PageHero>

            <Section tone="white" className="!pt-12 sm:!pt-16">
                <Container>
                    {service.image && (
                        <Reveal>
                            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-canvas sm:aspect-[21/9]">
                                <Image src={service.image} alt="" fill priority sizes="100vw" className="object-cover" />
                            </div>
                        </Reveal>
                    )}

                    <div className="mt-16 grid gap-14 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            {service.fullDescription && (
                                <Reveal>
                                    <h2 className="text-2xl font-semibold tracking-tight text-ink">Overview</h2>
                                    <div className="mt-5 space-y-5 text-[17px] leading-relaxed text-mute">
                                        {service.fullDescription.split(/\n\s*\n/).map((para, i) => (
                                            <p key={i} className="whitespace-pre-line">
                                                {para}
                                            </p>
                                        ))}
                                    </div>
                                </Reveal>
                            )}

                            {service.features && service.features.length > 0 && (
                                <Reveal delay={0.05}>
                                    <h2 className="mt-14 text-2xl font-semibold tracking-tight text-ink">What&apos;s included</h2>
                                    <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                                        {service.features.map((f) => (
                                            <li key={f} className="flex items-start gap-3 text-[15px] text-ink">
                                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-charcoal-700 text-white">
                                                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                                                </span>
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                </Reveal>
                            )}
                        </div>

                        <aside className="space-y-5 lg:col-span-5 lg:pl-6">
                            {service.pricing &&
                                (service.pricing.basePrice || service.pricing.pricePerKg || service.pricing.pricePerKm) && (
                                    <div className={`${cardClass} p-7`}>
                                        <h3 className="text-base font-semibold text-ink">Indicative pricing</h3>
                                        <dl className="mt-4 divide-y divide-line">
                                            {[
                                                { label: "Base price", value: service.pricing.basePrice },
                                                { label: "Per kilogram", value: service.pricing.pricePerKg },
                                                { label: "Per kilometre", value: service.pricing.pricePerKm },
                                            ]
                                                .filter((r) => r.value)
                                                .map((r) => (
                                                    <div key={r.label} className="flex items-baseline justify-between py-3">
                                                        <dt className="text-[15px] text-mute">{r.label}</dt>
                                                        <dd className="text-lg font-semibold tabular-nums text-ink">
                                                            ${Number(r.value).toFixed(2)}
                                                        </dd>
                                                    </div>
                                                ))}
                                        </dl>
                                    </div>
                                )}

                            <div className={`${cardClass} p-7`}>
                                <h3 className="text-base font-semibold text-ink">Every shipment includes</h3>
                                <ul className="mt-5 space-y-4">
                                    {promises.map(({ icon: PIcon, label }) => (
                                        <li key={label} className="flex items-center gap-3 text-[15px] text-mute">
                                            <PIcon className="h-5 w-5 shrink-0 text-charcoal-600" strokeWidth={1.75} aria-hidden />
                                            {label}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="rounded-2xl bg-charcoal-800 p-7 text-white">
                                <h3 className="text-lg font-semibold tracking-tight">Talk to a specialist</h3>
                                <p className="mt-2 text-[15px] leading-relaxed text-white/65">
                                    Share your lane, cargo and timeline, and we&apos;ll recommend the best way to move it.
                                </p>
                                <ButtonLink href="/contact" variant="onDark" className="mt-6 w-full">
                                    Contact us
                                </ButtonLink>
                            </div>
                        </aside>
                    </div>
                </Container>
            </Section>

            {related.length > 0 && (
                <Section tone="canvas">
                    <Container>
                        <div className="mb-10 flex items-end justify-between gap-6">
                            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-ink">Related services</h2>
                            <Link href="/services" className="hidden items-center gap-2 text-[15px] font-medium text-charcoal-700 hover:underline sm:inline-flex">
                                All services
                                <ArrowRight className="h-4 w-4" aria-hidden />
                            </Link>
                        </div>
                        <div className="grid gap-5 md:grid-cols-3">
                            {related.map((s) => (
                                <ServiceCard key={s._id || s.slug} service={s} />
                            ))}
                        </div>
                    </Container>
                </Section>
            )}
        </Layout1>
    );
}
