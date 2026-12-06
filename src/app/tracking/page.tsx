"use client";

import React, { useMemo, useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { Loader, Progress } from "@mantine/core";
import dynamic from "next/dynamic";
import Layout1 from "@/components/layout/Layout1";
import { api } from "@/api/axios";
import toast from "react-hot-toast";
import { IParcel } from "@/lib/models/parcel.model";
import { ShipmentStatus } from "@/lib/enums/shipment.enum";
import { IssuesApi } from "@/api/issues.api";
import { IIssue } from "@/lib/models/issue.model";
import { IssueType, IssueStatus } from "@/lib/enums/issueType.enum";
import { Badge } from "@/components/ui/badge/Badge";
import { Button } from "@/components/ui/button/Button";
import Link from "next/link";
import {
    FaExclamationTriangle,
    FaCheckCircle,
    FaClock,
    FaTimesCircle,
    FaCopy,
    FaUpload,
    FaTrash,
} from "react-icons/fa";
import { handleApiError } from "@/utils/error-handler";
import { PaymentMethodsApi } from "@/api/paymentMethods.api";
import { IPaymentMethod } from "@/lib/models/paymentMethod.model";
import { PaymentMethodType } from "@/lib/enums/paymentMethodType.enum";
import { Modal } from "@/components/ui/modal/Modal";
import { Select } from "@/components/ui/select/Select";
import { TextInput } from "@/components/ui/input/TextInput";
import { uploadToCloudinary } from "@/utils/upload-to-cloudinary";
import { Card } from "@/components/ui/card/Card";
import { Container, Eyebrow, GridBackdrop, buttonClass } from "@/components/site/ui";
import {
    type LucideIcon,
    ArrowRight,
    Ban,
    Bell,
    Building2,
    Check,
    CircleCheck,
    Clock,
    Copy,
    CreditCard,
    HelpCircle,
    Loader2,
    Mail,
    MapPin,
    Package,
    Phone,
    Search,
    SearchX,
    Shield,
    Truck,
} from "lucide-react";

// Client-only map
const TrackingMap = dynamic(() => import("@/components/features/TrackingMap"), {
    ssr: false,
    loading: () => (
        <div className="flex h-[420px] w-full items-center justify-center bg-neutral-100">
            <Loader size="sm" color="brandOrange" />
        </div>
    ),
});

/* -------------------------------- SafeImage -------------------------------- */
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
    height = 200,
}: {
    src: string;
    alt: string;
    className?: string;
    height?: number;
}) {
    const [imgSrc, setImgSrc] = useState(src);
    useEffect(() => setImgSrc(src), [src]);
    return (
        <img
            src={imgSrc}
            alt={alt}
            loading="lazy"
            onError={() => setImgSrc(FALLBACK_SVG)}
            className={`w-full rounded-lg object-cover !filter-none !invert-0 !mix-blend-normal ${className}`}
            style={{ height }}
        />
    );
}

/* ---------------------------- Status presentation --------------------------- */
// `tone` drives the flat status pill; `headline` is the plain-language summary.
const statusConfig = {
    PENDING: {
        icon: Clock,
        label: "Pending",
        short: "Created",
        headline: "Shipment created",
        tone: "bg-amber-50 text-amber-800 ring-amber-200",
    },
    DISPATCHED: {
        icon: Package,
        label: "Dispatched",
        short: "Dispatched",
        headline: "Dispatched from origin",
        tone: "bg-sky-50 text-sky-800 ring-sky-200",
    },
    IN_TRANSIT: {
        icon: Truck,
        label: "In Transit",
        short: "In transit",
        headline: "On its way",
        tone: "bg-sky-50 text-sky-800 ring-sky-200",
    },
    ARRIVED: {
        icon: Building2,
        label: "Arrived",
        short: "Arrived",
        headline: "Arrived at destination hub",
        tone: "bg-indigo-50 text-indigo-800 ring-indigo-200",
    },
    CUSTOMS: {
        icon: Shield,
        label: "Customs Clearance",
        short: "Customs",
        headline: "Clearing customs",
        tone: "bg-amber-50 text-amber-800 ring-amber-200",
    },
    DELIVERED: {
        icon: CircleCheck,
        label: "Delivered",
        short: "Delivered",
        headline: "Delivered",
        tone: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    },
    CANCELLED: {
        icon: Ban,
        label: "Cancelled",
        short: "Cancelled",
        headline: "Shipment cancelled",
        tone: "bg-neutral-100 text-neutral-700 ring-neutral-200",
    },
} as const;

type StatusKey = keyof typeof statusConfig;

const STATUS_STEPS: StatusKey[] = ["PENDING", "DISPATCHED", "IN_TRANSIT", "ARRIVED", "CUSTOMS", "DELIVERED"];

const getStatusMeta = (status: string) =>
    statusConfig[status as StatusKey] ?? {
        icon: Clock,
        label: status,
        short: status,
        headline: status,
        tone: statusConfig.CANCELLED.tone,
    };

/* ------------------------------ Flat primitives ----------------------------- */
const CARD =
    "overflow-hidden rounded-2xl border border-line bg-white";

function Panel({
    title,
    description,
    action,
    children,
    bodyClassName = "p-6",
}: {
    title?: string;
    description?: React.ReactNode;
    action?: React.ReactNode;
    children: React.ReactNode;
    bodyClassName?: string;
}) {
    return (
        <section className={CARD}>
            {title && (
                <header className="flex items-start justify-between gap-4 border-b border-line px-6 py-4">
                    <div className="min-w-0">
                        <h3 className="text-base font-semibold text-neutral-900">{title}</h3>
                        {description && (
                            <p className="mt-0.5 text-sm text-neutral-500">{description}</p>
                        )}
                    </div>
                    {action}
                </header>
            )}
            <div className={bodyClassName}>{children}</div>
        </section>
    );
}

