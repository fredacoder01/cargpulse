"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { ArrowRight, Loader2 } from "lucide-react";
import Layout1 from "@/components/layout/Layout1";
import { api } from "@/api/axios";
import { IssueType } from "@/lib/enums/issueType.enum";
import { Container, PageHero, Section, buttonClass } from "@/components/site/ui";
import { Field, SelectField, TextArea } from "@/components/site/fields";

type IssueForm = {
    type: IssueType;
    priority: string;
    title: string;
    description: string;
};

export default function ReportIssuePage() {
    const params = useParams();
    const router = useRouter();
    const parcelId = params.id as string;
    const [loading, setLoading] = useState(false);
    const [parcel, setParcel] = useState<any>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<IssueForm>({
        defaultValues: {
            type: IssueType.OTHER,
            priority: "MEDIUM",
            title: "",
            description: "",
        },
    });

    useEffect(() => {
        const fetchParcel = async () => {
            try {
                const res = await api.get(`/parcel/${parcelId}`);
                setParcel(res.data.parcel);
            } catch (error) {
                toast.error("Failed to load parcel information");
                router.push("/tracking");
            }
        };
        if (parcelId) fetchParcel();
    }, [parcelId, router]);

    const onSubmit = async (data: IssueForm) => {
        setLoading(true);
        try {
            await api.post("/issue", {
                parcelId,
                ...data,
                reportedBy: parcel?.sender?.email || "Customer",
            });
            toast.success("Issue reported successfully! Our team will review it shortly.");
            router.push(`/tracking?trackingId=${parcel?.trackingId}`);
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Failed to report issue");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout1>
            <PageHero
                crumbs={[{ label: "Tracking", href: parcel ? `/tracking?trackingId=${parcel.trackingId}` : "/tracking" }, { label: "Report an issue" }]}
                title="Report an issue."
                description={
                    parcel ? (
                        <>
                            Shipment <span className="font-mono text-ink">{parcel.trackingId}</span>: tell us what went
                            wrong and our operations team will follow up.
                        </>
                    ) : (
                        "Loading shipment…"
                    )
                }
            />

            <Section tone="white" className="!pt-16">
                <Container size="narrow">
                    {!parcel ? (
                        <div className="flex items-center gap-3 text-mute">
                            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                            Loading shipment details…
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 sm:grid-cols-2" noValidate>
                            <SelectField
                                label="Issue type"
                                required
                                options={Object.values(IssueType).map((t) => ({
                                    value: t,
                                    label: t.charAt(0) + t.slice(1).toLowerCase().replace(/_/g, " "),
                                }))}
                                error={errors.type?.message}
                                {...register("type", { required: "Choose an issue type" })}
                            />
                            <SelectField
                                label="Priority"
                                options={[
                                    { value: "LOW", label: "Low" },
                                    { value: "MEDIUM", label: "Medium" },
                                    { value: "HIGH", label: "High" },
                                    { value: "URGENT", label: "Urgent" },
                                ]}
                                {...register("priority")}
                            />
                            <Field
                                wrapperClassName="sm:col-span-2"
                                label="Title"
                                required
                                placeholder="Brief description of the issue"
                                error={errors.title?.message}
                                {...register("title", { required: "Title is required" })}
                            />
                            <TextArea
                                wrapperClassName="sm:col-span-2"
                                label="Description"
                                required
                                rows={8}
                                placeholder="Please provide detailed information about the issue…"
                                error={errors.description?.message}
                                {...register("description", { required: "Description is required" })}
                            />
                            <div className="flex flex-col-reverse gap-3 pt-2 sm:col-span-2 sm:flex-row sm:justify-end">
                                <button type="button" onClick={() => router.back()} className={buttonClass("secondary", "lg")}>
                                    Cancel
                                </button>
                                <button type="submit" disabled={loading} className={buttonClass("dark", "lg")}>
                                    {loading ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                                            Submitting…
                                        </>
                                    ) : (
                                        <>
                                            Submit issue
                                            <ArrowRight className="h-4 w-4" aria-hidden />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    )}
                </Container>
            </Section>
        </Layout1>
    );
}
