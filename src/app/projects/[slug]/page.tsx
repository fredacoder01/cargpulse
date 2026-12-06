"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Building2, Check, MapPin, Sparkles } from "lucide-react";
import Layout1 from "@/components/layout/Layout1";
import { api } from "@/api/axios";
import { ButtonLink, Container, PageHero, Reveal, Section } from "@/components/site/ui";

type Project = {
    _id: string;
    title: string;
    slug: string;
    description: string;
    fullDescription?: string;
    category: string;
    image: string;
    images?: string[];
    client?: string;
    location?: string;
    technologies?: string[];
    results?: string[];
};

export default function ProjectDetailPage() {
    const params = useParams();
    const slug = params.slug as string;
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!slug) return;
        api.get(`/project/slug/${slug}`)
            .then((res) => setProject(res.data?.project ?? null))
            .catch(() => setProject(null))
            .finally(() => setLoading(false));
    }, [slug]);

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
            </Layout1>
        );
    }

    if (!project) {
        return (
            <Layout1>
                <PageHero
                    crumbs={[{ label: "Projects", href: "/projects" }, { label: "Not found" }]}
                    title="Project not found."
                    description="The project you're looking for doesn't exist or has been removed."
                    actions={
                        <ButtonLink href="/projects" variant="dark" size="lg">
                            <ArrowLeft className="h-4 w-4" aria-hidden />
                            Back to projects
                        </ButtonLink>
                    }
                />
            </Layout1>
        );
    }

    const facts = [
        { icon: Sparkles, label: "Category", value: project.category },
        project.client ? { icon: Building2, label: "Client", value: project.client } : null,
        project.location ? { icon: MapPin, label: "Location", value: project.location } : null,
    ].filter(Boolean) as { icon: typeof MapPin; label: string; value: string }[];

    return (
        <Layout1>
            <PageHero
                crumbs={[{ label: "Projects", href: "/projects" }, { label: project.title }]}
                eyebrow="Case study"
                title={project.title}
                description={project.description}
            >
                <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
                    {facts.map(({ icon: Icon, label, value }) => (
                        <div key={label} className="flex items-center gap-3">
                            <Icon className="h-5 w-5 text-charcoal-600" strokeWidth={1.75} aria-hidden />
                            <div>
                                <dt className="text-xs text-mute">{label}</dt>
                                <dd className="text-[15px] font-medium text-ink">{value}</dd>
                            </div>
                        </div>
                    ))}
                </dl>
            </PageHero>

            <Section tone="white" className="!pt-12 sm:!pt-16">
                <Container>
                    {project.image && (
                        <Reveal>
                            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-canvas sm:aspect-[21/9]">
                                <Image src={project.image} alt="" fill priority sizes="100vw" className="object-cover" />
                            </div>
                        </Reveal>
                    )}

                    <div className="mt-16 grid gap-14 lg:grid-cols-12">
                        <div className="space-y-14 lg:col-span-7">
                            {project.fullDescription && (
                                <Reveal>
                                    <h2 className="text-2xl font-semibold tracking-tight text-ink">Overview</h2>
                                    <p className="mt-5 whitespace-pre-line text-[17px] leading-relaxed text-mute">
                                        {project.fullDescription}
                                    </p>
                                </Reveal>
                            )}

                            {project.technologies && project.technologies.length > 0 && (
                                <Reveal>
                                    <h2 className="text-2xl font-semibold tracking-tight text-ink">Solutions applied</h2>
                                    <ul className="mt-6 flex flex-wrap gap-2">
                                        {project.technologies.map((t) => (
                                            <li key={t} className="rounded-full bg-canvas px-3.5 py-1.5 text-sm text-ink">
                                                {t}
                                            </li>
                                        ))}
                                    </ul>
                                </Reveal>
                            )}

                            {project.images && project.images.length > 0 && (
                                <Reveal>
                                    <h2 className="text-2xl font-semibold tracking-tight text-ink">Gallery</h2>
                                    <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
                                        {project.images.map((img, i) => (
                                            <a
                                                key={img + i}
                                                href={img}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="relative aspect-square overflow-hidden rounded-2xl bg-canvas"
                                            >
                                                <Image src={img} alt={`${project.title} ${i + 1}`} fill sizes="33vw" className="object-cover transition-transform duration-500 hover:scale-[1.04]" />
                                            </a>
                                        ))}
                                    </div>
                                </Reveal>
                            )}
                        </div>

                        <aside className="space-y-5 lg:col-span-5 lg:pl-6">
                            {project.results && project.results.length > 0 && (
                                <div className="rounded-2xl border border-line p-7">
                                    <h3 className="text-base font-semibold text-ink">Results</h3>
                                    <ul className="mt-5 space-y-4">
                                        {project.results.map((r) => (
                                            <li key={r} className="flex items-start gap-3 text-[15px] text-ink">
                                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-charcoal-700 text-white">
                                                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                                                </span>
                                                {r}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            <div className="rounded-2xl bg-charcoal-800 p-7 text-white">
                                <h3 className="text-lg font-semibold tracking-tight">Planning something similar?</h3>
                                <p className="mt-2 text-[15px] leading-relaxed text-white/65">
                                    Let&apos;s discuss how we can deliver your next program.
                                </p>
                                <ButtonLink href="/contact" variant="onDark" className="mt-6 w-full">
                                    Get in touch
                                    <ArrowRight className="h-4 w-4" aria-hidden />
                                </ButtonLink>
                            </div>
                        </aside>
                    </div>
                </Container>
            </Section>
        </Layout1>
    );
}
