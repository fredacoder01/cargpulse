import Logo from "@/components/common/Logo";
import { GridBackdrop } from "@/components/site/ui";
import React from "react";
import { Globe, Headphones, PackageSearch, ShieldCheck } from "lucide-react";

const features = [
  { icon: PackageSearch, title: "Real-time tracking", body: "Milestones and live route points" },
  { icon: Globe, title: "Global network", body: "Ocean, air, road and rail lanes" },
  { icon: Headphones, title: "24/7 support", body: "Exception desk for active shipments" },
  { icon: ShieldCheck, title: "Secure handling", body: "Documented, insured cargo moves" },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-theme relative z-1 bg-white p-6 text-[var(--text-strong)] sm:p-0">
      <div className="relative flex h-screen w-full flex-col justify-center sm:p-0 lg:flex-row">
        {children}

        {/* Brand panel */}
        <div className="relative hidden h-full w-full overflow-hidden bg-charcoal-950 lg:flex lg:w-1/2 lg:items-center">
          <GridBackdrop onDark />
          <div className="relative mx-auto w-full max-w-lg px-12">
            <Logo tone="onDark" asLink={false} className="h-16" />
            <h2 className="mt-12 text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-white">
              Every shipment, one clear view.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/60">
              Bookings, documentation and milestone tracking, aligned with how your cargo actually moves.
            </p>

            <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10">
              {features.map(({ icon: Icon, title, body }) => (
                <li key={title} className="bg-charcoal-950 p-5">
                  <Icon className="h-5 w-5 text-ember-300" strokeWidth={1.75} aria-hidden />
                  <p className="mt-4 text-sm font-medium text-white">{title}</p>
                  <p className="mt-1 text-[13px] text-white/50">{body}</p>
                </li>
              ))}
            </ul>

            <p className="mt-10 text-xs text-white/35">
              Cargo insurance and handling standards vary by lane and commodity; your account team confirms cover
              before departure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
