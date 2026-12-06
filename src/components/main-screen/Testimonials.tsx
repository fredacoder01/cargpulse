"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { api } from "@/api/axios";
import { Container, Reveal, Section, SectionHeading } from "../site/ui";

type Testimonial = {
  _id: string;
  name: string;
  role: string;
  company?: string;
  image?: string;
  rating: number;
  comment: string;
};

const AUTOPLAY_MS = 7000;

const defaultTestimonials: Testimonial[] = [
  {
    _id: "1",
    name: "David Malan",
    role: "VP Supply Chain",
    company: "TechCorp Inc.",
    rating: 5,
    comment:
      "Cargo Pulse took over our Asia inbound program and cut demurrage incidents in half. Their operations team answers the phone when containers roll, and that matters.",
  },
  {
    _id: "2",
    name: "Sarah Johnson",
    role: "Operations Director",
    company: "Global Trade Ltd.",
    rating: 5,
    comment:
      "Working with Cargo Pulse has been a game-changer. Reliable ETAs, proactive updates, and a team that truly owns outcomes.",
  },
  {
    _id: "3",
    name: "Michael Chen",
    role: "Supply Chain Manager",
    company: "Retail Solutions Co.",
    rating: 5,
    comment:
      "They transformed our supply chain. Faster customs, fewer exceptions, and real-time visibility that our team depends on daily.",
  },
  {
    _id: "4",
    name: "Amina Yusuf",
    role: "Logistics Lead",
    company: "PetroCore Energy",
    rating: 5,
    comment:
      "From tender to delivery, Cargo Pulse's coordination is world-class. Their project cargo handling saved us weeks.",
  },
  {
    _id: "5",
    name: "Lucas Andrade",
    role: "Head of Commerce",
    company: "Nova Retail",
    rating: 5,
    comment:
      "We plugged their e-commerce logistics into our storefront and returns dropped by 30%. Customers love the speed.",
  },
  {
    _id: "6",
    name: "Elena Petrova",
    role: "Import/Export Manager",
    company: "Baltic Goods",
    rating: 5,
    comment:
      "Customs paperwork used to be the bottleneck. Not anymore. Their brokerage team is meticulous and fast.",
  },
];

function Avatar({ t, size = "md" }: { t: Testimonial; size?: "md" | "lg" }) {
  const dim = size === "lg" ? "h-12 w-12 text-base" : "h-10 w-10 text-sm";
  return t.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={t.image}
      alt=""
      className={`${dim} shrink-0 rounded-full object-cover`}
    />
  ) : (
    <span
      aria-hidden
      className={`${dim} flex shrink-0 items-center justify-center rounded-full bg-charcoal-100 font-semibold text-charcoal-800`}
    >
      {t.name?.charAt(0) ?? "?"}
    </span>
  );
}

const Testimonials: React.FC = () => {
  const [testimonials, setTestimonials] =
    useState<Testimonial[]>(defaultTestimonials);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    api
      .get("/testimonial?active=true")
      .then((res) => {
        const fetched: Testimonial[] = res.data?.testimonials || [];
        if (fetched.length)
          setTestimonials([...fetched, ...defaultTestimonials].slice(0, 25));
      })
      .catch(() => {
        /* keep defaults */
      });
  }, []);

  const length = testimonials.length;
  const next = useCallback(() => setIndex((i) => (i + 1) % length), [length]);
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + length) % length),
    [length],
  );

  useEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce || paused || length < 2) return;
    const id = window.setInterval(next, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, length, next]);

  const featured = testimonials[index % length];
  const side = [
    testimonials[(index + 1) % length],
    testimonials[(index + 2) % length],
  ];

  return (
    <Section tone="canvas" id="testimonials">
      <Container>
        <SectionHeading
          eyebrow="Customer stories"
          title="Trusted by teams that can't afford delays."
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink ring-1 ring-inset ring-line transition-colors hover:bg-ink hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink ring-1 ring-inset ring-line transition-colors hover:bg-ink hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          }
        />

        <div
          className="grid gap-5 lg:grid-cols-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Reveal className="lg:col-span-7">
            <figure
              className="flex h-full flex-col justify-between rounded-2xl bg-charcoal-800 p-8 text-white sm:p-10"
              aria-live="polite"
            >
              <div>
                <div
                  className="flex gap-0.5"
                  aria-label={`${Math.min(5, featured.rating || 5)} out of 5 stars`}
                >
                  {Array.from({
                    length: Math.min(5, featured.rating || 5),
                  }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-ember-400 text-ember-400"
                      aria-hidden
                    />
                  ))}
                </div>
                <blockquote
                  key={featured._id + index}
                  className="mt-8 text-2xl font-medium leading-snug tracking-[-0.015em] sm:text-[1.75rem]"
                >
                  &ldquo;{featured.comment}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-10 flex items-center gap-4 border-t border-white/10 pt-6">
                <Avatar t={featured} size="lg" />
                <div>
                  <p className="font-semibold">{featured.name}</p>
                  <p className="text-sm text-white/60">
                    {featured.role}
                    {featured.company ? `, ${featured.company}` : ""}
                  </p>
                </div>
              </figcaption>
            </figure>
          </Reveal>

          <div className="grid gap-5 lg:col-span-5">
            {side.map((t, i) => (
              <Reveal key={`${t._id}-${i}`} delay={0.08 * (i + 1)}>
                <figure className="flex h-full flex-col justify-between rounded-2xl border border-line bg-white p-7">
                  <blockquote className="text-[15px] leading-relaxed text-ink">
                    &ldquo;{t.comment}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <Avatar t={t} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {t.name}
                      </p>
                      <p className="truncate text-sm text-mute">
                        {t.role}
                        {t.company ? `, ${t.company}` : ""}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        <div
          className="mt-8 flex justify-center gap-1.5"
          role="tablist"
          aria-label="Choose testimonial"
        >
          {testimonials.slice(0, 12).map((t, i) => (
            <button
              key={t._id + i}
              type="button"
              role="tab"
              aria-selected={index === i}
              aria-label={`Show testimonial from ${t.name}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${index === i ? "w-8 bg-charcoal-700" : "w-1.5 bg-line hover:bg-charcoal-300"}`}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default Testimonials;
