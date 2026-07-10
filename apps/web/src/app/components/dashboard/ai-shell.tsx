"use client";

import {
  Bot,
  BrainCircuit,
  CalendarDays,
  Compass,
  FolderKanban,
  LayoutGrid,
  MessageSquareText,
  Search,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

const assistants = [
  {
    name: "Executive Assistant",
    purpose: "Daily planning and priority management",
    status: "Online",
    accent: "from-cyan-500/20 to-cyan-400/5",
  },
  {
    name: "Research Assistant",
    purpose: "Summaries, synthesis, and analysis",
    status: "Ready",
    accent: "from-violet-500/20 to-violet-400/5",
  },
  {
    name: "Project Manager",
    purpose: "Roadmaps, timelines, and execution",
    status: "Watching",
    accent: "from-emerald-500/20 to-emerald-400/5",
  },
];

const insights = [
  "You have three unfinished priorities that should be cleared today.",
  "Your most productive window is 9:00–11:00 AM.",
  "Two documents need review before the client meeting.",
];

const tasks = [
  { title: "Finish the proposal draft", meta: "Due in 2 hours" },
  { title: "Review analytics report", meta: "High priority" },
  { title: "Prepare launch follow-up", meta: "Scheduled for 4 PM" },
];

export function AIShell() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_30%),linear-gradient(135deg,_#07111f_0%,_#111827_100%)] p-4 text-slate-100 sm:p-6 lg:p-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4">
        <header className="rounded-[2rem] border border-white/10 bg-slate-950/80 px-4 py-4 shadow-2xl shadow-cyan-950/20 backdrop-blur sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300">
                <BrainCircuit size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold tracking-[0.24em] text-slate-400 uppercase">ABLE AI</p>
                <h1 className="text-lg font-semibold text-white">Command Center</h1>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-3 lg:max-w-2xl lg:flex-row lg:items-center lg:justify-end">
              <label className="flex flex-1 items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300">
                <Search size={16} />
                <input
                  aria-label="Search workspace"
                  placeholder="Ask ABLE to find files, tasks, or plans"
                  className="w-full bg-transparent outline-none placeholder:text-slate-500"
                />
              </label>
              <button className="rounded-2xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300 transition hover:bg-cyan-500/20">
                New workspace
              </button>
            </div>
          </div>
        </header>

        <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <section className="space-y-4">
            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl shadow-cyan-950/20 backdrop-blur">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-300">
                  <Sparkles size={14} />
                  AI command center
                </span>
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-slate-300">
                  24 agents online
                </span>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    What would you like to accomplish today?
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                    ABLE helps you plan work, orchestrate agents, organize knowledge, and move from idea to execution without context switching.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button className="rounded-2xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
                      Start a new plan
                    </button>
                    <button className="rounded-2xl border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/15">
                      Upload a document
                    </button>
                  </div>
                </div>

                <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-200">Today&apos;s intelligence</p>
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-300">
                      Live
                    </span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {insights.map((item) => (
                      <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
              <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-5 shadow-2xl shadow-cyan-950/20 backdrop-blur">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-200">AI assistants</p>
                    <p className="text-sm text-slate-400">Specialized helpers for every workflow</p>
                  </div>
                  <button className="text-sm font-medium text-cyan-300">Manage</button>
                </div>

                <div className="mt-4 space-y-3">
                  {assistants.map((assistant) => (
                    <div key={assistant.name} className={`rounded-2xl border border-white/10 bg-gradient-to-br ${assistant.accent} p-4`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-white">{assistant.name}</p>
                          <p className="mt-1 text-sm text-slate-300">{assistant.purpose}</p>
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-xs text-slate-200">
                          {assistant.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-white/10 p-5 shadow-2xl shadow-cyan-950/20 backdrop-blur">
                <div className="flex items-center gap-2 text-slate-200">
                  <Workflow size={18} className="text-cyan-300" />
                  <p className="text-sm font-semibold">Workflow builder</p>
                </div>
                <div className="mt-4 rounded-[1.25rem] border border-white/10 bg-slate-950/70 p-4">
                  <div className="flex items-center justify-between text-sm text-slate-300">
                    <span>Trigger</span>
                    <span>→</span>
                    <span>AI processing</span>
                    <span>→</span>
                    <span>Action</span>
                  </div>
                  <div className="mt-4 rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-3 text-sm text-cyan-100">
                    “When a client upload arrives, summarize it, create tasks, and notify the team.”
                  </div>
                </div>
              </div>
            </div>
          </section>

          <aside className="space-y-4">
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-5 shadow-2xl shadow-cyan-950/20 backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-200">Today&apos;s priorities</p>
                  <p className="text-sm text-slate-400">Smart recommendations</p>
                </div>
                <div className="rounded-full bg-cyan-500/10 p-2 text-cyan-300">
                  <Zap size={16} />
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {tasks.map((task) => (
                  <div key={task.title} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                    <p className="text-sm font-medium text-white">{task.title}</p>
                    <p className="mt-1 text-xs text-slate-400">{task.meta}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-5 shadow-2xl shadow-cyan-950/20 backdrop-blur">
              <div className="flex items-center gap-2 text-slate-200">
                <LayoutGrid size={18} className="text-cyan-300" />
                <p className="text-sm font-semibold">Workspace modules</p>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                {[
                  { label: "Projects", icon: FolderKanban },
                  { label: "Calendar", icon: CalendarDays },
                  { label: "Conversations", icon: MessageSquareText },
                  { label: "Automation", icon: Compass },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="rounded-2xl border border-white/10 bg-slate-950/70 p-3 text-sm text-slate-300">
                      <div className="flex items-center gap-2">
                        <Icon size={16} className="text-cyan-300" />
                        {item.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