function StatusPill({ status }: { status: string }) {
    const meta = getStatusMeta(status);
    const Icon = meta.icon;
    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${meta.tone}`}
        >
            <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
            {meta.label}
        </span>
    );
}

function PartyBlock({
    role,
    person,
}: {
    role: string;
    person?: { name?: string; email?: string; phone?: string; address?: string } | null;
}) {
    return (
        <div className="px-6 py-5">
            <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">{role}</p>
            <p className="mt-1.5 font-semibold text-neutral-900">{person?.name || "N/A"}</p>
            <div className="mt-2 space-y-1.5 text-sm text-neutral-600">
                {person?.email && (
                    <p className="flex items-center gap-2 break-all">
                        <Mail className="h-4 w-4 shrink-0 text-neutral-400" aria-hidden />
                        {person.email}
                    </p>
                )}
                {person?.phone && (
                    <p className="flex items-center gap-2">
                        <Phone className="h-4 w-4 shrink-0 text-neutral-400" aria-hidden />
                        {person.phone}
                    </p>
                )}
                {person?.address && (
                    <p className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" aria-hidden />
                        {person.address}
                    </p>
                )}
            </div>
        </div>
    );
}

/* -------------------------------- Utilities -------------------------------- */
const formatDate = (date: string | Date) =>
    new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(new Date(date));

const formatDay = (date: string | Date) =>
    new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
    }).format(new Date(date));

const isValidDate = (date: unknown) => !!date && !isNaN(new Date(date as any).getTime());

// "Today" / "In 3 days" for upcoming dates; nothing for past ones.
const relativeDays = (date: string | Date) => {
    const startOf = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const diff = Math.round((startOf(new Date(date)) - startOf(new Date())) / 86_400_000);
    if (diff === 0) return "Today";
    if (diff === 1) return "Tomorrow";
    if (diff > 1) return `In ${diff} days`;
    return "";
};

const formatMoney = (n: number) => {
    const v = Number.isFinite(n) ? n : 0;
    return `$${v.toFixed(2)}`;
};

const normalizeImages = (arr: any[] | undefined | null): string[] =>
    (arr || [])
        .map((x: any) => (typeof x === "string" ? x : x?.url))
        .filter(Boolean);

const normalizeRoutes = (arr: any[] | undefined | null) =>
    (arr || [])
        .map((r: any) => ({
            latitude: Number(r?.latitude),
            longitude: Number(r?.longitude),
            timestamp: r?.timestamp,
            _id: r?._id,
            visible: r?.visible !== false, // default to visible
            sendEmail: Boolean(r?.sendEmail ?? r?.sentEmail),
        }))
        .filter((r) => Number.isFinite(r.latitude) && Number.isFinite(r.longitude));

const normalizeSendEmailFlag = (t: any) => Boolean(t?.sendEmail ?? t?.sentEmail);

const transportDisplay = (tm: any) => {
    if (!tm) return { name: "N/A", type: "N/A" };
    if (typeof tm === "string") return { name: tm, type: "N/A" };
    return { name: tm?.name ?? "N/A", type: tm?.type ?? "N/A" };
};

function isLikelyImageFile(file: File) {
    return file.type.startsWith("image/");
}

/* -------------------------------- Component -------------------------------- */
export default function TrackingPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [parcelData, setParcelData] = useState<IParcel | null>(null);
  const [error, setError] = useState("");
  const [issues, setIssues] = useState<IIssue[]>([]);
  const [loadingIssues, setLoadingIssues] = useState(false);
  // Payment modal state
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedIssueForPayment, setSelectedIssueForPayment] = useState<IIssue | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<IPaymentMethod[]>([]);
  const [selectedPaymentMethodId, setSelectedPaymentMethodId] = useState<string>("");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<IPaymentMethod | null>(null);

  // Proof of payment upload state
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [proofOfPaymentFile, setProofOfPaymentFile] = useState<File | null>(null);
  const [proofOfPaymentUrl, setProofOfPaymentUrl] = useState<string>("");
  const [uploadingProof, setUploadingProof] = useState(false);
  const [uploadPct, setUploadPct] = useState<number>(0);

  const [submittingPayment, setSubmittingPayment] = useState(false);
  const [copySuccess, setCopySuccess] = useState<Record<string, boolean>>({});

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm({
    defaultValues: {
      trackingId: "",
    },
  });

  const trackingId = watch("trackingId");

  // Deep link: /tracking?trackingId=… (used by the home page search and payment/issue redirects).
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("trackingId")?.trim();
    if (id) {
      reset({ trackingId: id });
      handleTrack({ trackingId: id });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

    const fetchIssues = async (parcelId: string) => {
        setLoadingIssues(true);
        try {
            const issuesList = await IssuesApi.getByParcel(parcelId);
            setIssues(issuesList.filter((issue) => issue.showToCustomer));
        } catch (error) {
            console.error("Failed to fetch issues:", error);
        } finally {
            setLoadingIssues(false);
        }
    };

    const getIssueTypeColor = (type: IssueType): string => {
        const colors: Record<string, string> = {
            ADDRESS_RECIPIENT: "red",
            PICKUP: "yellow",
            PACKAGING_DAMAGE: "orange",
            PROHIBITED_RESTRICTED: "red",
            PAYMENT_FRAUD: "red",
            OPERATIONAL_HUB: "blue",
            DELIVERY_PROOF: "yellow",
            RETURNS: "purple",
            INSURANCE_CLAIMS: "blue",
            COMPLIANCE: "orange",
            PARTNER_LINEHAUL: "blue",
            TECH_RELIABILITY: "purple",
            OTHER: "gray",
        };
        return colors[type] || "gray";
    };

    const getIssueStatusIcon = (status: IssueStatus) => {
        switch (status) {
            case IssueStatus.RESOLVED:
                return <FaCheckCircle className="text-green-500" size={16} />;
            case IssueStatus.IN_PROGRESS:
                return <FaClock className="text-yellow-500" size={16} />;
            case IssueStatus.CLOSED:
                return <FaTimesCircle className="text-gray-500" size={16} />;
            default:
                return <FaExclamationTriangle className="text-red-500" size={16} />;
        }
    };

    const handleTrack = async (data: { trackingId: string }) => {
        if (!data.trackingId?.trim()) return;

        setIsLoading(true);
        setError("");
        setParcelData(null);

        try {
            const res = await api.get(`/tracking/${encodeURIComponent(data.trackingId.trim())}`);
            const parcel: IParcel = res.data.parcel;
            setParcelData(parcel);

            // Fetch issues for this parcel
            if (parcel._id) {
                fetchIssues(parcel._id.toString());
            }
        } catch (err: any) {
            const msg =
                err?.response?.data?.message ||
                "Tracking ID not found. Please check your tracking number and try again.";
            setError(msg);
            toast.error(msg);
        } finally {
            setIsLoading(false);
        }
    };

    const requiresCustomsClearance = useMemo(() => {
        if (!parcelData) return false;
        if (parcelData.currentStatus === ShipmentStatus.CUSTOMS) return true;
        return (parcelData.timelines || []).some((t: any) => t?.status === ShipmentStatus.CUSTOMS);
    }, [parcelData]);

    const handleCopy = async (text: string, key: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopySuccess((prev) => ({ ...prev, [key]: true }));
            toast.success("Copied to clipboard!");
            setTimeout(() => {
                setCopySuccess((prev) => ({ ...prev, [key]: false }));
            }, 1500);
        } catch (error) {
            toast.error("Failed to copy");
        }
    };

    const fetchPaymentMethods = async () => {
        try {
            const methods = await PaymentMethodsApi.getActive();

            // Extra safety: only show active ones (in case API returns mixed)
            const active = (methods || []).filter((m) => m?.status !== false);
            setPaymentMethods(active);

            if (active.length > 0) {
                const defaultMethod = active.find((pm) => pm.isDefault);
                setSelectedPaymentMethodId(
                    defaultMethod?._id.toString() || active[0]._id.toString()
                );
            } else {
                setSelectedPaymentMethodId("");
            }
        } catch (error) {
            console.error("Failed to fetch payment methods:", error);
            setPaymentMethods([]);
            setSelectedPaymentMethodId("");
        }
    };

    useEffect(() => {
        if (paymentModalOpen) fetchPaymentMethods();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [paymentModalOpen]);

    useEffect(() => {
        if (selectedPaymentMethodId) {
            const method = paymentMethods.find((pm) => pm._id.toString() === selectedPaymentMethodId);
            setSelectedPaymentMethod(method || null);
        } else {
            setSelectedPaymentMethod(null);
        }
    }, [selectedPaymentMethodId, paymentMethods]);

    const resetPaymentModalState = () => {
        setPaymentModalOpen(false);
        setSelectedIssueForPayment(null);
        setSelectedPaymentMethodId("");
        setSelectedPaymentMethod(null);
        setProofOfPaymentFile(null);
        setProofOfPaymentUrl("");
        setUploadingProof(false);
        setUploadPct(0);
        setCopySuccess({});
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const validateProofFile = (file: File) => {
        // Keep it strict + professional
        const MAX_MB = 10;
        const maxBytes = MAX_MB * 1024 * 1024;

        if (!isLikelyImageFile(file)) {
            toast.error("Please upload an image file (JPG, PNG, WEBP).");
            return false;
        }
        if (file.size > maxBytes) {
            toast.error(`Image is too large. Max size is ${MAX_MB}MB.`);
            return false;
        }
        return true;
    };

    const handleProofUpload = async (file: File) => {
        if (!validateProofFile(file)) return;

        setUploadingProof(true);
        setUploadPct(0);

        try {
            const result = await uploadToCloudinary(file, {
                onProgress: (pct) => setUploadPct(pct),
            });

            setProofOfPaymentUrl(result.url);
            toast.success("Proof of payment uploaded successfully");
        } catch (error) {
            // Most common reason in Next.js: missing NEXT_PUBLIC_ env vars or invalid preset
            handleApiError(
                error,
                "Failed to upload proof of payment. Please try again or paste a direct image URL."
            );
            setProofOfPaymentUrl("");
        } finally {
            setUploadingProof(false);
            setTimeout(() => setUploadPct(0), 600);
        }
    };

    const handleSubmitPayment = async () => {
        if (!selectedIssueForPayment) {
            toast.error("No issue selected.");
            return;
        }
        if (!selectedPaymentMethodId) {
            toast.error("Please select a payment method.");
            return;
        }
        if (!proofOfPaymentUrl?.trim()) {
            toast.error("Please upload proof of payment or paste a valid image URL.");
            return;
        }

        setSubmittingPayment(true);
        try {
            await IssuesApi.submitPayment(
                selectedIssueForPayment._id.toString(),
                selectedPaymentMethodId,
                proofOfPaymentUrl.trim()
            );

            toast.success("Payment submitted successfully! Awaiting admin verification.");

            // Refresh issues
            if (parcelData) await fetchIssues(parcelData._id.toString());

            // Close + reset modal
            resetPaymentModalState();
        } catch (error) {
            handleApiError(error, "Failed to submit payment.");
        } finally {
            setSubmittingPayment(false);
        }
    };

    // Normalize data from API
    const mapRoutes = useMemo(
        () => normalizeRoutes((parcelData as any)?.liveRoutes).filter((r) => r.visible),
        [parcelData]
    );
    const images = useMemo(() => normalizeImages((parcelData as any)?.imageUrls), [parcelData]);
    const { name: carrierName, type: carrierType } = transportDisplay((parcelData as any)?.transportMeans);

    // Payment calculation variables
    const paymentFeePercent = selectedPaymentMethod?.fee || 0; // assumed percent
    const resolutionAmount = selectedIssueForPayment?.resolutionAmount || 0;
    const paymentFeeAmount = resolutionAmount > 0 ? (resolutionAmount * paymentFeePercent) / 100 : 0;
    const totalAmount = resolutionAmount + paymentFeeAmount;

    /* ------------------------ Payment Method Detail UI ------------------------ */
    const FieldRow = ({
        label,
        value,
        copyKey,
        mono,
    }: {
        label: string;
        value?: string | number | null;
        copyKey: string;
        mono?: boolean;
    }) => {
        const v = value === undefined || value === null || String(value).trim() === "" ? "N/A" : String(value);

        return (
            <div className="flex items-start justify-between gap-3 rounded-sm border border-line bg-canvas p-3">
                <div className="min-w-0 flex-1">
                    <p className="mb-1 text-xs text-neutral-600">{label}</p>
                    <p
                        className={`break-words font-medium text-charcoal-700 ${mono ? "font-mono text-sm" : ""}`}
                    >
                        {v}
                    </p>
                </div>

                <Button
                    type="button"
                    variant="subtle"
                    size="xs"
                    onClick={() => (v === "N/A" ? toast.error("Nothing to copy") : handleCopy(v, copyKey))}
                    leftSection={copySuccess[copyKey] ? <FaCheckCircle size={12} /> : <FaCopy size={12} />}
                >
                    {copySuccess[copyKey] ? "Copied" : "Copy"}
                </Button>
            </div>
        );
    };

    const PaymentDetailsCard = ({ pm }: { pm: IPaymentMethod }) => {
        return (
            <Card className="border border-line" withBorder>
                <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-line pb-2">
                        <div>
                            <h4 className="font-semibold text-charcoal-700">Payment details</h4>
                            <p className="mt-1 text-xs text-neutral-500">
                                Use the details below to complete your payment, then upload your proof.
                            </p>
                        </div>
                        <Badge color={pm.status ? "green" : "red"} variant="light" size="sm">
                            {pm.status ? "Active" : "Inactive"}
                        </Badge>
                    </div>

                    {/* Common helpful fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <FieldRow
                            label="Processing Time"
                            value={pm.processingTime || "N/A"}
                            copyKey="processingTime"
                        />
                        {/* <FieldRow
                            label="Fee"
                            value={pm.fee ? `${pm.fee}%` : "0%"}
                            copyKey="fee"
                        /> */}
                    </div>

                    <div className="space-y-3">
                        {pm.type === PaymentMethodType.CRYPTO_WALLET && (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <FieldRow
                                        label="Cryptocurrency"
                                        value={pm.cryptocurrency}
                                        copyKey="cryptocurrency"
                                    />
                                    <FieldRow label="Network" value={pm.network} copyKey="network" />
                                </div>

                                <FieldRow
                                    label="Wallet Address"
                                    value={pm.walletAddress}
                                    copyKey="walletAddress"
                                    mono
                                />

                                {pm.qrCode && (
                                    <div className="rounded-sm border border-line bg-canvas p-3">
                                        <div className="mb-2 flex items-center justify-between">
                                            <div>
                                                <p className="text-xs text-neutral-600">QR Code</p>
                                                <p className="text-sm font-medium text-charcoal-700">
                                                    Scan to pay
                                                </p>
                                            </div>
                                            <Button
                                                type="button"
                                                variant="subtle"
                                                size="xs"
                                                onClick={() => handleCopy(pm.qrCode as any, "qrCode")}
                                                leftSection={copySuccess.qrCode ? <FaCheckCircle size={12} /> : <FaCopy size={12} />}
                                            >
                                                {copySuccess.qrCode ? "Copied" : "Copy Link"}
                                            </Button>
                                        </div>
                                        <SafeImage src={pm.qrCode} alt="Crypto QR Code" height={180} className="max-w-[320px]" />
                                    </div>
                                )}
                            </>
                        )}

                        {pm.type === PaymentMethodType.BANK_ACCOUNT && (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <FieldRow label="Bank Name" value={pm.bankName} copyKey="bankName" />
                                    <FieldRow label="Account Name" value={pm.accountName} copyKey="accountName" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <FieldRow
                                        label="Account Number"
                                        value={pm.accountNumber}
                                        copyKey="accountNumber"
                                        mono
                                    />
                                    <FieldRow
                                        label="Routing Number"
                                        value={pm.routingNumber}
                                        copyKey="routingNumber"
                                        mono
                                    />
                                </div>

                                <FieldRow label="SWIFT Code" value={pm.swiftCode} copyKey="swiftCode" mono />
                            </>
                        )}

                        {pm.type === PaymentMethodType.MOBILE_PAYMENT && (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <FieldRow label="Provider" value={pm.provider} copyKey="provider" />
                                    <FieldRow label="Handle" value={pm.handle} copyKey="handle" mono />
                                </div>
                                <FieldRow label="Email" value={pm.email} copyKey="email" />
                            </>
                        )}
                    </div>
                </div>
            </Card>
        );
    };

    /* ------------------------------ Derived view ------------------------------ */
    const status = parcelData ? String(parcelData.currentStatus) : "";
    const statusMeta = getStatusMeta(status);
    const isCancelled = status === ShipmentStatus.CANCELLED;
    const isDelivered = status === ShipmentStatus.DELIVERED;
    const stepIndex = STATUS_STEPS.indexOf(status as StatusKey);
    // Admin can pin the bar to an exact percentage; otherwise it follows the status steps.
    const manualProgress = (parcelData as any)?.progress;
    const progressPct =
        typeof manualProgress === "number"
            ? Math.min(100, Math.max(0, manualProgress))
            : Math.max(0, stepIndex) / (STATUS_STEPS.length - 1) * 100;

    const sortedTimeline = useMemo(
        () =>
            [...(((parcelData as any)?.timelines as any[]) || [])].sort(
                (a: any, b: any) => new Date(b.timelineDate).getTime() - new Date(a.timelineDate).getTime()
            ),
        [parcelData]
    );
    const latestEvent = sortedTimeline[0];

    // Show the actual delivery scan once delivered; otherwise the estimate.
    const deliveredEvent = sortedTimeline.find((t: any) => t?.status === ShipmentStatus.DELIVERED);
    const etaDate = isDelivered && deliveredEvent ? deliveredEvent.timelineDate : (parcelData as any)?.estimatedDeliveryDate;

    const focusSearch = () => {
        const input = document.getElementById("trackingId") as HTMLInputElement | null;
        input?.focus();
    };

    return (
        <Layout1>
            <div className="w-full max-w-full bg-canvas">
                {/* Search hero */}
                <section className="relative overflow-hidden border-b border-line bg-canvas">
                    <GridBackdrop />
                    <Container className="relative py-14 sm:py-20">
                        <div className="mx-auto max-w-2xl text-center">
                            <Eyebrow>Real-time shipment visibility</Eyebrow>
                            <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
                                Track your shipment.
                            </h1>
                            <p className="mt-4 text-lg text-mute">
                                Enter your tracking number to see live status, route and delivery updates.
                            </p>

                            <form onSubmit={handleSubmit(handleTrack)} className="mt-9">
                                <label htmlFor="trackingId" className="sr-only">
                                    Tracking number
                                </label>
                                <div className="flex flex-col gap-2 rounded-2xl border border-line bg-white p-2 focus-within:border-charcoal-300 focus-within:ring-4 focus-within:ring-charcoal-100 sm:flex-row sm:items-center">
                                    <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                                        <Search className="h-5 w-5 shrink-0 text-faint" aria-hidden />
                                        <input
                                            id="trackingId"
                                            type="text"
                                            {...register("trackingId")}
                                            placeholder="e.g. TRK-1760188433908-D7HUJU"
                                            autoComplete="off"
                                            spellCheck={false}
                                            className="h-12 w-full min-w-0 bg-transparent font-mono text-sm text-ink outline-none placeholder:font-sans placeholder:text-faint sm:text-base"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isLoading || !trackingId?.trim()}
                                        className={buttonClass("dark", "lg", "shrink-0 rounded-xl")}
                                    >
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                                                Tracking…
                                            </>
                                        ) : (
                                            <>
                                                {parcelData ? "Track another" : "Track"}
                                                <ArrowRight className="h-4 w-4" aria-hidden />
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                            <p className="mt-4 text-sm text-faint">
                                Milestones reflect carrier and hub scans. Contact your coordinator for exceptions.
                            </p>
                        </div>
                    </Container>
                </section>

                {/* Results */}
                <section className="py-10 md:py-14">
                    <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
                        {/* Error */}
                        {error && !isLoading && (
                            <div className={`${CARD} mx-auto max-w-2xl p-6 sm:p-8`}>
                                <div className="flex items-start gap-4">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
                                        <SearchX className="h-5 w-5" aria-hidden />
                                    </div>
                                    <div className="min-w-0">
                                        <h2 className="text-lg font-semibold text-neutral-900">
                                            We couldn&apos;t find that shipment
                                        </h2>
                                        <p className="mt-1 text-sm text-neutral-600">{error}</p>
                                    </div>
                                </div>

                                <ul className="mt-6 grid gap-2 text-sm text-neutral-600 sm:grid-cols-2">
                                    {[
                                        "Check the number is entered correctly",
                                        "Remove any extra spaces or characters",
                                        "Make sure a tracking ID has been assigned",
                                        "New shipments can take a few hours to appear",
                                    ].map((tip) => (
                                        <li key={tip} className="flex items-start gap-2 rounded-lg bg-canvas p-3">
                                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-charcoal-700" aria-hidden />
                                            {tip}
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setError("");
                                            reset();
                                            focusSearch();
                                        }}
                                        className="inline-flex h-10 items-center justify-center rounded-lg bg-charcoal-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-charcoal-600"
                                    >
                                        Try again
                                    </button>
                                    <Link
                                        href="/contact"
                                        className="inline-flex h-10 items-center justify-center rounded-lg border border-line px-5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-canvas"
                                    >
                                        Contact support
                                    </Link>
                                </div>
                            </div>
                        )}

                        {/* Loading skeleton */}
                        {isLoading && (
                            <div className="space-y-6" aria-busy="true" aria-live="polite">
                                <span className="sr-only">Fetching tracking information…</span>
                                <div className={`${CARD} animate-pulse p-6 sm:p-8`}>
                                    <div className="h-5 w-28 rounded-full bg-neutral-200" />
                                    <div className="mt-4 h-8 w-64 max-w-full rounded bg-neutral-200" />
                                    <div className="mt-3 h-4 w-80 max-w-full rounded bg-neutral-100" />
                                    <div className="mt-8 flex justify-between gap-2">
                                        {STATUS_STEPS.map((s) => (
                                            <div key={s} className="h-8 w-8 rounded-full bg-neutral-200" />
                                        ))}
                                    </div>
                                </div>
                                <div className="grid gap-6 lg:grid-cols-3">
                                    <div className={`${CARD} h-72 animate-pulse lg:col-span-2`} />
                                    <div className={`${CARD} h-72 animate-pulse`} />
                                </div>
                            </div>
                        )}

                        {parcelData && !isLoading && (
                            <div className="space-y-6">
                                {/* Summary */}
                                <section className={CARD}>
                                    <div className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-start lg:justify-between">
                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <StatusPill status={status} />
                                                <button
                                                    type="button"
                                                    onClick={() => handleCopy(String(parcelData.trackingId), "trackingId")}
                                                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs text-neutral-500 transition-colors hover:bg-canvas hover:text-neutral-900"
                                                    aria-label="Copy tracking number"
                                                >
                                                    {parcelData.trackingId}
                                                    {copySuccess.trackingId ? (
                                                        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden />
                                                    ) : (
                                                        <Copy className="h-3.5 w-3.5" aria-hidden />
                                                    )}
                                                </button>
                                            </div>
                                            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
                                                {statusMeta.headline}
                                            </h2>
                                            {latestEvent?.message && (
                                                <p className="mt-1.5 max-w-xl text-sm text-neutral-600">
                                                    {latestEvent.message}
                                                </p>
                                            )}
                                            {latestEvent && (
                                                <p className="mt-2 flex flex-wrap items-center gap-x-1.5 text-sm text-neutral-500">
                                                    {latestEvent.location && (
                                                        <>
                                                            <MapPin className="h-4 w-4 shrink-0" aria-hidden />
                                                            <span>{latestEvent.location}</span>
                                                            <span aria-hidden>·</span>
                                                        </>
                                                    )}
                                                    <span>Updated {formatDate(latestEvent.timelineDate)}</span>
                                                </p>
                                            )}
                                        </div>

                                        {!isCancelled && isValidDate(etaDate) && (
                                            <div className="shrink-0 rounded-lg bg-canvas p-4 lg:min-w-[220px] lg:text-right">
                                                <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                                                    {isDelivered ? "Delivered on" : "Estimated delivery"}
                                                </p>
                                                <p className="mt-1 text-xl font-semibold text-neutral-900">
                                                    {formatDay(etaDate)}
                                                </p>
                                                {!isDelivered && relativeDays(etaDate) && (
                                                    <p className="mt-0.5 text-sm font-medium text-charcoal-700">
                                                        {relativeDays(etaDate)}
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    {/* Progress stepper */}
                                    <div className="border-t border-line px-4 py-6 sm:px-8">
                                        {isCancelled ? (
                                            <p className="flex items-center gap-2 text-sm text-neutral-600">
                                                <Ban className="h-4 w-4" aria-hidden />
                                                This shipment was cancelled and will not progress further.
                                            </p>
                                        ) : (
                                            <>
                                                <div className="mb-4 flex items-baseline justify-between text-sm">
                                                    <span className="font-medium text-neutral-900">Shipment progress</span>
                                                    <span className="font-semibold tabular-nums text-charcoal-700">
                                                        {Math.round(progressPct)}%
                                                    </span>
                                                </div>
                                                <div className="relative">
                                                <div
                                                    role="progressbar"
                                                    aria-label="Shipment progress"
                                                    aria-valuemin={0}
                                                    aria-valuemax={100}
                                                    aria-valuenow={Math.round(progressPct)}
                                                    className="absolute top-4 h-0.5 -translate-y-1/2 bg-neutral-200"
                                                    style={{
                                                        left: `${50 / STATUS_STEPS.length}%`,
                                                        right: `${50 / STATUS_STEPS.length}%`,
                                                    }}
                                                >
                                                    <div
                                                        className="h-full bg-charcoal-700 transition-[width] duration-500"
                                                        style={{ width: `${progressPct}%` }}
                                                    />
                                                </div>
                                                <ol className="flex items-start" aria-label="Shipment steps">
                                                    {STATUS_STEPS.map((step, i) => {
                                                        const meta = statusConfig[step];
                                                        const Icon = meta.icon;
                                                        const done = i < stepIndex || (isDelivered && i === stepIndex);
                                                        const current = i === stepIndex && !isDelivered;
                                                        const reached = i <= stepIndex;
                                                        return (
                                                            <li
                                                                key={step}
                                                                className="relative flex flex-1 flex-col items-center text-center"
                                                                aria-current={current ? "step" : undefined}
                                                            >
                                                                <span
                                                                    className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                                                                        done
                                                                            ? "bg-charcoal-700 text-white"
                                                                            : current
                                                                                ? "bg-ember-500 text-ink ring-4 ring-ember-500/25"
                                                                                : "bg-white text-neutral-400 ring-1 ring-inset ring-neutral-200"
                                                                    }`}
                                                                >
                                                                    {done ? (
                                                                        <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                                                                    ) : (
                                                                        <Icon className="h-4 w-4" strokeWidth={2} aria-hidden />
                                                                    )}
                                                                </span>
                                                                <span
                                                                    className={`mt-2 hidden text-xs sm:block ${
                                                                        reached
                                                                            ? "font-medium text-neutral-900"
                                                                            : "text-neutral-500"
                                                                    }`}
                                                                >
                                                                    {meta.short}
                                                                </span>
                                                                <span className="sr-only">
                                                                    {meta.label}
                                                                    {done ? " (completed)" : current ? " (current)" : ""}
                                                                </span>
                                                            </li>
                                                        );
                                                    })}
                                                </ol>
                                                </div>
                                                {stepIndex >= 0 && (
                                                    <p className="mt-4 text-center text-sm text-neutral-600 sm:hidden">
                                                        Step {stepIndex + 1} of {STATUS_STEPS.length} ·{" "}
                                                        <span className="font-medium text-neutral-900">
                                                            {statusMeta.label}
                                                        </span>
                                                    </p>
                                                )}
                                            </>
                                        )}
                                    </div>

                                    {/* Key facts */}
                                    <dl className="grid grid-cols-2 gap-px border-t border-line bg-neutral-200 lg:grid-cols-4">
                                        {[
                                            { label: "Origin", value: parcelData.fromLocation },
                                            { label: "Destination", value: parcelData.toLocation },
                                            { label: "Shipping mode", value: carrierType },
                                            { label: "Carrier", value: carrierName },
                                        ].map((f) => (
                                            <div key={f.label} className="min-w-0 bg-white px-6 py-4 sm:px-8">
                                                <dt className="text-xs text-neutral-500">{f.label}</dt>
                                                <dd className="mt-1 truncate text-sm font-semibold text-neutral-900" title={String(f.value ?? "")}>
                                                    {f.value || "N/A"}
                                                </dd>
                                            </div>
                                        ))}
                                    </dl>
                                </section>

                                {/* Action / notice banners */}
                                {parcelData.paymentStatus === "PENDING" && (
                                    <div className="flex flex-col gap-4 rounded-xl border border-ember-500/40 bg-ember-500/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                                        <div className="flex items-start gap-3">
                                            <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-charcoal-700" aria-hidden />
                                            <div>
                                                <p className="text-sm font-semibold text-neutral-900">Payment pending</p>
                                                <p className="mt-0.5 text-sm text-neutral-600">
                                                    A payment is outstanding on this shipment.
                                                </p>
                                            </div>
                                        </div>
                                        <Link
                                            href={`/tracking/${parcelData._id}/payment`}
                                            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-charcoal-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-charcoal-600"
                                        >
                                            Make payment
                                            <ArrowRight className="h-4 w-4" aria-hidden />
                                        </Link>
                                    </div>
                                )}

                                {requiresCustomsClearance && (
                                    <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
                                        <Shield className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden />
                                        <div>
                                            <p className="text-sm font-semibold text-amber-900">Customs clearance</p>
                                            <p className="mt-0.5 text-sm text-amber-800/90">
                                                This shipment is or was undergoing customs processing.
                                            </p>
                                        </div>
                                    </div>
                                )}

                                <div className="grid gap-6 lg:grid-cols-3">
                                    {/* Main column */}
                                    <div className="min-w-0 space-y-6 lg:col-span-2">
                                        {/* Issues */}
                                        {loadingIssues ? (
                                            <div className={`${CARD} flex items-center gap-3 p-6 text-sm text-neutral-500`}>
                                                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                                                Checking for open issues…
                                            </div>
                                        ) : issues.length > 0 ? (
                                            <Panel
                                                title="Reported issues"
                                                description="Issues linked to this shipment"
                                                action={
                                                    <span className="shrink-0 rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">
                                                        {issues.length} {issues.length === 1 ? "issue" : "issues"}
                                                    </span>
                                                }
                                                bodyClassName="divide-y divide-line"
                                            >
                                                {issues.map((issue) => (
                                                    <article key={issue._id.toString()} className="p-6">
                                                        <div className="flex items-start gap-3">
                                                            <span className="mt-1 shrink-0">{getIssueStatusIcon(issue.status)}</span>
                                                            <div className="min-w-0 flex-1">
                                                                <h4 className="font-semibold text-neutral-900">{issue.title}</h4>
                                                                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                                                                    <Badge color={getIssueTypeColor(issue.type) as any} variant="light" size="sm">
                                                                        {issue.type.replace(/_/g, " ")}
                                                                    </Badge>
                                                                    <Badge
                                                                        color={
                                                                            issue.status === IssueStatus.RESOLVED
                                                                                ? "green"
                                                                                : issue.status === IssueStatus.IN_PROGRESS
                                                                                    ? "yellow"
                                                                                    : "red"
                                                                        }
                                                                        variant="light"
                                                                        size="sm"
                                                                    >
                                                                        {issue.status.replace(/_/g, " ")}
                                                                    </Badge>
                                                                    <Badge
                                                                        color={
                                                                            issue.priority === "URGENT"
                                                                                ? "red"
                                                                                : issue.priority === "HIGH"
                                                                                    ? "orange"
                                                                                    : issue.priority === "MEDIUM"
                                                                                        ? "yellow"
                                                                                        : "gray"
                                                                        }
                                                                        variant="light"
                                                                        size="sm"
                                                                    >
                                                                        {issue.priority}
                                                                    </Badge>
                                                                </div>

                                                                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                                                                    {issue.description}
                                                                </p>

                                                                {/* Payment required */}
                                                                {issue.resolutionAmount &&
                                                                    issue.resolutionAmount > 0 &&
                                                                    issue.paymentStatus !== "VERIFIED" && (
                                                                        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4">
                                                                            <div className="flex items-center justify-between gap-4">
                                                                                <p className="flex items-center gap-2 text-sm font-semibold text-amber-900">
                                                                                    <CreditCard className="h-4 w-4" aria-hidden />
                                                                                    Payment required
                                                                                </p>
                                                                                <span className="text-base font-semibold tabular-nums text-amber-900">
                                                                                    {formatMoney(issue.resolutionAmount)}
                                                                                </span>
                                                                            </div>

                                                                            {issue.resolutionPaymentDescription && (
                                                                                <p className="mt-2 text-sm leading-relaxed text-amber-900/80">
                                                                                    {issue.resolutionPaymentDescription}
                                                                                </p>
                                                                            )}

                                                                            {issue.paymentStatus === "PAID" ? (
                                                                                <p className="mt-3 flex items-center gap-2 text-xs font-medium text-amber-900">
                                                                                    <Clock className="h-3.5 w-3.5" aria-hidden />
                                                                                    Payment submitted. Awaiting admin verification.
                                                                                </p>
                                                                            ) : (
                                                                                <button
                                                                                    type="button"
                                                                                    onClick={() => {
                                                                                        setSelectedIssueForPayment(issue);
                                                                                        setPaymentModalOpen(true);
                                                                                    }}
                                                                                    className="mt-3 inline-flex h-9 w-full items-center justify-center rounded-lg bg-charcoal-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-charcoal-600 sm:w-auto"
                                                                                >
                                                                                    Process payment
                                                                                </button>
                                                                            )}
                                                                        </div>
                                                                    )}

                                                                {/* Resolution */}
                                                                {issue.resolution && (
                                                                    <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                                                                        <p className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                                                                            <CircleCheck className="h-4 w-4" aria-hidden />
                                                                            Resolution
                                                                        </p>
                                                                        <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-emerald-900/80">
                                                                            {issue.resolution}
                                                                        </p>
                                                                        {issue.resolutionAmount &&
                                                                            issue.resolutionAmount > 0 &&
                                                                            issue.paymentStatus === "VERIFIED" && (
                                                                                <div className="mt-3 space-y-1 border-t border-emerald-200 pt-3 text-sm">
                                                                                    <div className="flex items-center justify-between">
                                                                                        <span className="text-emerald-900/70">Resolution amount</span>
                                                                                        <span className="font-semibold tabular-nums text-emerald-900">
                                                                                            {formatMoney(issue.resolutionAmount)}
                                                                                        </span>
                                                                                    </div>
                                                                                    {issue.totalAmount && issue.totalAmount > issue.resolutionAmount && (
                                                                                        <div className="flex items-center justify-between">
                                                                                            <span className="text-emerald-900/70">Total (incl. fees)</span>
                                                                                            <span className="font-semibold tabular-nums text-emerald-900">
                                                                                                {formatMoney(issue.totalAmount)}
                                                                                            </span>
                                                                                        </div>
                                                                                    )}
                                                                                </div>
                                                                            )}
                                                                    </div>
                                                                )}

                                                                <p className="mt-4 flex flex-wrap gap-x-4 text-xs text-neutral-500">
                                                                    <span>Reported {new Date(issue.reportedAt).toLocaleDateString()}</span>
                                                                    {issue.resolvedAt && (
                                                                        <span>Resolved {new Date(issue.resolvedAt).toLocaleDateString()}</span>
                                                                    )}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </article>
                                                ))}

                                                {issues.some((i) => i.status !== IssueStatus.RESOLVED) && (
                                                    <p className="bg-canvas px-6 py-4 text-sm text-neutral-600">
                                                        Concerned about an unresolved issue?{" "}
                                                        <Link
                                                            href="/contact"
                                                            className="font-semibold text-charcoal-700 underline-offset-2 hover:underline"
                                                        >
                                                            Contact our support team
                                                        </Link>
                                                        .
                                                    </p>
                                                )}
                                            </Panel>
                                        ) : null}

                                        {/* Shipment history */}
                                        {sortedTimeline.length > 0 && (
                                            <Panel
                                                title="Shipment history"
                                                description={`${sortedTimeline.length} ${sortedTimeline.length === 1 ? "update" : "updates"}`}
                                            >
                                                <ol>
                                                    {sortedTimeline.map((event: any, index: number) => {
                                                        const meta = getStatusMeta(String(event.status));
                                                        const isLatest = index === 0;
                                                        return (
                                                            <li key={`${event._id || index}`} className="relative flex gap-4 pb-6 last:pb-0">
                                                                {index < sortedTimeline.length - 1 && (
                                                                    <span
                                                                        aria-hidden
                                                                        className="absolute bottom-0 left-[7px] top-5 w-px bg-neutral-200"
                                                                    />
                                                                )}
                                                                <span
                                                                    aria-hidden
                                                                    className={`relative mt-1 h-[15px] w-[15px] shrink-0 rounded-full ${
                                                                        isLatest
                                                                            ? "bg-charcoal-700 ring-4 ring-charcoal-700/15"
                                                                            : "border-2 border-neutral-300 bg-white"
                                                                    }`}
                                                                />
                                                                <div className="min-w-0 flex-1">
                                                                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                                                                        <p
                                                                            className={`flex flex-wrap items-center gap-2 text-sm font-semibold ${
                                                                                isLatest
                                                                                    ? "text-neutral-900"
                                                                                    : "text-neutral-700"
                                                                            }`}
                                                                        >
                                                                            {meta.label}
                                                                            {normalizeSendEmailFlag(event) && (
                                                                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                                                                                    <Bell className="h-3 w-3" aria-hidden />
                                                                                    Notified
                                                                                </span>
                                                                            )}
                                                                        </p>
                                                                        <time
                                                                            dateTime={new Date(event.timelineDate).toISOString()}
                                                                            className="shrink-0 text-xs tabular-nums text-neutral-500"
                                                                        >
                                                                            {formatDate(event.timelineDate)}
                                                                        </time>
                                                                    </div>
                                                                    {event.message && (
                                                                        <p className="mt-1 text-sm text-neutral-600">{event.message}</p>
                                                                    )}
                                                                    {event.location && (
                                                                        <p className="mt-1.5 flex items-center gap-1 text-xs text-neutral-500">
                                                                            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
                                                                            {event.location}
                                                                        </p>
                                                                    )}
                                                                </div>
                                                            </li>
                                                        );
                                                    })}
                                                </ol>
                                            </Panel>
                                        )}

                                        {/* Live route */}
                                        {mapRoutes.length > 0 && (
                                            <Panel
                                                title="Live route"
                                                description={`${mapRoutes.length} location ${mapRoutes.length === 1 ? "point" : "points"} on this journey`}
                                                action={
                                                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                                        <span className="relative flex h-2 w-2" aria-hidden>
                                                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                                                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                                                        </span>
                                                        Live
                                                    </span>
                                                }
                                                bodyClassName=""
                                            >
                                                <TrackingMap
                                                    routes={mapRoutes}
                                                    center={{
                                                        lat: mapRoutes[mapRoutes.length - 1].latitude,
                                                        lng: mapRoutes[mapRoutes.length - 1].longitude,
                                                    }}
                                                    showPolyline
                                                    height={420}
                                                    rounded={false}
                                                />
                                            </Panel>
                                        )}

                                        {/* Package photos */}
                                        {images.length > 0 && (
                                            <Panel title="Package photos" description="Taken at handling and dispatch">
                                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                                    {images.map((url, i) => (
                                                        <a
                                                            key={`${url}-${i}`}
                                                            href={url}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="block overflow-hidden rounded-lg ring-1 ring-neutral-200 transition-opacity hover:opacity-90"
                                                        >
                                                            <SafeImage src={url} alt={`Package content ${i + 1}`} height={160} className="rounded-none" />
                                                        </a>
                                                    ))}
                                                </div>
                                            </Panel>
                                        )}
                                    </div>

                                    {/* Sidebar */}
                                    <aside className="min-w-0 space-y-6">
                                        <Panel title="Package details" bodyClassName="px-6 py-2">
                                            <dl className="divide-y divide-line text-sm">
                                                {parcelData.description && (
                                                    <div className="py-3">
                                                        <dt className="text-neutral-500">Contents</dt>
                                                        <dd className="mt-1 font-medium text-neutral-900">{parcelData.description}</dd>
                                                    </div>
                                                )}
                                                {[
                                                    { label: "Weight", value: parcelData.weight ? `${parcelData.weight} kg` : "N/A" },
                                                    { label: "Dimensions", value: parcelData.dimensions || "N/A" },
                                                    { label: "Shipping mode", value: carrierType },
                                                    { label: "Transport", value: carrierName },
                                                ].map((row) => (
                                                    <div key={row.label} className="flex items-baseline justify-between gap-4 py-3">
                                                        <dt className="text-neutral-500">{row.label}</dt>
                                                        <dd className="text-right font-medium text-neutral-900">{row.value}</dd>
                                                    </div>
                                                ))}
                                            </dl>
                                        </Panel>

                                        <Panel title="Sender & receiver" bodyClassName="divide-y divide-line">
                                            <PartyBlock role="From" person={parcelData.sender as any} />
                                            <PartyBlock role="To" person={parcelData.receiver as any} />
                                        </Panel>

                                        <section className="rounded-xl bg-charcoal-700 p-6 text-white">
                                            <HelpCircle className="h-6 w-6 text-ember-600" strokeWidth={2} aria-hidden />
                                            <h3 className="mt-3 text-base font-semibold">Need help with this shipment?</h3>
                                            <p className="mt-1 text-sm leading-relaxed text-white/70">
                                                Our support team is available to assist you.
                                            </p>
                                            <div className="mt-5 grid gap-2">
                                                <Link
                                                    href="/contact"
                                                    className="inline-flex h-10 items-center justify-center rounded-lg bg-white text-sm font-semibold text-charcoal-700 transition-colors hover:bg-white/90"
                                                >
                                                    Contact support
                                                </Link>
                                                <Link
                                                    href={`/tracking/${parcelData._id}/report-issue`}
                                                    className="inline-flex h-10 items-center justify-center rounded-lg border border-white/25 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                                                >
                                                    Report an issue
                                                </Link>
                                            </div>
                                        </section>
                                    </aside>
                                </div>
                            </div>
                        )}

                        {/* Empty state */}
                        {!parcelData && !isLoading && !error && (
                            <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
                                {[
                                    { icon: Truck, title: "Live status", body: "See exactly where your shipment is in its journey." },
                                    { icon: MapPin, title: "Route map", body: "Follow every scan point from origin to destination." },
                                    { icon: Bell, title: "Delivery updates", body: "Get the latest estimate and milestone history." },
                                ].map(({ icon: Icon, title, body }: { icon: LucideIcon; title: string; body: string }) => (
                                    <div key={title} className={`${CARD} p-6`}>
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-charcoal-700/5 text-charcoal-700">
                                            <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
                                        </div>
                                        <h3 className="mt-4 text-sm font-semibold text-neutral-900">{title}</h3>
                                        <p className="mt-1 text-sm text-neutral-600">{body}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            </div>

            {/* Payment Modal */}
            <Modal
                opened={paymentModalOpen}
                onClose={resetPaymentModalState}
                title="Process Payment"
                description={
                    selectedIssueForPayment
                        ? `Submit payment for issue: "${selectedIssueForPayment.title}"`
                        : "Submit payment for this issue"
                }
                size="lg"
            >
                <div className="space-y-6">
                    {!selectedIssueForPayment ? (
                        <div className="text-sm text-gray-600">No issue selected.</div>
                    ) : (
                        <>
                            {/* Amount + context */}
                            <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm text-gray-600">Required Amount:</span>
                                    <span className="font-bold text-orange-600">
                                        {formatMoney(resolutionAmount)}
                                    </span>
                                </div>
                                {selectedIssueForPayment.resolutionPaymentDescription && (
                                    <p className="text-sm text-gray-700 mt-2">
                                        {selectedIssueForPayment.resolutionPaymentDescription}
                                    </p>
                                )}
                                {parcelData?.trackingId && (
                                    <div className="mt-3 text-xs text-gray-600">
                                        Reference: <span className="font-mono font-semibold">{parcelData.trackingId}</span>
                                    </div>
                                )}
                            </div>

                            {/* Payment method select */}
                            <div>
                                <label className="block text-sm font-medium mb-1.5 text-gray-900">
                                    Select Payment Method <span className="text-red-500">*</span>
                                </label>
                                <Select
                                    placeholder={paymentMethods.length ? "Choose payment method" : "No active payment methods"}
                                    data={paymentMethods.map((pm) => ({
                                        value: pm._id.toString(),
                                        label: `${pm.type.replace(/_/g, " ")} (${pm.fee > 0 ? `+${pm.fee}% fee` : "No fee"})`,
                                    }))}
                                    value={selectedPaymentMethodId}
                                    onChange={(val) => setSelectedPaymentMethodId(val || "")}
                                    required
                                    disabled={!paymentMethods.length}
                                />
                                {!paymentMethods.length && (
                                    <p className="text-xs text-red-600 mt-2">
                                        Payment is currently unavailable. Please contact support.
                                    </p>
                                )}
                            </div>

                            {/* Payment details */}
                            {selectedPaymentMethod && <PaymentDetailsCard pm={selectedPaymentMethod} />}

                            {/* Proof of Payment */}
                            <div>
                                <label className="block text-sm font-medium mb-1.5 text-gray-900">
                                    Proof of Payment <span className="text-red-500">*</span>
                                </label>

                                <div className="flex items-center gap-2">
                                    <TextInput
                                        value={proofOfPaymentUrl}
                                        onChange={(e) => setProofOfPaymentUrl(e.target.value)}
                                        placeholder="Paste image URL, or upload proof"
                                        className="flex-1"
                                        required
                                        disabled={uploadingProof || submittingPayment}
                                    />

                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        disabled={uploadingProof || submittingPayment}
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (!file) return;

                                            setProofOfPaymentFile(file);
                                            handleProofUpload(file);
                                        }}
                                    />

                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        loading={uploadingProof}
                                        disabled={uploadingProof || submittingPayment}
                                        leftSection={<FaUpload size={14} />}
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        Upload
                                    </Button>
                                </div>

                                {/* Upload progress */}
                                {uploadingProof && (
                                    <div className="mt-3 p-3 rounded-lg border border-gray-200 bg-gray-50">
                                        <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                                            <span>Uploading proof…</span>
                                            <span className="font-semibold">{uploadPct ? `${uploadPct}%` : "0%"}</span>
                                        </div>
                                        <Progress value={uploadPct || 5} color="brandOrange" size="sm" radius="xl" />
                                    </div>
                                )}

                                {/* Preview + remove */}
                                {(proofOfPaymentUrl || proofOfPaymentFile) && (
                                    <div className="mt-3 rounded-lg border border-gray-200 bg-white p-3">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="text-xs text-gray-600">
                                                {proofOfPaymentFile ? (
                                                    <>
                                                        Selected file:{" "}
                                                        <span className="font-semibold text-gray-900">
                                                            {proofOfPaymentFile.name}
                                                        </span>
                                                    </>
                                                ) : (
                                                    "Preview"
                                                )}
                                            </div>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="xs"
                                                onClick={() => {
                                                    setProofOfPaymentFile(null);
                                                    setProofOfPaymentUrl("");
                                                    setUploadPct(0);
                                                    if (fileInputRef.current) fileInputRef.current.value = "";
                                                }}
                                                leftSection={<FaTrash size={12} />}
                                                disabled={uploadingProof || submittingPayment}
                                            >
                                                Remove
                                            </Button>
                                        </div>

                                        {proofOfPaymentUrl ? (
                                            <SafeImage src={proofOfPaymentUrl} alt="Proof of Payment" height={180} />
                                        ) : (
                                            <div className="text-xs text-gray-600">
                                                Upload finished URL will appear here…
                                            </div>
                                        )}
                                    </div>
                                )}

                                <p className="text-[11px] text-gray-500 mt-2">
                                    Accepted: JPG/PNG/WEBP. Max 10MB. Make sure the receipt/screenshot is clear.
                                </p>
                            </div>

                            {/* Summary */}
                            <div className="bg-gray-50 rounded-lg p-4 space-y-2 border border-gray-200">
                                <div className="flex justify-between text-sm text-gray-900">
                                    <span>Resolution Amount:</span>
                                    <span>{formatMoney(resolutionAmount)}</span>
                                </div>
                                {paymentFeeAmount > 0 && (
                                    <div className="flex justify-between text-sm text-gray-900">
                                        <span>Payment Method Fee ({paymentFeePercent}%):</span>
                                        <span>+{formatMoney(paymentFeeAmount)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-lg font-bold text-gray-900 border-t border-gray-300 pt-2 mt-2">
                                    <span>Total Amount:</span>
                                    <span>{formatMoney(totalAmount)}</span>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex justify-end gap-2">
                                <Button
                                    variant="outline"
                                    onClick={resetPaymentModalState}
                                    disabled={submittingPayment || uploadingProof}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleSubmitPayment}
                                    loading={submittingPayment || uploadingProof}
                                    disabled={!paymentMethods.length}
                                    color="brandOrange"
                                >
                                    Submit Payment
                                </Button>
                            </div>
                        </>
                    )}
                </div>
            </Modal>
        </Layout1>
    );
}