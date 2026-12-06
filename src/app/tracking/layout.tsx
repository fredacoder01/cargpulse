import { Metadata } from "next";
import { SITE_NAME } from "@/lib/site-content";

export const metadata: Metadata = {
  title: `Shipment tracking | ${SITE_NAME}`,
  description:
    "Track international cargo by tracking number: status timeline, route map, and delivery updates for Cargo Pulse shipments.",
};

export default function TrackingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen">{children}</div>;
}
