"use client";

import { ArrowRight } from "lucide-react";
import { ButtonLink, Container, Reveal, Section, SectionHeading } from "../site/ui";
import { ServiceCard, useServices } from "../site/services";

const Services: React.FC = () => {
    const { services } = useServices();

    return (
        <Section tone="canvas" id="services">
            <Container>
                <SectionHeading
                    eyebrow="What we do"
                    title="Services for cross-border supply chains."
                    description="FCL and LCL ocean programs, air exports and imports, cross-border trucking, rail, customs filings, warehousing and project cargo, backed by one operations contact."
                    action={
                        <ButtonLink href="/services" variant="secondary">
                            View all services
                            <ArrowRight className="h-4 w-4" aria-hidden />
                        </ButtonLink>
                    }
                />
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {services.slice(0, 6).map((service, i) => (
                        <Reveal key={service._id || service.slug} delay={(i % 3) * 0.06} className="h-full">
                            <ServiceCard service={service} />
                        </Reveal>
                    ))}
                </div>
            </Container>
        </Section>
    );
};

export default Services;
