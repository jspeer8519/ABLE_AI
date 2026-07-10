"use client";

import {
  ArrowRight,
  BrainCircuit,
  Bot,
  Calendar,
  CheckCircle2,
  FileText,
  Lightbulb,
  Rocket,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
  Zap,
} from "lucide-react";
import Link from "next/link";

const assistants = [
  {
    name: "Executive Assistant",
    description: "Plans your day, manages priorities, and keeps you focused on what matters.",
    icon: Calendar,
  },
  {
    name: "Research Intelligence",
    description: "Analyzes information, summarizes knowledge, and discovers insights.",
    icon: BrainCircuit,
  },
  {
    name: "Builder AI",
    description: "Helps create software, projects, strategies, and solutions.",
    icon: Rocket,
  },
  {
    name: "Creative Intelligence",
    description: "Creates ideas, content, designs, and brand experiences.",
    icon: Sparkles,
  },
];

const priorities = ["Complete product roadmap", "Review important documents", "Plan today's objectives"];

const insights = [
  {
    title: "Focus Opportunity",
    description: "You have 3 unfinished tasks that can be completed today.",
    icon: Target,
  },
  {
    title: "Knowledge Growth",
    description: "ABLE discovered connections between your recent documents.",
    icon: BrainCircuit,
  },
  {
    title: "Automation Suggestion",
    description: "A repeated workflow can be automated.",
    icon: Workflow,
  },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b bg-white px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div>
            <p className="text-sm font-medium text-cyan-700">GOOD MORNING</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">Your AI Workspace</h1>
            <p className="mt-2 text-slate-600">
              Your personal intelligence system helping you plan, create, learn, and accomplish more.
            </p>
          </div>

          <Link href="/ai" className="flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-medium text-white">
            Open AI Assistant
            <ArrowRight size={18} />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">
        <section className="rounded-3xl bg-gradient-to-br from-slate-950 via-cyan-950 to-slate-900 p-8 text-white shadow-xl">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-white/10 p-4">
              <BrainCircuit size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-bold">What would you like to accomplish?</h2>
              <p className="mt-2 text-slate-300">
                Ask ABLE anything. Create plans, solve problems, automate work, or start a project.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-white/10 p-5">
            <p className="text-slate-300">Try:</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm">"Create my weekly plan"</span>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm">"Analyze this project"</span>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm">"Automate my workflow"</span>
            </div>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-bold">Today's Intelligence</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {insights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border bg-white p-5 shadow-sm">
                  <Icon className="text-cyan-600" />
                  <h3 className="mt-4 font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Your AI Team</h2>
            <Link href="/assistants" className="text-sm font-medium text-cyan-700">
              View all
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {assistants.map((assistant) => {
              const Icon = assistant.icon;
              return (
                <div key={assistant.name} className="rounded-2xl border bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 text-cyan-300">
                    <Icon />
                  </div>
                  <h3 className="mt-4 font-semibold">{assistant.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{assistant.description}</p>
                  <button className="mt-4 text-sm font-medium text-cyan-700">Start conversation →</button>
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border bg-white p-6">
            <div className="flex items-center gap-3">
              <Target />
              <h2 className="font-bold">Today's Priorities</h2>
            </div>

            <div className="mt-5 space-y-3">
              {priorities.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <CheckCircle2 size={18} className="text-cyan-600" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border bg-white p-6">
            <div className="flex items-center gap-3">
              <TrendingUp />
              <h2 className="font-bold">Growth Intelligence</h2>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              ABLE analyzes your activity and helps you discover opportunities to improve productivity, learning, creativity, and execution.
            </p>

            <button className="mt-5 rounded-xl bg-slate-950 px-5 py-3 text-sm font-medium text-white">View Insights</button>
          </div>
        </section>

        <section className="rounded-3xl border bg-white p-6">
          <div className="flex items-center gap-3">
            <FileText />
            <h2 className="font-bold">Knowledge Hub</h2>
          </div>
          <p className="mt-3 text-sm text-slate-600">
            Your documents, conversations, research, and ideas become connected intelligence.
          </p>
        </section>
      </main>
    </div>
  );
}
