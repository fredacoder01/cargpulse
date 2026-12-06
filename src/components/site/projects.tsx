"use client";

import Link from "next/link";
import { ArrowUpRight, Truck } from "lucide-react";

export type Project = {
    _id: string;
    title: string;
    slug: string;
    description: string;
    category: string;
    image: string;
    client?: string;
};

export function ProjectCard({ project }: { project: Project }) {
    return (
        <Link href={`/projects/${project.slug}`} className="group flex h-full flex-col">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-canvas">
                {project.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={project.image}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center">
                        <Truck className="h-10 w-10 text-charcoal-300" strokeWidth={1.25} aria-hidden />
                    </div>
                )}
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-medium text-ink">
                    {project.category}
                </span>
            </div>
            <div className="mt-5 flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <h3 className="line-clamp-2 text-lg font-semibold tracking-tight text-ink">{project.title}</h3>
                    <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-mute">{project.description}</p>
                    {project.client && <p className="mt-3 text-sm text-faint">Client · {project.client}</p>}
                </div>
                <ArrowUpRight
                    className="mt-1 h-5 w-5 shrink-0 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    aria-hidden
                />
            </div>
        </Link>
    );
}
