"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  CalendarDays,
  Check,
  Clock3,
  Cloud,
  Code2,
  Compass,
  FileText,
  FolderKanban,
  Mail,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

const steps = [
  { id: 1, label: "Welcome" },
  { id: 2, label: "Purpose" },
  { id: 3, label: "Team" },
  { id: 4, label: "Goals" },
  { id: 5, label: "Workspace" },
  { id: 6, label: "Tools" },
  { id: 7, label: "Launch" },
];

const personas = [
  {
    id: "individual",
    title: "Individual",
    description: "Personal productivity, learning, creativity, and organization.",
    accent: "from-cyan-500/20 to-cyan-400/5",
  },
  {
    id: "professional",
    title: "Professional",
    description: "Advanced AI tools for research, projects, writing, and execution.",
    accent: "from-violet-500/20 to-violet-400/5",
  },
  {
    id: "developer",
    title: "Developer",
    description: "Coding assistants, automation, debugging, and technical workflows.",
    accent: "from-emerald-500/20 to-emerald-400/5",
  },
  {
    id: "creator",
    title: "Creator",
    description: "Content, design, marketing, and creative production.",
    accent: "from-fuchsia-500/20 to-fuchsia-400/5",
  },
  {
    id: "family",
    title: "Family",
    description: "Organization, schedules, communication, and shared information.",
    accent: "from-amber-500/20 to-amber-400/5",
  },
  {
    id: "business",
    title: "Business",
    description: "Teams, operations, analytics, and enterprise workflows.",
    accent: "from-slate-600/20 to-slate-500/5",
  },
];

const assistants = [
  {
    id: "executive",
    title: "Executive Assistant",
    description: "Scheduling, reminders, priorities, and planning.",
    icon: Rocket,
  },
  {
    id: "research",
    title: "Research Assistant",
    description: "Analysis, summaries, and knowledge discovery.",
    icon: FileText,
  },
  {
    id: "developer",
    title: "Developer Assistant",
    description: "Coding, debugging, and architecture.",
    icon: Code2,
  },
  {
    id: "creative",
    title: "Creative Assistant",
    description: "Writing, images, and branding.",
    icon: Sparkles,
  },
  {
    id: "business",
    title: "Business Assistant",
    description: "Strategy, reports, and workflows.",
    icon: Compass,
  },
];

const goals = [
  "Save time",
  "Automate work",
  "Increase productivity",
  "Learn faster",
  "Build projects",
  "Manage business",
  "Organize family",
  "Create content",
  "Analyze information",
];

const themes = ["Dark", "Light", "System"];
const personalities = ["Professional", "Creative", "Technical", "Friendly", "Executive"];
const notifications = ["Important only", "Daily summary", "Real-time assistance"];
const integrations = [
  { name: "Google Calendar", icon: CalendarDays },
  { name: "Google Drive", icon: Cloud },
  { name: "Microsoft", icon: Mail },
  { name: "GitHub", icon: Code2 },
  { name: "Slack", icon: Network },
  { name: "Dropbox", icon: FolderKanban },
  { name: "Notion", icon: FileText },
];

