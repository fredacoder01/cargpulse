"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { api } from "@/api/axios";
import { ButtonLink, Container, Reveal, Section, SectionHeading } from "../site/ui";
import { ProjectCard, type Project } from "../site/projects";

const Portfolio: React.FC = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [selectedCategory, setSelectedCategory] = useState("All");

    useEffect(() => {
        api.get("/project?active=true")
            .then((res) => setProjects(res.data?.projects || []))
            .catch(() => {
                /* section stays hidden */
            });
    }, []);

    const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
    const filtered = useMemo(
        () => (selectedCategory === "All" ? projects : projects.filter((p) => p.category === selectedCategory)),
        [projects, selectedCategory]
    );

    // No case studies published yet — don't render an empty section.
    if (projects.length === 0) return null;

    return (
        <Section tone="white" id="portfolio">
            <Container>
                <SectionHeading
                    eyebrow="Projects"
                    title="Recent work, end to end."
                    description="Case highlights from port relocations, retail rollouts and heavy-lift programs."
                    action={
                        <ButtonLink href="/projects" variant="secondary">
                            All projects
                            <ArrowRight className="h-4 w-4" aria-hidden />
                        </ButtonLink>
                    }
                />

                {categories.length > 2 && (
                    <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
                        {categories.map((c) => (
                            <button
                                key={c}
                                type="button"
                                role="tab"
                                aria-selected={selectedCategory === c}
                                onClick={() => setSelectedCategory(c)}
                                className={`rounded-full px-4 py-2 text-sm transition-colors ${
                                    selectedCategory === c
                                        ? "bg-ink text-white"
                                        : "bg-canvas text-mute hover:bg-line hover:text-ink"
                                }`}
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                )}

                <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                    {filtered.slice(0, 6).map((p, i) => (
                        <Reveal key={p._id} delay={(i % 3) * 0.06}>
                            <ProjectCard project={p} />
                        </Reveal>
                    ))}
                </div>
            </Container>
        </Section>
    );
};

export default Portfolio;
