"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { ArrowLeft, ArrowRight, ThumbsDown, ThumbsUp } from "lucide-react";
import Layout1 from "@/components/layout/Layout1";
import { api } from "@/api/axios";
import { ButtonLink, Container, PageHero, Section } from "@/components/site/ui";

type FAQ = {
    _id: string;
    question: string;
    answer: string;
    category?: string;
    views?: number;
    helpful?: number;
    notHelpful?: number;
};

export default function FAQDetailPage() {
    const params = useParams();
    const id = params.id as string;
    const [faq, setFaq] = useState<FAQ | null>(null);
    const [loading, setLoading] = useState(true);
    const [voted, setVoted] = useState<null | boolean>(null);

    useEffect(() => {
        if (!id) return;
        api.get(`/faq/${id}`)
            .then((res) => setFaq(res.data?.faq ?? null))
            .catch(() => setFaq(null))
            .finally(() => setLoading(false));
    }, [id]);

    const handleHelpful = (helpful: boolean) => {
        if (!faq || voted !== null) return;
        setVoted(helpful);
        toast.success("Thank you for your feedback!");
    };

    if (loading) {
        return (
            <Layout1>
                <div className="border-b border-line bg-canvas">
                    <Container size="narrow" className="animate-pulse py-24">
                        <div className="h-4 w-40 rounded bg-line" />
                        <div className="mt-8 h-12 w-full rounded bg-line" />
                    </Container>
                </div>
            </Layout1>
        );
    }

    if (!faq) {
        return (
            <Layout1>
                <PageHero
                    crumbs={[{ label: "FAQ", href: "/#faq" }, { label: "Not found" }]}
                    title="Question not found."
                    description="The FAQ you're looking for doesn't exist or has been removed."
                    actions={
                        <ButtonLink href="/#faq" variant="dark" size="lg">
                            <ArrowLeft className="h-4 w-4" aria-hidden />
                            Back to FAQs
                        </ButtonLink>
                    }
                />
            </Layout1>
        );
    }

    return (
        <Layout1>
            <PageHero
                crumbs={[{ label: "FAQ", href: "/#faq" }, { label: "Answer" }]}
                eyebrow={faq.category || "Frequently asked"}
                title={faq.question}
            />

            <Section tone="white" className="!pt-16">
                <Container size="narrow">
                    <div className="whitespace-pre-line text-lg leading-relaxed text-ink">{faq.answer}</div>

                    <div className="mt-14 flex flex-col gap-4 rounded-2xl bg-canvas p-6 sm:flex-row sm:items-center sm:justify-between">
                        <p className="font-medium text-ink">Was this answer helpful?</p>
                        <div className="flex gap-2">
                            {[
                                { v: true, label: "Yes", icon: ThumbsUp, count: faq.helpful || 0 },
                                { v: false, label: "No", icon: ThumbsDown, count: faq.notHelpful || 0 },
                            ].map(({ v, label, icon: Icon, count }) => (
                                <button
                                    key={label}
                                    type="button"
                                    onClick={() => handleHelpful(v)}
                                    disabled={voted !== null}
                                    aria-pressed={voted === v}
                                    className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium ring-1 ring-inset transition-colors disabled:cursor-default ${
                                        voted === v ? "bg-ink text-white ring-ink" : "bg-white text-ink ring-line hover:bg-white/60"
                                    }`}
                                >
                                    <Icon className="h-4 w-4" aria-hidden />
                                    {label}
                                    <span className="tabular-nums text-faint">{count + (voted === v ? 1 : 0)}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mt-14 flex flex-col gap-6 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
                        <Link href="/#faq" className="inline-flex items-center gap-2 text-[15px] font-medium text-charcoal-700 hover:underline">
                            <ArrowLeft className="h-4 w-4" aria-hidden />
                            All questions
                        </Link>
                        <ButtonLink href="/contact" variant="dark">
                            Still need help? Contact us
                            <ArrowRight className="h-4 w-4" aria-hidden />
                        </ButtonLink>
                    </div>
                </Container>
            </Section>
        </Layout1>
    );
}
