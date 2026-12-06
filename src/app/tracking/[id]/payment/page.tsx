"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { ArrowRight, Check, Loader2, Lock } from "lucide-react";
import Layout1 from "@/components/layout/Layout1";
import { api } from "@/api/axios";
import { Container, PageHero, Section, buttonClass } from "@/components/site/ui";

export default function PaymentPage() {
    const params = useParams();
    const router = useRouter();
    const parcelId = params.id as string;
    const [loading, setLoading] = useState(false);
    const [parcel, setParcel] = useState<any>(null);
    const [paymentMethods, setPaymentMethods] = useState<any[]>([]);
    const [selectedMethod, setSelectedMethod] = useState<string>("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [parcelRes, pmRes] = await Promise.all([
                    api.get(`/parcel/${parcelId}`),
                    api.get("/paymentMethod?active=true"),
                ]);
                setParcel(parcelRes.data.parcel);
                setPaymentMethods(pmRes.data.paymentMethods || []);
                if (pmRes.data.paymentMethods?.length > 0) {
                    const defaultMethod = pmRes.data.paymentMethods.find((pm: any) => pm.isDefault);
                    setSelectedMethod(defaultMethod?._id || pmRes.data.paymentMethods[0]._id);
                }
            } catch (error) {
                toast.error("Failed to load payment information");
                router.push("/tracking");
            }
        };
        if (parcelId) fetchData();
    }, [parcelId, router]);

    const handlePayment = async () => {
        if (!selectedMethod || !parcel) return;
        setLoading(true);
        try {
            await api.post("/payment", {
                parcelId,
                paymentMethodId: selectedMethod,
                amount: parcel.totalAmount || parcel.calculatedPrice || 0,
                currency: parcel.currency || "USD",
                description: `Payment for shipment ${parcel.trackingId}`,
            });
            toast.success("Payment initiated successfully!");
            router.push(`/tracking?trackingId=${parcel.trackingId}`);
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Failed to process payment");
        } finally {
            setLoading(false);
        }
    };

    const amount = parcel ? parcel.totalAmount || parcel.calculatedPrice || 0 : 0;
    const currency = parcel?.currency || "USD";
    const money = (n: number) => `${currency} ${Number(n || 0).toFixed(2)}`;
    const typeLabel = (t: string) => (t ? t.charAt(0) + t.slice(1).toLowerCase().replace(/_/g, " ") : "");

    return (
        <Layout1>
            <PageHero
                crumbs={[{ label: "Tracking", href: parcel ? `/tracking?trackingId=${parcel.trackingId}` : "/tracking" }, { label: "Payment" }]}
                title="Complete your payment."
                description={
                    parcel ? (
                        <>
                            Shipment <span className="font-mono text-ink">{parcel.trackingId}</span>
                        </>
                    ) : (
                        "Loading shipment…"
                    )
                }
            />

            <Section tone="white" className="!pt-16">
                <Container>
                    {!parcel ? (
                        <div className="flex items-center gap-3 text-mute">
                            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                            Loading payment details…
                        </div>
                    ) : (
                        <div className="grid gap-10 lg:grid-cols-12">
                            <div className="lg:col-span-7">
                                <h2 className="text-xl font-semibold tracking-tight text-ink">Payment method</h2>
                                {paymentMethods.length === 0 ? (
                                    <p className="mt-4 rounded-2xl bg-canvas p-6 text-[15px] text-mute">
                                        No payment methods are available right now. Please contact support.
                                    </p>
                                ) : (
                                    <fieldset className="mt-5 space-y-3">
                                        <legend className="sr-only">Choose a payment method</legend>
                                        {paymentMethods.map((pm) => {
                                            const active = selectedMethod === pm._id;
                                            return (
                                                <label
                                                    key={pm._id}
                                                    className={`flex cursor-pointer items-center justify-between gap-4 rounded-2xl border p-5 transition-colors ${
                                                        active ? "border-charcoal-600 bg-charcoal-50/50 ring-1 ring-charcoal-600" : "border-line hover:border-charcoal-200"
                                                    }`}
                                                >
                                                    <span className="flex items-center gap-4">
                                                        <input
                                                            type="radio"
                                                            name="paymentMethod"
                                                            value={pm._id}
                                                            checked={active}
                                                            onChange={() => setSelectedMethod(pm._id)}
                                                            className="sr-only"
                                                        />
                                                        <span
                                                            aria-hidden
                                                            className={`flex h-5 w-5 items-center justify-center rounded-full ${
                                                                active ? "bg-charcoal-700 text-white" : "ring-1 ring-inset ring-line"
                                                            }`}
                                                        >
                                                            {active && <Check className="h-3 w-3" strokeWidth={3} />}
                                                        </span>
                                                        <span>
                                                            <span className="block font-medium text-ink">
                                                                {typeLabel(pm.type)}
                                                                {pm.isDefault && <span className="ml-2 text-sm font-normal text-mute">Recommended</span>}
                                                            </span>
                                                            {pm.processingTime && (
                                                                <span className="mt-0.5 block text-sm text-mute">Processing: {pm.processingTime}</span>
                                                            )}
                                                        </span>
                                                    </span>
                                                    {pm.fee > 0 && <span className="text-sm text-mute">Fee {money(pm.fee)}</span>}
                                                </label>
                                            );
                                        })}
                                    </fieldset>
                                )}
                            </div>

                            <aside className="lg:col-span-5">
                                <div className="rounded-2xl border border-line p-7 lg:sticky lg:top-28">
                                    <h2 className="text-base font-semibold text-ink">Summary</h2>
                                    <dl className="mt-5 space-y-3 text-[15px]">
                                        <div className="flex justify-between">
                                            <dt className="text-mute">Base price</dt>
                                            <dd className="tabular-nums text-ink">{money(parcel.basePrice || amount)}</dd>
                                        </div>
                                        {parcel.additionalFees > 0 && (
                                            <div className="flex justify-between">
                                                <dt className="text-mute">Additional fees</dt>
                                                <dd className="tabular-nums text-ink">{money(parcel.additionalFees)}</dd>
                                            </div>
                                        )}
                                        {parcel.discount > 0 && (
                                            <div className="flex justify-between">
                                                <dt className="text-mute">Discount</dt>
                                                <dd className="tabular-nums text-charcoal-600">−{money(parcel.discount)}</dd>
                                            </div>
                                        )}
                                        <div className="flex items-baseline justify-between border-t border-line pt-4">
                                            <dt className="font-medium text-ink">Total</dt>
                                            <dd className="text-2xl font-semibold tabular-nums tracking-tight text-ink">{money(amount)}</dd>
                                        </div>
                                    </dl>
                                    <button
                                        type="button"
                                        onClick={handlePayment}
                                        disabled={loading || !selectedMethod}
                                        className={buttonClass("dark", "lg", "mt-7 w-full")}
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                                                Processing…
                                            </>
                                        ) : (
                                            <>
                                                Proceed to payment
                                                <ArrowRight className="h-4 w-4" aria-hidden />
                                            </>
                                        )}
                                    </button>
                                    <p className="mt-4 flex items-center justify-center gap-2 text-sm text-mute">
                                        <Lock className="h-3.5 w-3.5" aria-hidden />
                                        Secure payment
                                    </p>
                                </div>
                            </aside>
                        </div>
                    )}
                </Container>
            </Section>
        </Layout1>
    );
}
