import type { ReactNode } from "react";

export default function OnboardingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.20),_transparent_32%),linear-gradient(135deg,_#07111f_0%,_#111827_100%)] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-7xl flex-col rounded-[2rem] border border-white/10 bg-slate-950/70 p-3 shadow-2xl shadow-cyan-950/30 backdrop-blur sm:p-4 lg:p-6">
        {children}
      </div>
    </div>
  );
}
