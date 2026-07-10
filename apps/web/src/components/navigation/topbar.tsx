"use client";

import { Bell, ChevronDown, Command, Search } from "lucide-react";

interface TopbarProps {
  onOpenCommand: () => void;
  onToggleNotifications: () => void;
  notificationsOpen: boolean;
}

export function Topbar({ onOpenCommand, onToggleNotifications, notificationsOpen }: TopbarProps) {
  return (
    <header className="border-b border-white/10 bg-slate-950/75 px-4 py-3 backdrop-blur sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onOpenCommand}
          className="flex flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-left text-sm text-slate-300 transition hover:bg-white/10"
        >
          <Command size={16} className="text-cyan-300" />
          <span className="flex-1">Search workspace or run a command</span>
          <span className="rounded-lg bg-white/10 px-2 py-1 text-xs text-slate-400">⌘K</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleNotifications}
            className="relative rounded-2xl border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:bg-white/10"
          >
            <Bell size={16} />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-cyan-300" />
          </button>

          <button className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-slate-200 transition hover:bg-white/10">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-200">A</div>
            <span>Workspace</span>
            <ChevronDown size={16} className="text-slate-400" />
          </button>
        </div>
      </div>

      {notificationsOpen ? (
        <div className="mt-3 rounded-2xl border border-white/10 bg-slate-900/95 p-3 text-sm text-slate-300 shadow-2xl shadow-slate-950/40">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-white">Notifications</p>
            <span className="text-xs text-cyan-300">2 new</span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">Agent summary ready for review.</div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">Knowledge sync completed successfully.</div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
