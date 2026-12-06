"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Group,
  Table,
  Text,
  Button,
  Modal,
  Menu,
  Divider,
  SimpleGrid,
  ScrollArea,
  Accordion,
} from "@mantine/core";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { api } from "@/api/axios";
import { IParcel } from "@/lib/models/parcel.model";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminModal } from "@/components/admin/AdminModal";
import { SHIPMENT_STATUS_META, StatusPill, shipmentStatusMeta } from "@/components/admin/StatusPill";
import {
  Table as DataTable,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table/Table";
import { LuExternalLink, LuImage, LuMap } from "react-icons/lu";
import { RiMapPinTimeLine } from "react-icons/ri";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Copy,
  Eye,
  MoreHorizontal,
  PackageSearch,
  Search,
} from "lucide-react";

/* ----------------------------- Status coloring ----------------------------- */
type StatusKey =
  | "PENDING"
  | "DISPATCHED"
  | "IN_TRANSIT"
  | "ARRIVED"
  | "CUSTOMS"
  | "DELIVERED"
  | "CANCELLED"
  | string;

/** Mantine badge colors (used inside the details modal). */
const STATUS_COLOR: Partial<Record<StatusKey, string>> = {
  PENDING: "gray",
  DISPATCHED: "blue",
  IN_TRANSIT: "indigo",
  ARRIVED: "yellow",
  CUSTOMS: "orange",
  DELIVERED: "green",
  CANCELLED: "red",
};

const STATUS_META = SHIPMENT_STATUS_META;
const statusMeta = shipmentStatusMeta;

/* ------------------------------- Safe Image -------------------------------- */
const FALLBACK_SVG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">
      <rect width="100%" height="100%" fill="#f3f4f6"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#9ca3af" font-size="18" font-family="Arial, sans-serif">
        Image unavailable
      </text>
    </svg>`
  );

function SafeImage({
  src,
  alt,
  className = "",
  height = 180,
}: {
  src: string;
  alt: string;
  className?: string;
  height?: number;
}) {
  const [imgSrc, setImgSrc] = useState(src);
  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      onError={() => setImgSrc(FALLBACK_SVG)}
      className={`w-full rounded-xl object-cover !filter-none !invert-0 !mix-blend-normal ${className}`}
      style={{ height }}
    />
  );
}

/* --------------------- Image URL: safe normalizer helper -------------------- */
/** Accepts string or common asset shapes and returns a usable URL (or null). */
function toImageUrl(
  x:
    | string
    | (Record<string, any> & {
      url?: string;
      secure_url?: string;
      src?: string;
      path?: string;
      original?: string;
    })
): string | null {
  if (!x) return null;
  if (typeof x === "string") return x.trim() || null;
  if (typeof x.url === "string" && x.url) return x.url;
  if (typeof x.secure_url === "string" && x.secure_url) return x.secure_url;
  if (typeof x.src === "string" && x.src) return x.src;
  if (typeof x.path === "string" && x.path) return x.path;
  if (typeof x.original === "string" && x.original) return x.original;
  return null;
}

/* ------------------------------- TM details -------------------------------- */
interface ITransportMeansFull {
  _id: string;
  name: string;
  type: string;
  description?: string;
  capacity: number;
  estimatedTime: string;
  costPerKm: number;
  active: boolean;
  availabilityDate: string | Date;
  lastMaintenanceDate: string | Date;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

/* --------------------------------- Utils ---------------------------------- */
const dayMs = 86400000;
const pct = (n: number) => `${Math.round(n * 100)}%`;
const ratio = (num: number, den: number) => (den ? num / den : 0);
const fmtDateTime = (d?: string | Date) => (d ? new Date(d).toLocaleString() : "—");
const fmtShort = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

function relative(d?: string | Date) {
  if (!d) return "—";
  const diff = Date.now() - new Date(d).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function median(values: number[]) {
  if (!values.length) return 0;
  const arr = [...values].sort((a, b) => a - b);
  const mid = Math.floor(arr.length / 2);
  return arr.length % 2 ? arr[mid] : (arr[mid - 1] + arr[mid]) / 2;
}

/* ------------------------------- Area chart -------------------------------- */
/** Minimal responsive area chart: one series, brand color, no gridline noise. */
function AreaChart({ values, labels }: { values: number[]; labels: string[] }) {
  const w = 640;
  const h = 160;
  const pad = 8;
  const max = Math.max(...values, 1);
  const step = (w - pad * 2) / Math.max(values.length - 1, 1);
  const pts = values.map((v, i) => [pad + i * step, h - pad - (v / max) * (h - pad * 2)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)},${h} L${pts[0][0].toFixed(1)},${h} Z`;
  const [lx, ly] = pts[pts.length - 1];

  return (
    <figure>
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="block h-40 w-full" role="img" aria-label="Parcels created per day, last 14 days">
        <defs>
          <linearGradient id="ov-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#5c5651" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#5c5651" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1={0} x2={w} y1={h * f} y2={h * f} stroke="#ecebe6" strokeDasharray="2 4" vectorEffect="non-scaling-stroke" />
        ))}
        <path d={area} fill="url(#ov-fill)" />
        <path d={line} fill="none" stroke="#26231f" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <circle cx={lx} cy={ly} r={4} fill="#fff" stroke="#26231f" strokeWidth={2} vectorEffect="non-scaling-stroke" />
      </svg>
      <figcaption className="mt-2 flex justify-between text-[11px] text-[var(--text-faint)]">
        <span>{labels[0]}</span>
        <span>{labels[Math.floor(labels.length / 2)]}</span>
        <span>Today</span>
      </figcaption>
    </figure>
  );
}

