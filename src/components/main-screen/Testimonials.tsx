"use client";

import React, { useEffect, useState } from "react";
import { api } from "@/api/axios";
import { Container, Section, SectionHeading } from "../site/ui";

type Testimonial = {
  _id: string;
  name: string;
  role: string;
  company?: string;
  image?: string;
  rating: number;
  comment: string;
};

function Avatar({ t, size = "md" }: { t: Testimonial; size?: "md" | "lg" }) {
  const dim = size === "lg" ? "h-12 w-12 text-base" : "h-10 w-10 text-sm";
  return t.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={t.image} alt="" className={`${dim} shrink-0 rounded-full object-cover`} />
  ) : (
    <span
      aria-hidden
      className={`${dim} flex shrink-0 items-center justify-center rounded-full bg-charcoal-100 font-semibold text-charcoal-800`}
    >
      {t.name?.charAt(0) ?? "?"}
    </span>
  );
}

function Attribution({ t }: { t: Testimonial }) {
  return (
    <>
      {t.role}
      {t.company ? `, ${t.company}` : ""}
    </>
  );
}

/**
 * Shows testimonials published from the admin dashboard. There is deliberately
 * no hardcoded fallback: the section stays hidden until real quotes exist.
 */
const Testimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    api
      .get("/testimonial?active=true")
      .then((res) => setTestimonials(res.data?.testimonials || []))
      .catch(() => {
        /* section stays hidden */
      });
  }, []);

  if (testimonials.length === 0) return null;

  const [featured, ...rest] = testimonials;
  const side = rest.slice(0, 2);

  return (
    <Section tone="canvas" id="testimonials">
      <Container>
        <SectionHeading title="What our customers say." />

        <div className={`grid gap-5 ${side.length ? "lg:grid-cols-12" : ""}`}>
          <figure
            className={`flex flex-col justify-between rounded-2xl bg-charcoal-800 p-8 text-white sm:p-10 ${
              side.length ? "lg:col-span-7" : "max-w-4xl"
            }`}
          >
            <blockquote className="text-2xl font-medium leading-snug tracking-[-0.015em] sm:text-[1.75rem]">
              &ldquo;{featured.comment}&rdquo;
            </blockquote>
            <figcaption className="mt-10 flex items-center gap-4 border-t border-white/10 pt-6">
              <Avatar t={featured} size="lg" />
              <div>
                <p className="font-semibold">{featured.name}</p>
                <p className="text-sm text-white/60">
                  <Attribution t={featured} />
                </p>
              </div>
            </figcaption>
          </figure>

          {side.length > 0 && (
            <div className="grid gap-5 lg:col-span-5">
              {side.map((t) => (
                <figure
                  key={t._id}
                  className="flex h-full flex-col justify-between rounded-2xl border border-line bg-white p-7"
                >
                  <blockquote className="text-[15px] leading-relaxed text-ink">
                    &ldquo;{t.comment}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <Avatar t={t} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">{t.name}</p>
                      <p className="truncate text-sm text-mute">
                        <Attribution t={t} />
                      </p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
};

export default Testimonials;
