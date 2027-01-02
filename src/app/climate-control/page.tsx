import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowLeft, Cloud, Radio, ShieldAlert, Thermometer, Wifi } from "lucide-react";

export const metadata: Metadata = {
  title: "Climate Control | Toba Smart Farming",
  description: "Research interface for environmental monitoring and Tuya RF climate control. Hardware control remains disabled until verified.",
};

function Status({ label, value, detail }: { label: string; value: string; detail: string }) {
  return <div className="rounded-2xl border border-[var(--line)] bg-white p-5">
    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</p>
    <p className="mt-2 text-xl font-semibold text-forest-deep">{value}</p>
    <p className="mt-2 text-sm leading-6 text-muted">{detail}</p>
  </div>;
}

export default function ClimateControlPage() {
  return <main className="min-h-screen bg-cream-soft px-5 py-10 md:px-8 md:py-16">
    <div className="mx-auto max-w-6xl">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-teal-deep hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Toba Smart Farming
      </Link>
      <div className="mt-8 flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-deep">IoT · Research & Development</p>
          <h1 className="font-display mt-3 text-4xl text-forest-deep md:text-5xl">Environmental Control</h1>
          <p className="mt-4 max-w-3xl leading-7 text-muted">A planned integration of Ecowitt environmental monitoring, TobaFarm data services, and a Tuya Wi-Fi RF 433 MHz controller for research-grade climate control.</p>
        </div>
        <span className="rounded-full border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900">Hardware verification pending</span>
      </div>
      <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
        <div><p className="font-semibold">Control is intentionally disabled</p><p className="mt-1 text-sm leading-6">The Tuya controller, RF code replay, device data points, and AC response have not yet been verified. This page does not send commands and does not represent a live device connection.</p></div>
      </div>
      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Integration status">
        <Status label="Environmental feed" value="Existing · Ecowitt GW1100" detail="The gateway already sends measurements to the TobaFarm server and climate dashboard." />
        <Status label="Tuya controller" value="Not connected" detail="Wi-Fi RF 433 MHz controller selected; exact model and device ID still need confirmation." />
        <Status label="AC operation" value="Unverified" detail="RF command delivery and actual AC operation have not yet been demonstrated." />
        <Status label="Automation" value="Disabled" detail="Manual-only commissioning must pass before any automatic control is enabled." />
      </section>
      <section className="mt-8 rounded-3xl border border-[var(--line)] bg-white p-6 md:p-8">
        <div className="flex items-center gap-3"><Activity className="h-6 w-6 text-teal-deep" aria-hidden /><h2 className="font-display text-2xl text-forest-deep">System layers</h2></div>
        <div className="mt-6 grid gap-3 md:grid-cols-4">
          {([
            { Icon: Thermometer, title: "Monitoring", body: "Ecowitt GW1100 → existing TobaFarm ingestion" },
            { Icon: Cloud, title: "Application", body: "TobaFarm database, climate API, rules and audit log" },
            { Icon: Wifi, title: "Cloud bridge", body: "Cloudflare Pages Function → Tuya Cloud API" },
            { Icon: Radio, title: "Actuation", body: "Tuya RF 433 MHz controller → AC remote protocol" },
          ] as const).map(({ Icon, title, body }) => <div key={title} className="rounded-2xl bg-cream-soft p-4"><Icon className="h-6 w-6 text-teal-deep" aria-hidden /><h3 className="mt-3 font-semibold text-forest-deep">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{body}</p></div>)}
        </div>
      </section>
      <section className="mt-8 rounded-3xl border border-[var(--line)] bg-white p-6 md:p-8">
        <h2 className="font-display text-2xl text-forest-deep">Commissioning checklist</h2>
        <ol className="mt-5 space-y-3 text-sm leading-6 text-muted">
          <li>1. Confirm exact Tuya controller model, device ID, and Tuya data-center region.</li>
          <li>2. Retrieve the controller's supported functions and data-point (DP) schema.</li>
          <li>3. Confirm RF frequency/modulation and learn/replay the original AC remote commands.</li>
          <li>4. Verify discrete ON and OFF behavior repeatedly; avoid toggle-only automation.</li>
          <li>5. Add independent AC feedback (for example, a power meter) before reporting actual operating state.</li>
          <li>6. Configure protected server-side credentials, API authorization, command limits, and audit records.</li>
          <li>7. Test sensor staleness, offline behavior, manual override, and compressor protection.</li>
        </ol>
      </section>
      <p className="mt-8 text-sm text-muted">Research principle: a command accepted by the cloud is not proof that the air conditioner changed state. The dashboard will distinguish requested, transmitted, and independently observed states.</p>
    </div>
  </main>;
}