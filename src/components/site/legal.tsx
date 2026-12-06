"use client";

import React from "react";
import { Mail, Phone } from "lucide-react";
import Layout1 from "../layout/Layout1";
import { Container, PageHero, Section } from "./ui";
import { SITE_EMAIL, SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from "@/lib/site-content";

/** Date the legal copy was last reviewed. Update when the policies change. */
export const LEGAL_LAST_UPDATED = "October 17, 2026";

export type LegalSection = {
    title: string;
    content: string;
    items?: (string | { label: string; description: string })[];
    contact?: boolean;
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function LegalPage({
    title,
    description,
    sections,
}: {
    title: string;
    description: string;
    sections: LegalSection[];
}) {
    return (
        <Layout1>
            <PageHero
                crumbs={[{ label: title }]}
                eyebrow={`Last updated ${LEGAL_LAST_UPDATED}`}
                title={title}
                description={description}
            />
            <Section tone="white" className="!pt-16">
                <Container>
                    <div className="grid gap-12 lg:grid-cols-12">
                        <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
                            <div className="sticky top-28">
                                <p className="text-sm font-medium text-ink">On this page</p>
                                <ol className="mt-4 space-y-1 border-l border-line">
                                    {sections.map((s) => (
                                        <li key={s.title}>
                                            <a
                                                href={`#${slug(s.title)}`}
                                                className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-mute transition-colors hover:border-ink hover:text-ink"
                                            >
                                                {s.title}
                                            </a>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </nav>

                        <article className="max-w-3xl lg:col-span-9">
                            {sections.map((s, i) => (
                                <section
                                    key={s.title}
                                    id={slug(s.title)}
                                    className="scroll-mt-28 border-b border-line py-10 first:pt-0 last:border-0"
                                >
                                    <h2 className="flex items-baseline gap-4 text-2xl font-semibold tracking-tight text-ink">
                                        <span className="font-mono text-sm font-normal text-faint">{String(i + 1).padStart(2, "0")}</span>
                                        {s.title}
                                    </h2>
                                    <p className="mt-4 text-[17px] leading-relaxed text-mute">{s.content}</p>
                                    {s.items && (
                                        <ul className="mt-5 space-y-3">
                                            {s.items.map((item) =>
                                                typeof item === "string" ? (
                                                    <li key={item} className="flex gap-3 text-[16px] leading-relaxed text-ink">
                                                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember-500" aria-hidden />
                                                        {item}
                                                    </li>
                                                ) : (
                                                    <li key={item.label} className="flex gap-3 text-[16px] leading-relaxed text-ink">
                                                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember-500" aria-hidden />
                                                        <span>
                                                            <strong className="font-semibold">{item.label}</strong>
                                                            <span className="text-mute">: {item.description}</span>
                                                        </span>
                                                    </li>
                                                )
                                            )}
                                        </ul>
                                    )}
                                    {s.contact && (
                                        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                                            <a
                                                href={`mailto:${SITE_EMAIL}`}
                                                className="inline-flex items-center gap-3 rounded-xl bg-canvas px-4 py-3 text-[15px] font-medium text-ink hover:bg-line"
                                            >
                                                <Mail className="h-4 w-4 text-charcoal-600" aria-hidden />
                                                {SITE_EMAIL}
                                            </a>
                                            <a
                                                href={SITE_PHONE_HREF}
                                                className="inline-flex items-center gap-3 rounded-xl bg-canvas px-4 py-3 text-[15px] font-medium text-ink hover:bg-line"
                                            >
                                                <Phone className="h-4 w-4 text-charcoal-600" aria-hidden />
                                                {SITE_PHONE_DISPLAY}
                                            </a>
                                        </div>
                                    )}
                                </section>
                            ))}
                        </article>
                    </div>
                </Container>
            </Section>
        </Layout1>
    );
}
