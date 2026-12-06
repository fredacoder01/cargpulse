"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    Briefcase,
    FileCheck2,
    Package,
    Plane,
    Route,
    Shield,
    Ship,
    ShoppingBag,
    Train,
    Truck,
    Warehouse,
    Weight,
} from "lucide-react";
import { api } from "@/api/axios";
import { SERVICE_CATALOG, type CatalogService } from "@/lib/services-catalog";

const iconByKey: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
    "ocean-freight": Ship,
    "freight-forwarding": Ship,
    "air-freight": Plane,
    international: Plane,
    "road-freight": Truck,
    express: Truck,
    "same-day": Truck,
    "next-day": Truck,
    "rail-freight": Train,
    customs: FileCheck2,
    "customs-brokerage": FileCheck2,
    warehousing: Warehouse,
    "cold-chain": Warehouse,
    packaging: Package,
    "heavy-lift": Weight,
    "project-cargo": Weight,
    insurance: Shield,
    ecommerce: ShoppingBag,
    returns: Route,
    "door-to-door": Route,
    "last-mile": Route,
    consultation: Briefcase,
};

export function serviceIcon(service: Pick<CatalogService, "category" | "slug">) {
    const key = (service.category || "").toLowerCase().replace(/\s+/g, "-");
    return iconByKey[key] ?? iconByKey[service.slug] ?? Package;
}

/** Active services from the API, falling back to the built-in catalog. */
export function useServices() {
    const [services, setServices] = useState<CatalogService[]>(SERVICE_CATALOG);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        let alive = true;
        api.get("/service?active=true")
            .then((res) => {
                const list: CatalogService[] = res.data?.services || [];
                if (alive && list.length) setServices(list);
            })
            .catch(() => {
                /* keep catalog */
            })
            .finally(() => alive && setLoading(false));
        return () => {
            alive = false;
        };
    }, []);
    return { services, loading };
}

export function ServiceCard({ service }: { service: CatalogService }) {
    return (
        <Link
            href={`/services/${service.slug}`}
            className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-colors duration-200 hover:border-charcoal-300"
        >
            <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold tracking-tight text-ink group-hover:underline group-hover:underline-offset-4">
                    {service.title}
                </h3>
                <ArrowUpRight
                    className="mt-1 h-5 w-5 shrink-0 text-faint transition-colors group-hover:text-ink"
                    aria-hidden
                />
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-mute">{service.description}</p>
        </Link>
    );
}

export function ServiceCardSkeleton() {
    return (
        <div className="h-full animate-pulse rounded-2xl border border-line bg-white p-7">
            <div className="h-5 w-2/3 rounded bg-canvas" />
            <div className="mt-3 h-4 w-full rounded bg-canvas" />
            <div className="mt-2 h-4 w-4/5 rounded bg-canvas" />
        </div>
    );
}
