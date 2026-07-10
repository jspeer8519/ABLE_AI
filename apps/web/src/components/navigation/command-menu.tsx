"use client";

import Link from "next/link";
import { ArrowRight, Bot, BrainCircuit, CreditCard, Mail, Network, Workflow } from "lucide-react";

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const items = [
  { href: "/dashboard", label: "Open dashboard", icon: BrainCircuit },
  { href: "/ai", label: "Launch AI workspace", icon: Bot },
  { href: "/knowledge", label: "Search knowledge", icon: Network },
  { href: "/automations", label: "Open automations", icon: Workflow },
  { href: "/billing", label: "View billing", icon: CreditCard },
  { href: "/notifications", label: "Review notifications", icon: Mail },
];

export function CommandMenu({ isOpen, onClose }: CommandMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 py-16 backdrop-blur">
      <div className="w-full max-w-2xl rounded-[1.5rem] border border-white/10 bg-slate-900/95 p-4 shadow-2xl shadow-slate-950/50">
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-slate-300">
          <BrainCircuit size={16} className="text-cyan-300" />
          <span>Type a command or navigate to a space</span>
        </div>
        <div className="mt-3 space-y-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-slate-200 transition hover:bg-white/10"
              >
                <span className="flex items-center gap-2">
                  <Icon size={16} className="text-cyan-300" />
                  {item.label}
                </span>
                <ArrowRight size={16} className="text-slate-400" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
