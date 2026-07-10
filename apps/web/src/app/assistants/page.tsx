import Link from "next/link";
import { ArrowRight, Bot, Compass, FileText, Rocket } from "lucide-react";

const assistants = [
  { name: "Executive Assistant", description: "Plans priorities and schedules your day.", icon: Rocket },
  { name: "Research Assistant", description: "Summarizes documents and surfaces insights.", icon: FileText },
  { name: "Creative Assistant", description: "Drafts content and helps shape ideas.", icon: Compass },
  { name: "Ops Assistant", description: "Keeps workflows moving with structured follow-up.", icon: Bot },
];

export default function AssistantsPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_30%),linear-gradient(135deg,_#07111f_0%,_#111827_100%)] px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur sm:p-8 lg:p-10">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">ABLE assistants</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Your AI team is ready to help</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Each assistant is tuned to a different part of your day, from planning and studying to creative work and operations.
            </p>
          </div>
          <Link href="/welcome" className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
            Customize team <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {assistants.map((assistant) => {
            const Icon = assistant.icon;
            return (
              <div key={assistant.name} className="rounded-[1.4rem] border border-white/10 bg-white/10 p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300">
                  <Icon size={20} />
                </div>
                <h2 className="mt-4 text-lg font-semibold text-white">{assistant.name}</h2>
                <p className="mt-2 text-sm leading-7 text-slate-400">{assistant.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
