"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, Clock, PackageSearch, Phone, Ship } from "lucide-react";
import { Container, Reveal, buttonClass } from "../site/ui";
import { SITE_IMAGES } from "@/lib/services-catalog";
import { SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from "@/lib/site-content";

const steps = ["Booked", "Departed", "In transit", "Customs", "Delivered"];

const Hero: React.FC = () => {
    const router = useRouter();
    const [trackingId, setTrackingId] = useState("");

    const onTrack = (e: React.FormEvent) => {
        e.preventDefault();
        const id = trackingId.trim();
        router.push(id ? `/tracking?trackingId=${encodeURIComponent(id)}` : "/tracking");
    };

    return (
        <section className="border-b border-line bg-canvas">
            <Container className="grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
                <div className="lg:col-span-6">
                    <Reveal>
                        <h1 className="text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[3.5rem] lg:text-[3.75rem]">
                            Freight forwarding by ocean, air, road and rail.
                        </h1>
                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">
                            One team books your cargo, prepares the customs paperwork and tracks every milestone
                            from pickup to delivery.
                        </p>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <form
                            onSubmit={onTrack}
                            className="mt-9 rounded-2xl border border-line bg-white p-2 focus-within:border-charcoal-300 focus-within:ring-4 focus-within:ring-charcoal-100"
                        >
                            <label htmlFor="hero-tracking" className="sr-only">
                                Tracking number
                            </label>
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                                <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                                    <PackageSearch className="h-5 w-5 shrink-0 text-faint" aria-hidden />
                                    <input
                                        id="hero-tracking"
                                        value={trackingId}
                                        onChange={(e) => setTrackingId(e.target.value)}
                                        placeholder="Enter a tracking number"
                                        autoComplete="off"
                                        spellCheck={false}
                                        className="h-12 w-full min-w-0 bg-transparent text-[15px] text-ink outline-none placeholder:text-faint"
                                    />
                                </div>
                                <button type="submit" className={buttonClass("dark", "lg", "shrink-0 rounded-xl")}>
                                    Track shipment
                                </button>
                            </div>
                        </form>
                        <p className="mt-4 text-[15px] text-mute">
                            Shipping something new?{" "}
                            <Link href="/contact" className="font-medium text-ink underline decoration-ember-400 decoration-2 underline-offset-4 hover:decoration-ember-600">
                                Get a quote in one business day
                            </Link>
                        </p>
                    </Reveal>

                    <a
                        href={SITE_PHONE_HREF}
                        className="group mt-10 flex items-center gap-3 text-[15px] text-mute"
                    >
                        <Phone className="h-4 w-4 shrink-0" aria-hidden />
                        <span>
                            Questions about a live shipment? Call{" "}
                            <span className="whitespace-nowrap font-medium text-ink group-hover:underline">{SITE_PHONE_DISPLAY}</span>, any time.
                        </span>
                    </a>
                </div>

                {/* Visual: real photography with a flat product card on top */}
                <Reveal delay={0.15} className="lg:col-span-6">
                    <div className="relative">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[5/4] lg:aspect-[4/5]">
                            <Image
                                src={SITE_IMAGES.port}
                                alt="Container vessel being loaded at a port terminal"
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                            />
                        </div>

                        <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-line bg-white p-5 sm:inset-x-6 sm:bottom-6 sm:p-6 lg:-left-10 lg:right-10">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-charcoal-50 text-charcoal-700">
                                        <Ship className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                                    </span>
                                    <div>
                                        <p className="text-sm font-semibold text-ink">Rotterdam → Shanghai</p>
                                        <p className="font-mono text-xs text-faint">VX-40HC · 2 × 40&apos; containers</p>
                                    </div>
                                </div>
                                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-charcoal-50 px-2.5 py-1 text-xs font-medium text-charcoal-700">
                                    <span className="h-1.5 w-1.5 rounded-full bg-charcoal-500" aria-hidden />
                                    In transit
                                </span>
                            </div>

                            <ol className="mt-6 flex items-center" aria-label="Example shipment progress">
                                {steps.map((s, i) => (
                                    <li key={s} className="relative flex flex-1 flex-col items-center">
                                        {i > 0 && (
                                            <span
                                                aria-hidden
                                                className={`absolute right-1/2 top-2.5 h-0.5 w-full ${i <= 2 ? "bg-charcoal-700" : "bg-line"}`}
                                            />
                                        )}
                                        <span
                                            className={`relative z-10 flex h-5 w-5 items-center justify-center rounded-full ${
                                                i < 2
                                                    ? "bg-charcoal-700 text-white"
                                                    : i === 2
                                                        ? "bg-ember-500 ring-4 ring-ember-100"
                                                        : "bg-white ring-1 ring-inset ring-line"
                                            }`}
                                        >
                                            {i < 2 && <Check className="h-3 w-3" strokeWidth={3} aria-hidden />}
                                        </span>
                                        <span className="mt-2 hidden text-[11px] text-mute sm:block">{s}</span>
                                    </li>
                                ))}
                            </ol>

                            <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
                                <span className="flex items-center gap-2 text-mute">
                                    <Clock className="h-4 w-4" aria-hidden />
                                    Estimated arrival
                                </span>
                                <span className="font-semibold text-ink">in 12 days</span>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
};

export default Hero;
