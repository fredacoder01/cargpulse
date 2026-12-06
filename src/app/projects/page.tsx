"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, FolderOpen } from "lucide-react";
import Layout1 from "@/components/layout/Layout1";
import { api } from "@/api/axios";
import { ButtonLink, Container, PageHero, Reveal, Section } from "@/components/site/ui";
import { ProjectCard, type Project } from "@/components/site/projects";

export default function ProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState("All");

    useEffect(() => {
        api.get("/project?active=true")
            .then((res) => setProjects(res.data?.projects || []))
            .catch(() => {
                /* empty state */
            })
            .finally(() => setLoading(false));
    }, []);

    const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
    const visible = useMemo(
        () => (category === "All" ? projects : projects.filter((p) => p.category === category)),
        [projects, category]
    );

    return (
        <Layout1>
            <PageHero
                crumbs={[{ label: "Projects" }]}
                eyebrow="Case studies"
                title="Projects & portfolio."
                description="Port relocations, retail rollouts and heavy-lift programs, planned and delivered end to end."
            />

            <Section tone="white" className="!pt-16">
                <Container>
                    {categories.length > 2 && (
                        <div className="mb-12 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
                            {categories.map((c) => (
                                <button
                                    key={c}
                                    type="button"
                                    role="tab"
                                    aria-selected={category === c}
                                    onClick={() => setCategory(c)}
                                    className={`rounded-full px-4 py-2 text-sm transition-colors ${
                                        category === c ? "bg-ink text-white" : "bg-canvas text-mute hover:bg-line hover:text-ink"
                                    }`}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                    )}

                    {loading ? (
                        <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                            {Array.from({ length: 3 }).map((_, i) => (
                                <div key={i} className="animate-pulse">
                                    <div className="aspect-[4/3] rounded-2xl bg-canvas" />
                                    <div className="mt-5 h-5 w-2/3 rounded bg-canvas" />
                                    <div className="mt-3 h-4 w-full rounded bg-canvas" />
                                </div>
                            ))}
                        </div>
                    ) : visible.length > 0 ? (
                        <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                            {visible.map((p, i) => (
                                <Reveal key={p._id} delay={(i % 3) * 0.06}>
                                    <ProjectCard project={p} />
                                </Reveal>
                            ))}
                        </div>
                    ) : (
                        <div className="mx-auto max-w-lg rounded-3xl border border-dashed border-line px-8 py-16 text-center">
                            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-canvas text-mute">
                                <FolderOpen className="h-6 w-6" strokeWidth={1.5} aria-hidden />
                            </span>
                            <h2 className="mt-6 text-xl font-semibold tracking-tight text-ink">Case studies coming soon</h2>
                            <p className="mt-2 text-[15px] leading-relaxed text-mute">
                                We&apos;re preparing write-ups of recent programs. In the meantime, ask us about work in
                                your sector.
                            </p>
                            <ButtonLink href="/contact" variant="dark" className="mt-8">
                                Talk to our team
                                <ArrowRight className="h-4 w-4" aria-hidden />
                            </ButtonLink>
                        </div>
                    )}
                </Container>
            </Section>
        </Layout1>
    );
}
