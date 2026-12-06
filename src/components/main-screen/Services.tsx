"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ButtonLink, Container, Section, SectionHeading } from "../site/ui";
import { useServices } from "../site/services";

/** Transport modes already have their own section (Modes) on the homepage. */
const MODE_SLUGS = new Set(["ocean-freight", "air-freight", "road-freight", "rail-freight"]);

const Services: React.FC = () => {
    const { services } = useServices();
    const others = services.filter((s) => !MODE_SLUGS.has(s.slug)).slice(0, 6);

    if (others.length === 0) return null;

    return (
        <Section tone="canvas" id="services">
            <Container>
                <SectionHeading
                    title="Customs, storage and the rest of the job."
                    description="The work around the transport itself, handled by the same operations contact."
                    action={
                        <ButtonLink href="/services" variant="secondary">
                            All services
                            <ArrowRight className="h-4 w-4" aria-hidden />
                        </ButtonLink>
                    }
                />
                <ul className="grid border-t border-line md:grid-cols-2 md:gap-x-12">
                    {others.map((service) => (
                        <li key={service._id || service.slug} className="border-b border-line">
                            <Link
                                href={`/services/${service.slug}`}
                                className="group flex items-start justify-between gap-6 py-7"
                            >
                                <span>
                                    <span className="block text-lg font-semibold tracking-tight text-ink group-hover:underline group-hover:underline-offset-4">
                                        {service.title}
                                    </span>
                                    <span className="mt-2 block text-[15px] leading-relaxed text-mute">
                                        {service.description}
                                    </span>
                                </span>
                                <ArrowUpRight
                                    className="mt-1 h-5 w-5 shrink-0 text-faint transition-colors group-hover:text-ink"
                                    aria-hidden
                                />
                            </Link>
                        </li>
                    ))}
                </ul>
            </Container>
        </Section>
    );
};

export default Services;
