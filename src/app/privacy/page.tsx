"use client";

import { LegalPage, type LegalSection } from "@/components/site/legal";

const sections: LegalSection[] = [
  {
    title: "Introduction",
    content:
      "Cargo Pulse is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our logistics and transportation services.",
  },
  {
    title: "Information We Collect",
    content:
      "We collect information that you provide directly to us, including:",
    items: [
      "Personal identification information (name, email, phone number, address)",
      "Shipping and delivery information",
      "Payment information",
      "Communication preferences",
      "Device and usage information",
    ],
  },
  {
    title: "How We Use Your Information",
    content: "We use the information we collect to:",
    items: [
      "Process and fulfill your shipping requests",
      "Provide customer support and respond to inquiries",
      "Send shipping updates and notifications",
      "Process payments and prevent fraud",
      "Improve our services and user experience",
      "Comply with legal obligations",
    ],
  },
  {
    title: "Information Sharing",
    content:
      "We do not sell your personal information. We may share your information with trusted service providers who assist us in operating our business, conducting our business, or serving our users, as long as those parties agree to keep this information confidential.",
  },
  {
    title: "Data Security",
    content:
      "We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.",
  },
  {
    title: "Your Rights",
    content: "You have the right to:",
    items: [
      "Access your personal information",
      "Correct inaccurate data",
      "Request deletion of your data",
      "Object to processing of your data",
      "Data portability",
    ],
  },
  {
    title: "Contact Us",
    content:
      "If you have questions about this Privacy Policy, please contact us at:",
    contact: true,
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="How Cargo Pulse collects, uses and protects your information."
      sections={sections}
    />
  );
}
