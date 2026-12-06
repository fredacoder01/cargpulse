"use client";

import { LegalPage, type LegalSection } from "@/components/site/legal";

const sections: LegalSection[] = [
  {
    title: "Acceptance of Terms",
    content:
      "By accessing and using Cargo Pulse services, you accept and agree to be bound by the terms and provision of this agreement.",
  },
  {
    title: "Services",
    content:
      "Cargo Pulse provides logistics, transportation, and shipping services. We reserve the right to modify, suspend, or discontinue any service at any time without notice.",
  },
  {
    title: "User Responsibilities",
    content:
      "You agree to provide accurate information, comply with all applicable laws, not ship prohibited items, properly package shipments, and pay all fees in a timely manner.",
    items: [
      "Provide accurate and complete information",
      "Comply with all applicable laws and regulations",
      "Not ship prohibited or illegal items",
      "Properly package and label shipments",
      "Pay all fees and charges in a timely manner",
    ],
  },
  {
    title: "Prohibited Items",
    content: "The following items are prohibited from shipping:",
    items: [
      "Hazardous materials without proper documentation",
      "Illegal substances or contraband",
      "Weapons and ammunition",
      "Perishable goods without proper packaging",
      "Cash and valuable documents without insurance",
    ],
  },
  {
    title: "Liability and Insurance",
    content:
      "Our liability is limited to the declared value of your shipment. We recommend purchasing additional insurance for valuable items. We are not liable for delays caused by circumstances beyond our control.",
  },
  {
    title: "Payment Terms",
    content:
      "Payment is due upon shipment creation unless other arrangements have been made. We accept various payment methods as specified on our website. Late payments may result in service suspension.",
  },
  {
    title: "Claims and Disputes",
    content:
      "Claims for lost or damaged shipments must be filed within 30 days of delivery or expected delivery date. All disputes will be resolved through our claims process.",
  },
  {
    title: "Contact Information",
    content: "For questions about these Terms, contact us at:",
    contact: true,
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      description="The terms that apply when you use Cargo Pulse services."
      sections={sections}
    />
  );
}
