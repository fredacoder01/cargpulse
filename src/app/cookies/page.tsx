"use client";

import { LegalPage, type LegalSection } from "@/components/site/legal";

const sections: LegalSection[] = [
  {
    title: "What Are Cookies",
    content:
      "Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide information to website owners.",
  },
  {
    title: "How We Use Cookies",
    content: "We use cookies for the following purposes:",
    items: [
      {
        label: "Essential Cookies",
        description: "Required for the website to function properly",
      },
      {
        label: "Analytics Cookies",
        description:
          "Help us understand how visitors interact with our website",
      },
      {
        label: "Functional Cookies",
        description: "Remember your preferences and settings",
      },
      {
        label: "Marketing Cookies",
        description: "Used to deliver relevant advertisements",
      },
    ],
  },
  {
    title: "Types of Cookies We Use",
    content: "We use different types of cookies on our website:",
    items: [
      {
        label: "Session Cookies",
        description:
          "Temporary cookies that are deleted when you close your browser",
      },
      {
        label: "Persistent Cookies",
        description:
          "Cookies that remain on your device for a set period or until you delete them",
      },
    ],
  },
  {
    title: "Third-Party Cookies",
    content:
      "We may use third-party services that set cookies on your device. These include analytics services, payment processors, and advertising networks. We do not control these cookies.",
  },
  {
    title: "Managing Cookies",
    content: "You can control and manage cookies in several ways:",
    items: [
      {
        label: "Browser Settings",
        description: "Browser settings allow you to refuse or accept cookies",
      },
      {
        label: "Delete Cookies",
        description: "You can delete cookies that have already been set",
      },
      {
        label: "Block Third-Party",
        description:
          "Most browsers provide options to block third-party cookies",
      },
      {
        label: "Functionality Impact",
        description:
          "Note that blocking cookies may affect website functionality",
      },
    ],
  },
  {
    title: "Contact Us",
    content:
      "If you have questions about our use of cookies, please contact us at:",
    contact: true,
  },
];

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      description="How and why Cargo Pulse uses cookies on this website."
      sections={sections}
    />
  );
}
