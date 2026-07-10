"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  BrainCircuit,
  CreditCard,
  LayoutDashboard,
  Mail,
  Network,
  Settings2,
  Sparkles,
  Workflow,
} from "lucide-react";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/ai", label: "AI", icon: BrainCircuit },
  { href: "/agents", label: "Agents", icon: Bot },
  { href: "/knowledge", label: "Knowledge", icon: Network },
  { href: "/automations", label: "Automations", icon: Workflow },
  { href: "/billing", label: "Billing", icon: CreditCard },
  { href: "/notifications", label: "Notifications", icon: Mail },
  { href: "/settings", label: "Settings", icon: Settings2 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-72 flex-col border-r border-white/10 bg-slate-950/90 p-5 lg:flex">
      <div className="flex items-center gap-3 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-3 py-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-cyan-300">
          <Sparkles size={18} />
        </div>
        <div>
          <p className="text-sm font-semibold text-white">ABLE OS</p>
          <p className="text-xs text-slate-400">AI operating system</p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-3">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Workspace</p>
        <div className="mt-3 rounded-xl border border-cyan-400/20 bg-slate-900/70 p-3">
          <p className="text-sm font-semibold text-white">Creative Studio</p>
          <p className="mt-1 text-xs text-slate-400">Personal • 12 AI agents</p>
        </div>
      </div>

      <nav className="mt-6 space-y-1.5">
        {links.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${active ? "bg-cyan-400/15 text-cyan-200" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400/15 text-sm font-semibold text-cyan-200">
            AJ
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Avery Jones</p>
            <p className="text-xs text-slate-400">Product builder</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
