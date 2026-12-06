"use client";

import React, { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import Layout1 from "@/components/layout/Layout1";
import { api } from "@/api/axios";
import { Container, PageHero, Reveal, Section, buttonClass } from "@/components/site/ui";
import { Field, SelectField, TextArea } from "@/components/site/fields";
import {
    SITE_ADDRESS_LINE_1,
    SITE_ADDRESS_LINE_2,
    SITE_EMAIL,
    SITE_HOURS_LINE,
    SITE_PHONE_DISPLAY,
    SITE_PHONE_HREF,
} from "@/lib/site-content";

/* -------------------------------------------------------------------------- */
/*                                   Schema                                   */
/* -------------------------------------------------------------------------- */

const ContactSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Please enter a valid email"),
    phone: z.string().optional(),
    type: z.enum(["GENERAL", "SUPPORT", "SALES", "TECHNICAL", "COMPLAINT", "FEEDBACK"]).default("GENERAL"),
    subject: z.string().min(1, "Subject is required"),
    message: z.string().min(1, "Message is required").min(10, "Message should be at least 10 characters"),
});

type ContactFormData = z.infer<typeof ContactSchema>;

const inquiryOptions = [
    { value: "GENERAL", label: "General inquiry" },
    { value: "SALES", label: "Quote / sales" },
    { value: "SUPPORT", label: "Shipment support" },
    { value: "TECHNICAL", label: "Technical" },
    { value: "COMPLAINT", label: "Complaint" },
    { value: "FEEDBACK", label: "Feedback" },
];

const channels = [
    {
        icon: Mail,
        title: "Email",
        value: SITE_EMAIL,
        note: "Quotes and operations. We reply within one business day.",
        href: `mailto:${SITE_EMAIL}`,
    },
    {
        icon: Phone,
        title: "Phone",
        value: SITE_PHONE_DISPLAY,
        note: SITE_HOURS_LINE,
        href: SITE_PHONE_HREF,
    },
    {
        icon: MapPin,
        title: "Office",
        value: SITE_ADDRESS_LINE_1,
        note: SITE_ADDRESS_LINE_2,
    },
];

export default function ContactPage() {
    const [submitting, setSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>({
        resolver: zodResolver(ContactSchema),
        mode: "onTouched",
        defaultValues: { name: "", email: "", phone: "", type: "GENERAL", subject: "", message: "" },
    });

    const onSubmit = async (data: ContactFormData) => {
        setSubmitting(true);
        try {
            await api.post("/contact", data);
            toast.success("Your message has been sent successfully!");
            reset();
        } catch (error: any) {
            toast.error(error?.response?.data?.error || "Failed to send message");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Layout1>
            <PageHero
                crumbs={[{ label: "Contact" }]}
                eyebrow="Get in touch"
                title="Let's move your cargo."
                description="Request a freight quote, escalate an active shipment, or reach our commercial and operations teams. Include origin, destination and Incoterms for the fastest reply."
            />

            <Section tone="white" className="!pt-16">
                <Container>
                    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                        <Reveal className="lg:col-span-7">
                            <div className="rounded-3xl border border-line p-6 sm:p-10">
                                <h2 className="text-2xl font-semibold tracking-tight text-ink">Send us a message</h2>
                                <p className="mt-2 text-[15px] text-mute">Fields marked * are required.</p>

                                <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-5 sm:grid-cols-2" noValidate>
                                    <Field label="Full name" required placeholder="Jane Doe" autoComplete="name" error={errors.name?.message} {...register("name")} />
                                    <Field
                                        label="Email"
                                        type="email"
                                        required
                                        placeholder="you@company.com"
                                        autoComplete="email"
                                        error={errors.email?.message}
                                        {...register("email")}
                                    />
                                    <Field
                                        label="Phone"
                                        type="tel"
                                        placeholder="+1 234 567 8900"
                                        autoComplete="tel"
                                        error={errors.phone?.message}
                                        {...register("phone")}
                                    />
                                    <SelectField label="Inquiry type" required options={inquiryOptions} error={errors.type?.message} {...register("type")} />
                                    <Field
                                        wrapperClassName="sm:col-span-2"
                                        label="Subject"
                                        required
                                        placeholder="e.g. FCL quote Shanghai → Rotterdam"
                                        error={errors.subject?.message}
                                        {...register("subject")}
                                    />
                                    <TextArea
                                        wrapperClassName="sm:col-span-2"
                                        label="Message"
                                        required
                                        rows={6}
                                        placeholder="Tell us about your cargo, lane and timing…"
                                        hint="Include any tracking number or reference if this is about an existing shipment."
                                        error={errors.message?.message}
                                        {...register("message")}
                                    />
                                    <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                                        <p className="text-sm text-mute">By sending this message, you agree we may contact you about your request.</p>
                                        <button type="submit" disabled={submitting} className={buttonClass("dark", "lg", "shrink-0")}>
                                            {submitting ? (
                                                <>
                                                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                                                    Sending…
                                                </>
                                            ) : (
                                                <>
                                                    Send message
                                                    <ArrowRight className="h-4 w-4" aria-hidden />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </Reveal>

                        <div className="lg:col-span-5">
                            <Reveal delay={0.08}>
                                <ul className="divide-y divide-line border-y border-line">
                                    {channels.map(({ icon: Icon, title, value, note, href }) => {
                                        const inner = (
                                            <div className="flex items-start gap-4 py-6">
                                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-charcoal-50 text-charcoal-700">
                                                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                                                </span>
                                                <div className="min-w-0">
                                                    <p className="text-sm text-mute">{title}</p>
                                                    <p className="mt-0.5 break-words font-semibold text-ink">{value}</p>
                                                    <p className="mt-1 text-sm text-mute">{note}</p>
                                                </div>
                                            </div>
                                        );
                                        return (
                                            <li key={title}>
                                                {href ? (
                                                    <a href={href} className="block transition-colors hover:bg-canvas">
                                                        {inner}
                                                    </a>
                                                ) : (
                                                    inner
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>

                                <div className="mt-8 rounded-2xl bg-charcoal-800 p-7 text-white">
                                    <Clock className="h-6 w-6 text-ember-300" strokeWidth={1.75} aria-hidden />
                                    <h3 className="mt-4 text-lg font-semibold tracking-tight">Shipment already moving?</h3>
                                    <p className="mt-2 text-[15px] leading-relaxed text-white/65">
                                        Check its live status first. Most questions are answered on the tracking page.
                                    </p>
                                    <Link href="/tracking" className={buttonClass("onDark", "md", "mt-6")}>
                                        Track a shipment
                                    </Link>
                                </div>

                                <div className="mt-8">
                                    <p className="text-sm font-medium text-ink">We can help you</p>
                                    <ul className="mt-4 flex flex-wrap gap-2">
                                        {[
                                            "Get shipping quotes",
                                            "Resolve delivery issues",
                                            "Plan a new trade lane",
                                            "Arrange customs clearance",
                                            "Book a consultation",
                                        ].map((t) => (
                                            <li key={t} className="rounded-full bg-canvas px-3.5 py-1.5 text-sm text-mute">
                                                {t}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </Container>
            </Section>
        </Layout1>
    );
}