const panel = "rounded-xl border border-[var(--border-subtle)] bg-white";

export default function AdminOverview() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [parcels, setParcels] = useState<IParcel[]>([]);

  // UI state
  const [search, setSearch] = useState("");
  const [detailsParcel, setDetailsParcel] = useState<IParcel | null>(null);

  // Transport Means detail fetch state
  const [tmLoading, setTmLoading] = useState(false);
  const [tmDetails, setTmDetails] = useState<ITransportMeansFull | null>(null);

  /* --------------------------------- Data --------------------------------- */
  useEffect(() => {
    const fetchParcels = async () => {
      setLoading(true);
      try {
        const res = await api.get("/parcel");
        setParcels(res.data?.parcels ?? []);
      } catch {
        toast.error("Failed to load parcels");
      } finally {
        setLoading(false);
      }
    };
    fetchParcels();
  }, []);

  /* ------------------------------- Analytics ------------------------------- */
  const analytics = useMemo(() => {
    const now = new Date();
    const total = parcels.length;

    const byStatus: Record<string, number> = {};
    for (const p of parcels) {
      const s = (p.currentStatus as StatusKey) ?? "UNKNOWN";
      byStatus[s] = (byStatus[s] ?? 0) + 1;
    }

    const delivered = parcels.filter((p) => p.currentStatus === "DELIVERED");
    const deliveredRatio = ratio(delivered.length, total);

    const times = delivered
      .map((p) => {
        const end = p.actualDeliveryDate ? new Date(p.actualDeliveryDate) : null;
        const start = p.pickupDate ? new Date(p.pickupDate) : null;
        if (!end || !start) return NaN;
        return (end.getTime() - start.getTime()) / dayMs;
      })
      .filter((n) => Number.isFinite(n) && n >= 0) as number[];
    const avgDays = times.length ? times.reduce((a, b) => a + b, 0) / times.length : 0;
    const medDays = median(times);

    const onTime = delivered.filter((p) => {
      if (!p.actualDeliveryDate || !p.estimatedDeliveryDate) return false;
      return new Date(p.actualDeliveryDate).getTime() <= new Date(p.estimatedDeliveryDate).getTime();
    }).length;
    const onTimeRate = ratio(onTime, delivered.length);

    // At risk: ETA passed and not delivered/cancelled. Most overdue first.
    const atRiskList = parcels
      .filter((p) => {
        if (!p.estimatedDeliveryDate) return false;
        const eta = new Date(p.estimatedDeliveryDate);
        return eta.getTime() < now.getTime() && !["DELIVERED", "CANCELLED"].includes(p.currentStatus as string);
      })
      .sort((a, b) => new Date(a.estimatedDeliveryDate).getTime() - new Date(b.estimatedDeliveryDate).getTime());

    const inTransit =
      (byStatus["DISPATCHED"] ?? 0) + (byStatus["IN_TRANSIT"] ?? 0) + (byStatus["ARRIVED"] ?? 0) + (byStatus["CUSTOMS"] ?? 0);

    // Creation counts for the last 14 days.
    const created = parcels.map((p) => new Date(p.createdAt).getTime());
    const labels: string[] = [];
    const days = [...Array(14)].map((_, i) => {
      const start = new Date(now.getTime() - (13 - i) * dayMs);
      start.setHours(0, 0, 0, 0);
      labels.push(fmtShort(start));
      const end = start.getTime() + dayMs;
      return created.filter((t) => t >= start.getTime() && t < end).length;
    });
    const created14 = days.reduce((a, b) => a + b, 0);

    return {
      total,
      byStatus,
      deliveredRatio,
      delivered: delivered.length,
      avgDays,
      medDays,
      onTimeRate,
      onTime,
      atRisk: atRiskList.length,
      atRiskList,
      inTransit,
      spark14: days,
      sparkLabels: labels,
      created14,
    };
  }, [parcels]);

  /* -------------------------- Table data + filtering ------------------------ */
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return parcels;
    return parcels.filter((p) => {
      const sender = (p.sender?.name ?? "").toLowerCase();
      const receiver = (p.receiver?.name ?? "").toLowerCase();
      const tid = (p.trackingId ?? "").toLowerCase();
      const status = (p.currentStatus ?? "").toLowerCase();
      return tid.includes(q) || sender.includes(q) || receiver.includes(q) || status.includes(q);
    });
  }, [parcels, search]);

  const tableRows = useMemo(
    () => [...filtered].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 8),
    [filtered]
  );

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied");
    } catch {
      toast.error("Copy failed");
    }
  };

  const openDetails = async (p: IParcel) => {
    setDetailsParcel(p);
    setTmDetails(null);

    // Attempt to enrich transport means if we only have an id/slim object
    const tmRef: any = p.transportMeans;
    const id = typeof tmRef === "string" ? tmRef : (tmRef?._id as string | undefined);

    if (id) {
      setTmLoading(true);
      try {
        const res = await api.get(`/transportMeans/${id}`);
        const tm: ITransportMeansFull = res.data.transportMeans ?? res.data;
        if (tm && tm._id) setTmDetails(tm);
      } catch {
        // Silently ignore; we'll still show whatever we have
      } finally {
        setTmLoading(false);
      }
    }
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const openCount = analytics.total - (analytics.byStatus["DELIVERED"] ?? 0) - (analytics.byStatus["CANCELLED"] ?? 0);

  /* -------------------------------- Render -------------------------------- */
  return (
    <div className="admin-page-container">
      <AdminPageHeader
        title={greeting}
        description={`${today} · Here's what's moving across your network.`}
        secondaryActions={[
          {
            label: "Public tracking",
            icon: <ArrowUpRight className="h-4 w-4" />,
            onClick: () => window.open("/tracking", "_blank", "noopener"),
          },
        ]}
        primaryAction={{
          label: "Manage parcels",
          icon: <ArrowRight className="h-4 w-4" />,
          onClick: () => router.push("/admin-dashboard/parcels"),
        }}
      />

      {loading ? (
        <div className="grid gap-4 lg:grid-cols-12" aria-busy="true">
          <div className={`${panel} h-72 animate-pulse bg-[var(--surface-muted)] lg:col-span-8`} />
          <div className={`${panel} h-72 animate-pulse bg-[var(--surface-muted)] lg:col-span-4`} />
          <div className={`${panel} h-80 animate-pulse bg-[var(--surface-muted)] lg:col-span-12`} />
        </div>
      ) : parcels.length === 0 ? (
        <div className={`${panel} flex flex-col items-center px-6 py-20 text-center`}>
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--surface-muted)] text-[var(--text-faint)]">
            <PackageSearch className="h-6 w-6" strokeWidth={1.5} />
          </span>
          <h2 className="mt-5 text-base font-semibold">No parcels yet</h2>
          <p className="mt-1 max-w-sm text-sm text-[var(--text-muted)]">
            When shipments start flowing, you&apos;ll see live analytics, trends and recent activity here.
          </p>
          <Link
            href="/admin-dashboard/parcels"
            className="mt-6 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--brand-navy)] px-3.5 text-[13px] font-medium text-white hover:brightness-125"
          >
            Create the first parcel
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Headline metric + KPIs */}
          <div className="grid gap-4 lg:grid-cols-12">
            <section className={`${panel} p-6 lg:col-span-8`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[13px] text-[var(--text-muted)]">Shipments in motion</p>
                  <p className="mt-1 text-5xl font-semibold tabular-nums tracking-[-0.03em]">{analytics.inTransit}</p>
                  <p className="mt-2 text-[13px] text-[var(--text-muted)]">
                    <span className="font-medium text-[var(--text-strong)]">{openCount}</span> open of{" "}
                    <span className="font-medium text-[var(--text-strong)]">{analytics.total}</span> total parcels
                  </p>
                </div>
                <div className="rounded-lg bg-[var(--surface-page)] px-3 py-2 text-right">
                  <p className="text-[11px] text-[var(--text-faint)]">Created · last 14 days</p>
                  <p className="text-lg font-semibold tabular-nums">{analytics.created14}</p>
                </div>
              </div>
              <div className="relative mt-6">
                <AreaChart values={analytics.spark14} labels={analytics.sparkLabels} />
                {analytics.created14 === 0 && (
                  <p className="absolute inset-x-0 top-14 text-center text-[13px] text-[var(--text-faint)]">
                    No new parcels in the last 14 days
                  </p>
                )}
              </div>
            </section>

            <section className={`${panel} divide-y divide-[var(--border-subtle)] lg:col-span-4`}>
              <div className="p-5">
                <div className="flex items-center justify-between text-[13px] text-[var(--text-muted)]">
                  Delivered
                  <CheckCircle2 className="h-4 w-4 text-[var(--brand-navy)]" strokeWidth={1.75} />
                </div>
                <p className="mt-1 text-2xl font-semibold tabular-nums">{pct(analytics.deliveredRatio)}</p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                  <div className="h-full rounded-full bg-[var(--brand-navy)]" style={{ width: pct(analytics.deliveredRatio) }} />
                </div>
                <p className="mt-2 text-xs text-[var(--text-faint)]">
                  {analytics.delivered} delivered · {analytics.delivered ? `${pct(analytics.onTimeRate)} on time` : "no deliveries yet"}
                </p>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between text-[13px] text-[var(--text-muted)]">
                  Avg. delivery time
                  <Clock3 className="h-4 w-4 text-[var(--text-faint)]" strokeWidth={1.75} />
                </div>
                <p className="mt-1 text-2xl font-semibold tabular-nums">
                  {analytics.avgDays ? `${analytics.avgDays.toFixed(1)} days` : "—"}
                </p>
                <p className="mt-1 text-xs text-[var(--text-faint)]">
                  {analytics.medDays ? `Median ${analytics.medDays.toFixed(1)} days, pickup to delivery` : "Needs pickup and delivery dates"}
                </p>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between text-[13px] text-[var(--text-muted)]">
                  Past ETA
                  <AlertTriangle
                    className={`h-4 w-4 ${analytics.atRisk ? "text-[var(--accent-red)]" : "text-[var(--text-faint)]"}`}
                    strokeWidth={1.75}
                  />
                </div>
                <p className={`mt-1 text-2xl font-semibold tabular-nums ${analytics.atRisk ? "text-[var(--accent-red)]" : ""}`}>
                  {analytics.atRisk}
                </p>
                <p className="mt-1 text-xs text-[var(--text-faint)]">
                  {analytics.atRisk ? "Open parcels whose estimated delivery has passed" : "Everything is on schedule"}
                </p>
              </div>
            </section>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* Recent shipments */}
            <section className={`${panel} min-w-0 lg:col-span-8`}>
              <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-[15px] font-semibold">Recent shipments</h2>
                  <p className="text-xs text-[var(--text-faint)]">
                    {search ? `${filtered.length} match${filtered.length === 1 ? "" : "es"}` : "Latest parcels created"}
                  </p>
                </div>
                <div className="relative sm:w-64">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-faint)]" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Filter by ID, name or status"
                    aria-label="Filter recent shipments"
                    className="h-9 w-full rounded-lg border border-[var(--border-subtle)] bg-white pl-8 pr-3 text-[13px] outline-none placeholder:text-[var(--text-faint)] focus:border-[var(--brand-navy)] focus:ring-2 focus:ring-[var(--brand-navy)]/10"
                  />
                </div>
              </div>

              <DataTable containerClassName="!rounded-none !border-0" minWidth={640}>
                <TableHead sticky={false}>
                  <tr>
                    <TableHeader>Tracking ID</TableHeader>
                    <TableHeader>Route</TableHeader>
                    <TableHeader>Status</TableHeader>
                    <TableHeader>Created</TableHeader>
                    <TableHeader align="right">
                      <span className="sr-only">Actions</span>
                    </TableHeader>
                  </tr>
                </TableHead>
                <TableBody>
                  {tableRows.length === 0 ? (
                    <tr>
                      <TableCell colSpan={5} className="py-10 text-center text-[var(--text-muted)]">
                        No parcels match “{search}”.
                      </TableCell>
                    </tr>
                  ) : (
                    tableRows.map((p) => (
                      <TableRow key={String(p._id)} onClick={() => openDetails(p)}>
                        <TableCell>
                          <span className="font-mono text-[12px] font-medium">{p.trackingId}</span>
                          <span className="mt-0.5 block truncate text-xs text-[var(--text-faint)]">
                            {p.sender?.name ?? "—"} → {p.receiver?.name ?? "—"}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="block max-w-[220px] truncate">{p.fromLocation || "—"}</span>
                          <span className="block max-w-[220px] truncate text-xs text-[var(--text-faint)]">to {p.toLocation || "—"}</span>
                        </TableCell>
                        <TableCell>
                          <StatusPill status={p.currentStatus as string} />
                        </TableCell>
                        <TableCell className="whitespace-nowrap text-[var(--text-muted)]">{relative(p.createdAt)}</TableCell>
                        <TableCell className="text-right">
                          <div onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
                            <Menu shadow="md" width={200} position="bottom-end" withinPortal>
                              <Menu.Target>
                                <button
                                  type="button"
                                  aria-label={`Actions for ${p.trackingId}`}
                                  className="grid h-8 w-8 place-items-center rounded-lg text-[var(--text-faint)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-strong)]"
                                >
                                  <MoreHorizontal className="h-4 w-4" />
                                </button>
                              </Menu.Target>
                              <Menu.Dropdown>
                                <Menu.Item leftSection={<Eye className="h-4 w-4" />} onClick={() => openDetails(p)}>
                                  View details
                                </Menu.Item>
                                <Menu.Item leftSection={<Copy className="h-4 w-4" />} onClick={() => copy(p.trackingId)}>
                                  Copy tracking ID
                                </Menu.Item>
                                <Menu.Item
                                  leftSection={<ArrowUpRight className="h-4 w-4" />}
                                  onClick={() => window.open(`/tracking?trackingId=${encodeURIComponent(p.trackingId)}`, "_blank", "noopener")}
                                >
                                  Open public tracking
                                </Menu.Item>
                              </Menu.Dropdown>
                            </Menu>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </DataTable>

              <div className="border-t border-[var(--border-subtle)] px-5 py-3">
                <Link
                  href="/admin-dashboard/parcels"
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--brand-navy)] hover:underline"
                >
                  View all parcels
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>

            <div className="space-y-4 lg:col-span-4">
              {/* Status distribution */}
              <section className={`${panel} p-5`}>
                <h2 className="text-[15px] font-semibold">Status breakdown</h2>
                <div className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-[var(--surface-muted)]" role="img" aria-label="Parcel status distribution">
                  {STATUS_META.map((m) => {
                    const n = analytics.byStatus[m.key] ?? 0;
                    return n ? (
                      <div key={m.key} style={{ width: `${(n / analytics.total) * 100}%`, background: m.dot }} title={`${m.label}: ${n}`} />
                    ) : null;
                  })}
                </div>
                <ul className="mt-4 space-y-2.5">
                  {STATUS_META.map((m) => {
                    const n = analytics.byStatus[m.key] ?? 0;
                    return (
                      <li key={m.key} className="flex items-center gap-2.5 text-[13px]">
                        <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: m.dot }} aria-hidden />
                        <span className={`flex-1 ${n ? "" : "text-[var(--text-faint)]"}`}>{m.label}</span>
                        <span className="tabular-nums text-[var(--text-faint)]">{n ? pct(n / analytics.total) : ""}</span>
                        <span className={`w-6 text-right font-medium tabular-nums ${n ? "" : "text-[var(--text-faint)]"}`}>{n}</span>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* Needs attention */}
              <section className={panel}>
                <div className="flex items-center justify-between px-5 pt-5">
                  <h2 className="text-[15px] font-semibold">Needs attention</h2>
                  {analytics.atRisk > 0 && (
                    <span className="rounded-full bg-[var(--accent-red-50)] px-2 py-0.5 text-xs font-medium text-[var(--accent-red)]">
                      {analytics.atRisk}
                    </span>
                  )}
                </div>
                {analytics.atRiskList.length === 0 ? (
                  <div className="flex items-center gap-3 px-5 pb-5 pt-3 text-[13px] text-[var(--text-muted)]">
                    <CheckCircle2 className="h-5 w-5 text-[var(--brand-navy)]" strokeWidth={1.75} />
                    No overdue shipments.
                  </div>
                ) : (
                  <ul className="mt-2 divide-y divide-[var(--border-subtle)] pb-1">
                    {analytics.atRiskList.slice(0, 5).map((p) => {
                      const daysLate = Math.max(1, Math.round((Date.now() - new Date(p.estimatedDeliveryDate).getTime()) / dayMs));
                      return (
                        <li key={String(p._id)}>
                          <button
                            type="button"
                            onClick={() => openDetails(p)}
                            className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-[var(--surface-muted)]"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-mono text-[12px] font-medium">{p.trackingId}</p>
                              <p className="truncate text-xs text-[var(--text-faint)]">{statusMeta(p.currentStatus as string).label} · {p.toLocation || "—"}</p>
                            </div>
                            <span className="shrink-0 text-xs font-medium text-[var(--accent-red)]">{daysLate}d late</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            </div>
          </div>
        </div>
      )}

      {/* Details Modal — FULL parcel data */}
      <AdminModal
        opened={!!detailsParcel}
        onClose={() => {
          setDetailsParcel(null);
          setTmDetails(null);
        }}
        size={900}
        icon={<PackageSearch />}
        title={<span className="font-mono text-[16px]">{detailsParcel?.trackingId ?? "Parcel details"}</span>}
        description={detailsParcel?.description || "Shipment details"}
        meta={detailsParcel ? <span className="mt-1 shrink-0"><StatusPill status={detailsParcel.currentStatus as string} /></span> : null}
      >
        {detailsParcel && (
          <div>
            {/* Summary */}
            <SimpleGrid cols={{ base: 1, sm: 3 }} className="mb-3">
              <div>
                <Text size="sm" c="dimmed">Tracking ID</Text>
                <Group gap="xs">
                  <Text fw={600}>{detailsParcel.trackingId}</Text>
                  <Button size="xs" variant="subtle" onClick={() => copy(detailsParcel.trackingId)}>
                    copy
                  </Button>
                </Group>
              </div>
              <div>
                <Text size="sm" c="dimmed">Created</Text>
                <Text>{fmtDateTime(detailsParcel.createdAt)}</Text>
              </div>
              <div>
                <Text size="sm" c="dimmed">Updated</Text>
                <Text>{fmtDateTime(detailsParcel.updatedAt)}</Text>
              </div>
            </SimpleGrid>

            <Divider my="sm" />

            {/* Shipping / Package */}
            <SimpleGrid cols={{ base: 1, sm: 3 }} className="mb-3">
              <div>
                <Text size="sm" c="dimmed">Pickup</Text>
                <Text>{fmtDateTime(detailsParcel.pickupDate)}</Text>
              </div>
              <div>
                <Text size="sm" c="dimmed">ETA</Text>
                <Text>{fmtDateTime(detailsParcel.estimatedDeliveryDate)}</Text>
              </div>
              <div>
                <Text size="sm" c="dimmed">Delivered</Text>
                <Text>{fmtDateTime(detailsParcel.actualDeliveryDate)}</Text>
              </div>
            </SimpleGrid>

            <SimpleGrid cols={{ base: 1, sm: 2 }} className="mb-3">
              <div>
                <Text size="sm" c="dimmed">From</Text>
                <Text>{detailsParcel.fromLocation || "—"}</Text>
              </div>
              <div>
                <Text size="sm" c="dimmed">To</Text>
                <Text>{detailsParcel.toLocation || "—"}</Text>
              </div>
            </SimpleGrid>

            <SimpleGrid cols={{ base: 1, sm: 3 }} className="mb-3">
              <div>
                <Text size="sm" c="dimmed">Weight</Text>
                <Text>{detailsParcel.weight ?? "—"}</Text>
              </div>
              <div>
                <Text size="sm" c="dimmed">Dimensions</Text>
                <Text>{detailsParcel.dimensions || "—"}</Text>
              </div>
              <div>
                <Text size="sm" c="dimmed">Description</Text>
                <Text>{detailsParcel.description || "—"}</Text>
              </div>
            </SimpleGrid>

            <Divider my="sm" />

            {/* Transport Means */}
            <div className="mb-3">
              <Group mb={6}>
                <LuExternalLink />
                <Text fw={600}>Transport Means</Text>
                {tmLoading && <Badge variant="light">loading…</Badge>}
              </Group>

              <SimpleGrid cols={{ base: 1, sm: 3 }}>
                <div>
                  <Text size="sm" c="dimmed">Name</Text>
                  <Text fw={600}>
                    {tmDetails?.name ||
                      (typeof (detailsParcel.transportMeans as any)?.name === "string"
                        ? (detailsParcel.transportMeans as any).name
                        : typeof detailsParcel.transportMeans === "string"
                          ? "—"
                          : (detailsParcel.transportMeans as any)?.name || "—")}
                  </Text>
                </div>
                <div>
                  <Text size="sm" c="dimmed">Type</Text>
                  <Text>
                    {tmDetails?.type ||
                      (typeof (detailsParcel.transportMeans as any)?.type === "string"
                        ? (detailsParcel.transportMeans as any).type
                        : "—")}
                  </Text>
                </div>
                <div>
                  <Text size="sm" c="dimmed">Status</Text>
                  <Badge color={tmDetails?.active ? "green" : "red"} variant="light">
                    {tmDetails?.active ? "Active" : tmDetails ? "Inactive" : "—"}
                  </Badge>
                </div>
              </SimpleGrid>

              {tmDetails && (
                <>
                  <SimpleGrid cols={{ base: 1, sm: 3 }} mt="sm">
                    <div>
                      <Text size="sm" c="dimmed">Capacity</Text>
                      <Text>{tmDetails.capacity}</Text>
                    </div>
                    <div>
                      <Text size="sm" c="dimmed">Estimated Time</Text>
                      <Text>{tmDetails.estimatedTime}</Text>
                    </div>
                    <div>
                      <Text size="sm" c="dimmed">Cost per Km</Text>
                      <Text>{tmDetails.costPerKm}</Text>
                    </div>
                  </SimpleGrid>

                  <SimpleGrid cols={{ base: 1, sm: 2 }} mt="sm">
                    <div>
                      <Text size="sm" c="dimmed">Availability</Text>
                      <Text>{fmtDateTime(tmDetails.availabilityDate)}</Text>
                    </div>
                    <div>
                      <Text size="sm" c="dimmed">Last Maintenance</Text>
                      <Text>{fmtDateTime(tmDetails.lastMaintenanceDate)}</Text>
                    </div>
                  </SimpleGrid>

                  {(tmDetails.description || tmDetails.createdAt || tmDetails.updatedAt) && (
                    <>
                      <Divider my="sm" />
                      <SimpleGrid cols={{ base: 1, sm: 3 }}>
                        <div className="sm:col-span-3">
                          <Text size="sm" c="dimmed">Description</Text>
                          <Text>{tmDetails.description || "—"}</Text>
                        </div>
                        <div>
                          <Text size="sm" c="dimmed">TM Created</Text>
                          <Text>{fmtDateTime(tmDetails.createdAt)}</Text>
                        </div>
                        <div>
                          <Text size="sm" c="dimmed">TM Updated</Text>
                          <Text>{fmtDateTime(tmDetails.updatedAt)}</Text>
                        </div>
                      </SimpleGrid>
                    </>
                  )}
                </>
              )}
            </div>

            <Divider my="sm" />

            {/* Contacts */}
            <SimpleGrid cols={{ base: 1, sm: 2 }} className="mb-3">
              <div>
                <Text fw={600} mb={6}>Sender</Text>
                <Accordion variant="separated">
                  <Accordion.Item value="sender">
                    <Accordion.Control>
                      {detailsParcel.sender?.name} • {detailsParcel.sender?.email}
                    </Accordion.Control>
                    <Accordion.Panel>
                      <SimpleGrid cols={{ base: 1, sm: 2 }}>
                        <div><Text size="sm" c="dimmed">Name</Text><Text>{detailsParcel.sender?.name}</Text></div>
                        <div><Text size="sm" c="dimmed">Email</Text><Text>{detailsParcel.sender?.email}</Text></div>
                        <div><Text size="sm" c="dimmed">Phone</Text><Text>{detailsParcel.sender?.phone}</Text></div>
                        <div><Text size="sm" c="dimmed">Address</Text><Text>{detailsParcel.sender?.address}</Text></div>
                        <div><Text size="sm" c="dimmed">City</Text><Text>{detailsParcel.sender?.city}</Text></div>
                        <div><Text size="sm" c="dimmed">State</Text><Text>{detailsParcel.sender?.state}</Text></div>
                        <div><Text size="sm" c="dimmed">Postal Code</Text><Text>{detailsParcel.sender?.postalCode}</Text></div>
                        <div><Text size="sm" c="dimmed">Country</Text><Text>{detailsParcel.sender?.country}</Text></div>
                      </SimpleGrid>
                    </Accordion.Panel>
                  </Accordion.Item>
                </Accordion>
              </div>

              <div>
                <Text fw={600} mb={6}>Receiver</Text>
                <Accordion variant="separated">
                  <Accordion.Item value="receiver">
                    <Accordion.Control>
                      {detailsParcel.receiver?.name} • {detailsParcel.receiver?.email}
                    </Accordion.Control>
                    <Accordion.Panel>
                      <SimpleGrid cols={{ base: 1, sm: 2 }}>
                        <div><Text size="sm" c="dimmed">Name</Text><Text>{detailsParcel.receiver?.name}</Text></div>
                        <div><Text size="sm" c="dimmed">Email</Text><Text>{detailsParcel.receiver?.email}</Text></div>
                        <div><Text size="sm" c="dimmed">Phone</Text><Text>{detailsParcel.receiver?.phone}</Text></div>
                        <div><Text size="sm" c="dimmed">Address</Text><Text>{detailsParcel.receiver?.address}</Text></div>
                        <div><Text size="sm" c="dimmed">City</Text><Text>{detailsParcel.receiver?.city}</Text></div>
                        <div><Text size="sm" c="dimmed">State</Text><Text>{detailsParcel.receiver?.state}</Text></div>
                        <div><Text size="sm" c="dimmed">Postal Code</Text><Text>{detailsParcel.receiver?.postalCode}</Text></div>
                        <div><Text size="sm" c="dimmed">Country</Text><Text>{detailsParcel.receiver?.country}</Text></div>
                      </SimpleGrid>
                    </Accordion.Panel>
                  </Accordion.Item>
                </Accordion>
              </div>
            </SimpleGrid>

            {/* Images */}
            {Array.isArray(detailsParcel.imageUrls) && detailsParcel.imageUrls.length ? (
              <>
                <Divider my="sm" />
                <Group mb={8}>
                  <LuImage />
                  <Text fw={600}>Package Images</Text>
                  <Badge variant="light">{detailsParcel.imageUrls.length}</Badge>
                </Group>

                {/*
                  Normalize any asset shape → string URL, filter out nulls,
                  then render with proper string types for <a href> and <img src>.
                */}
                <SimpleGrid cols={{ base: 2, sm: 3, md: 4 }} spacing="sm">
                  {detailsParcel.imageUrls
                    .map((asset) => toImageUrl(asset as any))
                    .filter((u): u is string => typeof u === "string" && u.length > 0)
                    .map((u, i) => (
                      <a key={i} href={u} target="_blank" rel="noreferrer" className="block">
                        <SafeImage src={u} alt={`image ${i + 1}`} height={140} />
                      </a>
                    ))}
                </SimpleGrid>
              </>
            ) : null}

            {/* Timeline */}
            {detailsParcel.timelines?.length ? (
              <>
                <Divider my="sm" />
                <Group mb={8}>
                  <RiMapPinTimeLine />
                  <Text fw={600}>Shipment Timeline</Text>
                  <Badge variant="light">{detailsParcel.timelines.length}</Badge>
                </Group>
                <div className="space-y-6">
                  {[...detailsParcel.timelines]
                    .sort((a, b) => new Date(b.timelineDate).getTime() - new Date(a.timelineDate).getTime())
                    .map((t, idx) => (
                      <div key={idx} className="rounded-xl p-12px">
                        <Group justify="space-between" align="start" mb={4}>
                          <Group gap="xs">
                            <Badge
                              variant="light"
                              color={STATUS_COLOR[t.status as StatusKey] ?? "gray"}
                            >
                              {t.status}
                            </Badge>
                            {t.sendEmail && <Badge color="green">Notified</Badge>}
                          </Group>
                          <Text size="sm" c="dimmed">{fmtDateTime(t.timelineDate)}</Text>
                        </Group>
                        <Text className="mb-1">{t.message}</Text>
                        {t.location && (
                          <Text size="sm" c="dimmed">
                            Location: {t.location}
                          </Text>
                        )}
                        <Divider mt="sm" />
                      </div>
                    ))}
                </div>
              </>
            ) : null}

            {/* Live Routes */}
            {detailsParcel.liveRoutes?.length ? (
              <>
                <Divider my="sm" />
                <Group mb={8}>
                  <LuMap />
                  <Text fw={600}>Live Routes</Text>
                  <Badge variant="light">{detailsParcel.liveRoutes.length}</Badge>
                </Group>
                <Table.ScrollContainer minWidth={700}>
                  <Table withColumnBorders={false} withRowBorders highlightOnHover>
                    <Table.Thead>
                      <Table.Tr>
                        <Table.Th>Latitude</Table.Th>
                        <Table.Th>Longitude</Table.Th>
                        <Table.Th>Timestamp</Table.Th>
                        <Table.Th>Visible</Table.Th>
                        <Table.Th>Notified</Table.Th>
                      </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                      {[...detailsParcel.liveRoutes]
                        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                        .map((r, i) => (
                          <Table.Tr key={i}>
                            <Table.Td>{r.latitude}</Table.Td>
                            <Table.Td>{r.longitude}</Table.Td>
                            <Table.Td>{fmtDateTime(r.timestamp)}</Table.Td>
                            <Table.Td>
                              <Badge variant="light" color={r.visible ? "green" : "gray"}>
                                {r.visible ? "Yes" : "No"}
                              </Badge>
                            </Table.Td>
                            <Table.Td>
                              <Badge variant="light" color={r.sendEmail ? "green" : "gray"}>
                                {r.sendEmail ? "Yes" : "No"}
                              </Badge>
                            </Table.Td>
                          </Table.Tr>
                        ))}
                    </Table.Tbody>
                  </Table>
                </Table.ScrollContainer>
              </>
            ) : null}
          </div>
        )}
      </AdminModal>
    </div>
  );
}
