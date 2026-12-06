import {
    AlertTriangle,
    BadgeDollarSign,
    Briefcase,
    CreditCard,
    FolderKanban,
    HelpCircle,
    LayoutDashboard,
    type LucideIcon,
    MessageSquareQuote,
    Package,
    Receipt,
    Truck,
    Users,
} from "lucide-react";

export type AdminNavItem = {
    label: string;
    href: string;
    icon: LucideIcon;
    /** Extra words the command palette should match on. */
    keywords?: string;
};

export type AdminNavSection = {
    title?: string;
    items: AdminNavItem[];
};

/** Single source of truth for admin navigation (sidebar, breadcrumbs, ⌘K). */
export const ADMIN_NAV: AdminNavSection[] = [
    {
        items: [{ label: "Overview", href: "/admin-dashboard", icon: LayoutDashboard, keywords: "home dashboard analytics" }],
    },
    {
        title: "Operations",
        items: [
            { label: "Parcels", href: "/admin-dashboard/parcels", icon: Package, keywords: "shipments tracking cargo" },
            { label: "Transport means", href: "/admin-dashboard/transportMeans", icon: Truck, keywords: "fleet carriers vehicles" },
            { label: "Issues", href: "/admin-dashboard/issues", icon: AlertTriangle, keywords: "problems tickets claims" },
        ],
    },
    {
        title: "Finance",
        items: [
            { label: "Payments", href: "/admin-dashboard/payments", icon: Receipt, keywords: "transactions invoices" },
            { label: "Payment methods", href: "/admin-dashboard/paymentMethods", icon: CreditCard, keywords: "bank crypto wallet" },
            { label: "Pricing", href: "/admin-dashboard/pricing", icon: BadgeDollarSign, keywords: "rates fees tariffs" },
        ],
    },
    {
        title: "Content",
        items: [
            { label: "Services", href: "/admin-dashboard/services", icon: Briefcase, keywords: "offerings" },
            { label: "Projects", href: "/admin-dashboard/projects", icon: FolderKanban, keywords: "portfolio case studies" },
            { label: "Testimonials", href: "/admin-dashboard/testimonials", icon: MessageSquareQuote, keywords: "reviews quotes" },
            { label: "FAQs", href: "/admin-dashboard/faqs", icon: HelpCircle, keywords: "questions help" },
            { label: "Contacts", href: "/admin-dashboard/contacts", icon: Users, keywords: "messages inbox leads" },
        ],
    },
];

export const ADMIN_NAV_ITEMS = ADMIN_NAV.flatMap((s) => s.items.map((i) => ({ ...i, section: s.title })));

/** Longest-prefix match so nested routes highlight their parent. */
export function findActiveNav(pathname: string | null) {
    if (!pathname) return undefined;
    return [...ADMIN_NAV_ITEMS]
        .sort((a, b) => b.href.length - a.href.length)
        .find((i) => (i.href === "/admin-dashboard" ? pathname === i.href : pathname.startsWith(i.href)));
}
