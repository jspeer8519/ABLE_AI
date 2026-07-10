import Link from "next/link";
import { ArrowRight, BrainCircuit, ShieldCheck, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Launch your first AI workspace with essential tools.",
    features: ["3 AI assistants", "Basic automations", "Secure knowledge workspace"],
  },
  {
    name: "Pro",
    price: "$29",
    description: "Unlock deeper workflows and advanced AI orchestration.",
    features: ["Unlimited assistants", "Advanced automations", "Priority support"],
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_30%),linear-gradient(135deg,_#07111f_0%,_#111827_100%)] px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur sm:p-8 lg:p-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">ABLE pricing</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Choose the AI operating system that fits your pace</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Start free, then expand into deeper support, automation, and collaboration as your workflow grows.
            </p>
          </div>
          <Link href="/signup" className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
            Start free <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {plans.map((plan) => (
            <div key={plan.name} className="rounded-[1.5rem] border border-white/10 bg-white/10 p-6">
              <div className="flex items-center gap-2 text-cyan-300">
                <Sparkles size={18} />
                <span className="text-sm font-semibold">{plan.name}</span>
              </div>
              <p className="mt-4 text-4xl font-semibold text-white">{plan.price}</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">{plan.description}</p>
              <ul className="mt-5 space-y-3 text-sm text-slate-300">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <ShieldCheck size={16} className="text-cyan-300" /> {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="rounded-[1.5rem] border border-cyan-400/20 bg-cyan-500/10 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-slate-950/80 p-3 text-cyan-300">
              <BrainCircuit size={20} />
            </div>
            <div>
              <p className="font-semibold text-white">Enterprise-ready security</p>
              <p className="text-sm text-slate-300">SAML support, audit logs, and permission controls are available for growing teams.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
