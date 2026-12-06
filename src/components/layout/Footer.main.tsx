"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Facebook, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import Logo from "../common/Logo";
import { Container, GridBackdrop, buttonClass } from "../site/ui";
import { SERVICE_CATALOG } from "@/lib/services-catalog";
import {
    SITE_ADDRESS_LINE_1,
    SITE_ADDRESS_LINE_2,
    SITE_EMAIL,
    SITE_HOURS_LINE,
    SITE_NAME,
    SITE_PHONE_DISPLAY,
    SITE_PHONE_HREF,
} from "@/lib/site-content";

const columns = [
    {
        title: "Services",
        links: [
            ...SERVICE_CATALOG.slice(0, 6).map((s) => ({ name: s.title, href: `/services/${s.slug}` })),
            { name: "All services", href: "/services" },
        ],
    },
    {
        title: "Company",
        links: [
            { name: "About us", href: "/#about" },
            { name: "How it works", href: "/#process" },
            { name: "Projects", href: "/projects" },
            { name: "Our team", href: "/#team" },
            { name: "Customer stories", href: "/#testimonials" },
        ],
    },
    {
        title: "Support",
        links: [
            { name: "Track a shipment", href: "/tracking" },
            { name: "Request a quote", href: "/contact" },
            { name: "Free consultation", href: "/services/consultation" },
            { name: "FAQ", href: "/#faq" },
            { name: "Contact", href: "/contact" },
        ],
    },
];

const socials = [
    { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
    { label: "Twitter", href: "https://twitter.com", icon: Twitter },
    { label: "Facebook", href: "https://facebook.com", icon: Facebook },
];

const Footer: React.FC = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-charcoal-950 text-white">
            {/* Closing call to action */}
            <div className="relative overflow-hidden border-b border-white/10">
                <GridBackdrop onDark />
                <Container className="relative flex flex-col gap-10 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
                            Ready to move your next shipment?
                        </h2>
                        <p className="mt-5 text-lg leading-relaxed text-white/60">
                            Tell us the origin, destination and cargo. We&apos;ll come back within one business day with
                            a routed option and a clear transit window.
                        </p>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <Link href="/contact" className={buttonClass("primary", "lg")}>
                            Get a quote
                            <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                        <Link href="/tracking" className={buttonClass("onDarkGhost", "lg")}>
                            Track a shipment
                        </Link>
                    </div>
                </Container>
            </div>

            <Container className="py-16 sm:py-20">
                <div className="grid gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <Link href="/" aria-label={`${SITE_NAME} home`} className="inline-block">
                            <Logo tone="onDark" asLink={false} className="h-14" />
                        </Link>
                        <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/55">
                            International freight forwarding by sea, air, road and rail, with customs support and
                            tracking you can share with your team.
                        </p>
                        <ul className="mt-8 space-y-3 text-[15px] text-white/70">
                            <li>
                                <a href={`mailto:${SITE_EMAIL}`} className="inline-flex items-center gap-3 hover:text-white">
                                    <Mail className="h-4 w-4 text-ember-400" aria-hidden />
                                    {SITE_EMAIL}
                                </a>
                            </li>
                            <li>
                                <a href={SITE_PHONE_HREF} className="inline-flex items-center gap-3 hover:text-white">
                                    <Phone className="h-4 w-4 text-ember-400" aria-hidden />
                                    {SITE_PHONE_DISPLAY}
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="mt-1 h-4 w-4 shrink-0 text-ember-400" aria-hidden />
                                <span>
                                    {SITE_ADDRESS_LINE_1}
                                    <br />
                                    {SITE_ADDRESS_LINE_2}
                                </span>
                            </li>
                        </ul>
                    </div>

                    <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
                        {columns.map((col) => (
                            <div key={col.title}>
                                <h3 className="text-sm font-medium text-white">{col.title}</h3>
                                <ul className="mt-5 space-y-3">
                                    {col.links.map((link) => (
                                        <li key={link.name}>
                                            <Link
                                                href={link.href}
                                                className="text-[15px] text-white/55 transition-colors hover:text-white"
                                            >
                                                {link.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <p className="mt-16 text-sm text-white/40">{SITE_HOURS_LINE}</p>
            </Container>

            <div className="border-t border-white/10">
                <Container className="flex flex-col gap-6 py-8 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {year} {SITE_NAME}. All rights reserved.
                    </p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                        <Link href="/privacy" className="hover:text-white">
                            Privacy
                        </Link>
                        <Link href="/terms" className="hover:text-white">
                            Terms
                        </Link>
                        <Link href="/cookies" className="hover:text-white">
                            Cookies
                        </Link>
                        <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden />
                        <div className="flex items-center gap-1">
                            {socials.map(({ label, href, icon: Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/55 transition-colors hover:bg-white/10 hover:text-white"
                                >
                                    <Icon className="h-4 w-4" />
                                </a>
                            ))}
                        </div>
                    </div>
                </Container>
            </div>
        </footer>
    );
};

export default Footer;
