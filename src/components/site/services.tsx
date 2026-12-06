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
    const Icon = serviceIcon(service);
    return (
        <Link
            href={`/services/${service.slug}`}
            className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-colors duration-200 hover:border-charcoal-200 hover:bg-charcoal-50/40"
        >
            <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-charcoal-50 text-charcoal-700 transition-colors group-hover:bg-charcoal-700 group-hover:text-white">
                    {service.icon ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={service.icon} alt="" className="h-5 w-5 object-contain" />
                    ) : (
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                    )}
                </span>
                <ArrowUpRight
                    className="h-5 w-5 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    aria-hidden
                />
            </div>
            <h3 className="mt-8 text-lg font-semibold tracking-tight text-ink">{service.title}</h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-mute">{service.description}</p>
            <span className="mt-6 text-sm font-medium text-charcoal-700 underline-offset-4 group-hover:underline">
                Learn more
            </span>
        </Link>
    );
}

export function ServiceCardSkeleton() {
    return (
        <div className="h-full animate-pulse rounded-2xl border border-line bg-white p-7">
            <div className="h-11 w-11 rounded-xl bg-canvas" />
            <div className="mt-8 h-5 w-2/3 rounded bg-canvas" />
            <div className="mt-3 h-4 w-full rounded bg-canvas" />
            <div className="mt-2 h-4 w-4/5 rounded bg-canvas" />
        </div>
    );
}
