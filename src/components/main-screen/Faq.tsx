"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Plus } from "lucide-react";
import { api } from "@/api/axios";
import {
  ButtonLink,
  Container,
  Reveal,
  Section,
  SectionHeading,
} from "../site/ui";

type FAQ = {
  _id: string;
  question: string;
  answer: string;
  category?: string;
};

const defaultFAQs: FAQ[] = [
  {
    _id: "1",
    question: "How do I request a freight quote?",
    answer:
      "Send origin, destination, commodity description, Incoterms, weight and dimensions, and desired sail or flight window. Our commercial team returns a routed option with transit range, main carrier, and what documents we need next.",
  },
  {
    _id: "2",
    question: "What transit times should I expect internationally?",
    answer:
      "Ocean FCL commonly ranges from two to six weeks depending on lane and transshipment; air can be one to five days door-to-door after export clearance. We quote a window per mode, not a generic promise, because ports and airlines change.",
  },
  {
    _id: "3",
    question: "How do I track cargo once it is booked?",
    answer:
      "Use your Cargo Pulse tracking ID on our tracking page for milestones and map points where enabled. Your coordinator also shares sailing lists, arrival notices, and delivery orders as the shipment advances.",
  },
  {
    _id: "4",
    question: "Do you handle customs and duties?",
    answer:
      "Yes. We prepare or review commercial invoices, packing lists, and filings aligned to your HS codes. Duties and taxes are typically charged to the importer of record per destination rules, and we explain that before cargo departs.",
  },
  {
    _id: "5",
    question: "Can you ship hazardous or regulated goods?",
    answer:
      "Many classes are possible with MSDS, UN numbers, and carrier acceptance. Perishables may need reefers or cold chain SOPs. Tell us the SDS and packaging up front so we can confirm airline and ocean line restrictions.",
  },
  {
    _id: "6",
    question: "Is cargo insurance included?",
    answer:
      "Standard liability follows carrier terms and is limited. We recommend all-risk marine cargo insurance for high-value goods; our team can place cover through partner underwriters when you need it.",
  },
];

const Faq: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQ[]>(defaultFAQs);
  const [isDefault, setIsDefault] = useState(true);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    api
      .get("/faq?active=true")
      .then((res) => {
        const fetched: FAQ[] = res.data?.faqs || [];
        if (fetched.length) {
          setFaqs(fetched);
          setIsDefault(false);
        }
      })
      .catch(() => {
        /* keep defaults */
      });
  }, []);

  return (
    <Section tone="canvas" id="faq">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              className="!mb-0"
              eyebrow="FAQ"
              title="Questions, answered."
              description="Everything you need to know about quoting, transit times, customs and tracking."
            />
            <Reveal delay={0.1}>
              <div className="mt-10 rounded-2xl border border-line bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-charcoal-50 text-charcoal-700">
                  <MessageCircle
                    className="h-5 w-5"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </span>
                <p className="mt-5 font-semibold text-ink">
                  Still have questions?
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-mute">
                  Our team is ready to help with services, bookings and
                  tracking.
                </p>
                <ButtonLink
                  href="/contact"
                  variant="dark"
                  size="sm"
                  className="mt-5"
                >
                  Contact support
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-line border-y border-line">
              {faqs.map((faq, i) => {
                const isOpen = open === i;
                const panelId = `faq-panel-${i}`;
                return (
                  <li key={faq._id}>
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full items-center justify-between gap-6 py-6 text-left"
                      >
                        <span className="text-lg font-medium tracking-tight text-ink">
                          {faq.question}
                        </span>
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-1 ring-inset transition-all duration-300 ${
                            isOpen
                              ? "rotate-45 bg-ink text-white ring-ink"
                              : "bg-white text-ink ring-line"
                          }`}
                        >
                          <Plus className="h-4 w-4" aria-hidden />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-2xl pb-6 pr-12 text-[15px] leading-relaxed text-mute">
                          {faq.answer}
                        </p>
                        {!isDefault && (
                          <Link
                            href={`/faq/${faq._id}`}
                            className="-mt-2 mb-6 inline-flex items-center gap-1 text-sm font-medium text-charcoal-700 hover:underline"
                          >
                            Read more
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                          </Link>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default Faq;