export default function WelcomePage() {
  const [step, setStep] = useState(1);
  const [selectedPersona, setSelectedPersona] = useState<string>(personas[0].id);
  const [selectedAssistants, setSelectedAssistants] = useState<string[]>(["executive", "research"]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>(["Increase productivity"]);
  const [theme, setTheme] = useState("Dark");
  const [personality, setPersonality] = useState("Professional");
  const [notification, setNotification] = useState("Daily summary");

  const progress = useMemo(() => Math.round((step / 7) * 100), [step]);

  const toggleAssistant = (id: string) => {
    setSelectedAssistants((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  };

  const toggleGoal = (goal: string) => {
    setSelectedGoals((current) =>
      current.includes(goal) ? current.filter((value) => value !== goal) : [...current, goal],
    );
  };

  const nextStep = () => setStep((current) => Math.min(current + 1, 7));
  const prevStep = () => setStep((current) => Math.max(current - 1, 1));

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_35%),linear-gradient(135deg,_#07111f_0%,_#111827_100%)] px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-5 shadow-2xl shadow-cyan-950/30 backdrop-blur sm:p-8">
        <div className="rounded-[1.5rem] border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 via-slate-900/90 to-violet-500/10 p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">ABLE AI onboarding</p>
              <h1 className="mt-2 text-3xl font-semibold text-white">Build your intelligent workspace</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
                Shape your AI team, goals, and workspace preferences in a few guided steps so ABLE feels tailored from day one.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-200">
              <p className="font-semibold text-white">What you&apos;ll unlock</p>
              <ul className="mt-2 space-y-1 text-slate-300">
                <li>• Personalized assistants</li>
                <li>• Guided automations</li>
                <li>• Secure knowledge workspace</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">ABLE AI onboarding</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Build your intelligent workspace</h1>
          </div>
          <div className="w-full max-w-md">
            <div className="mb-2 flex items-center justify-between text-sm text-slate-400">
              <span>Step {step} of 7</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/10">
              <div className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <section className="rounded-[1.75rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-cyan-400/15 p-3 text-cyan-300">
                <BrainCircuit size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-200">ABLE Intelligence Setup</p>
                <p className="text-sm text-slate-400">Personalized onboarding for your AI environment</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center rounded-[1.6rem] border border-cyan-400/20 bg-gradient-to-br from-slate-900 via-cyan-950/60 to-slate-900 p-6 text-center">
              <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10 shadow-[0_0_80px_rgba(34,211,238,0.18)]">
                <div className="absolute h-28 w-28 rounded-full border border-cyan-300/30" />
                <div className="absolute h-20 w-20 rounded-full bg-cyan-400/25 blur-2xl" />
                <BrainCircuit size={56} className="relative text-cyan-300" />
              </div>

              <div className="mt-6 grid w-full gap-3 sm:grid-cols-3">
                {[
                  { label: "Assistants", icon: Bot },
                  { label: "Automation", icon: Workflow },
                  { label: "Security", icon: ShieldCheck },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="rounded-2xl border border-white/10 bg-white/10 p-3 text-sm text-slate-300">
                      <div className="mb-2 flex justify-center text-cyan-300">
                        <Icon size={16} />
                      </div>
                      {item.label}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {steps.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-full px-3 py-1.5 text-sm ${step >= item.id ? "bg-cyan-500/15 text-cyan-300" : "bg-white/10 text-slate-400"}`}
                >
                  {item.label}
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6">
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Welcome</p>
                  <h2 className="mt-2 text-3xl font-semibold text-white">Welcome to ABLE AI</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    Let&apos;s build your personalized AI workspace. ABLE adapts to how you work, learn, create, and collaborate.
                  </p>
                </div>

                <div className="rounded-[1.5rem] border border-white/10 bg-white/10 p-4">
                  <div className="flex items-center gap-3 text-slate-200">
                    <div className="rounded-2xl bg-cyan-400/15 p-2 text-cyan-300">
                      <Sparkles size={18} />
                    </div>
                    <p className="text-sm">You&apos;ll tailor your assistants, goals, workspace, and integrations in minutes.</p>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Who are you?</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Choose your purpose</h2>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {personas.map((persona) => (
                    <button
                      key={persona.id}
                      onClick={() => setSelectedPersona(persona.id)}
                      className={`rounded-[1.25rem] border p-4 text-left transition ${selectedPersona === persona.id ? "border-cyan-400/40 bg-cyan-500/10" : "border-white/10 bg-white/5 hover:bg-white/10"}`}
                    >
                      <p className="font-semibold text-white">{persona.title}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{persona.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">AI team</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Select your AI team</h2>
                </div>
                <div className="space-y-3">
                  {assistants.map((assistant) => {
                    const Icon = assistant.icon;
                    const active = selectedAssistants.includes(assistant.id);
                    return (
                      <button
                        key={assistant.id}
                        onClick={() => toggleAssistant(assistant.id)}
                        className={`flex w-full items-center justify-between rounded-[1.25rem] border p-4 text-left transition ${active ? "border-cyan-400/40 bg-cyan-500/10" : "border-white/10 bg-white/5 hover:bg-white/10"}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="rounded-2xl bg-slate-950/80 p-2 text-cyan-300">
                            <Icon size={18} />
                          </div>
                          <div>
                            <p className="font-semibold text-white">{assistant.title}</p>
                            <p className="mt-1 text-sm text-slate-400">{assistant.description}</p>
                          </div>
                        </div>
                        {active ? <Check size={18} className="text-cyan-300" /> : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Goals</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">What do you want ABLE to help you accomplish?</h2>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {goals.map((goal) => {
                    const active = selectedGoals.includes(goal);
                    return (
                      <button
                        key={goal}
                        onClick={() => toggleGoal(goal)}
                        className={`rounded-[1.1rem] border px-4 py-3 text-left text-sm transition ${active ? "border-cyan-400/40 bg-cyan-500/10 text-cyan-100" : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"}`}
                      >
                        {goal}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Workspace setup</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Configure your workspace</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="mb-2 text-sm font-semibold text-slate-200">Theme</p>
                    <div className="flex flex-wrap gap-2">
                      {themes.map((value) => (
                        <button key={value} onClick={() => setTheme(value)} className={`rounded-full px-3 py-2 text-sm ${theme === value ? "bg-cyan-500/15 text-cyan-300" : "bg-white/10 text-slate-300"}`}>
                          {value}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-sm font-semibold text-slate-200">AI personality</p>
                    <div className="flex flex-wrap gap-2">
                      {personalities.map((value) => (
                        <button key={value} onClick={() => setPersonality(value)} className={`rounded-full px-3 py-2 text-sm ${personality === value ? "bg-cyan-500/15 text-cyan-300" : "bg-white/10 text-slate-300"}`}>
                          {value}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-sm font-semibold text-slate-200">Notification preferences</p>
                    <div className="flex flex-wrap gap-2">
                      {notifications.map((value) => (
                        <button key={value} onClick={() => setNotification(value)} className={`rounded-full px-3 py-2 text-sm ${notification === value ? "bg-cyan-500/15 text-cyan-300" : "bg-white/10 text-slate-300"}`}>
                          {value}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Integrations</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Connect your tools</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-400">Optional integrations to enrich your ABLE workspace.</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {integrations.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.name} className="flex items-center justify-between rounded-[1.1rem] border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
                        <div className="flex items-center gap-2">
                          <Icon size={16} className="text-cyan-300" />
                          {item.name}
                        </div>
                        <button className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-slate-300">Connect</button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 7 && (
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Launch</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Your AI workforce is ready.</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-400">Everything is prepared for your personalized ABLE AI workspace.</p>
                </div>
                <div className="rounded-[1.5rem] border border-cyan-400/20 bg-cyan-500/10 p-5">
                  <p className="text-lg font-semibold text-white">Your Workspace</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-200">
                    <li className="flex items-center gap-2"><Check size={16} className="text-cyan-300" /> Executive Assistant activated</li>
                    <li className="flex items-center gap-2"><Check size={16} className="text-cyan-300" /> Research Assistant activated</li>
                    <li className="flex items-center gap-2"><Check size={16} className="text-cyan-300" /> Knowledge Hub created</li>
                    <li className="flex items-center gap-2"><Check size={16} className="text-cyan-300" /> Automation engine ready</li>
                    <li className="flex items-center gap-2"><Check size={16} className="text-cyan-300" /> Security configured</li>
                  </ul>
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
              <button
                onClick={prevStep}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 hover:bg-white/10"
                disabled={step === 1}
              >
                Back
              </button>
              {step < 7 ? (
                <button
                  onClick={nextStep}
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950"
                >
                  Continue <ArrowRight size={16} />
                </button>
              ) : (
                <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950">
                  Launch ABLE AI Workspace <ArrowRight size={16} />
                </Link>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
