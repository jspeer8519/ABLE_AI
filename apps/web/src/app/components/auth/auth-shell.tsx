"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

interface AuthShellProps {
  title: string;
  subtitle: string;
  eyebrow: string;
  children: React.ReactNode;
  footerLinkHref: string;
  footerLinkText: string;
  footerLabel: string;
  showBenefits?: boolean;
}

export function AuthShell({
  title,
  subtitle,
  eyebrow,
  children,
  footerLinkHref,
  footerLinkText,
  footerLabel,
  showBenefits = true,
}: AuthShellProps) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_35%),linear-gradient(135deg,_#07111f_0%,_#111827_100%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/95 shadow-[0_30px_80px_rgba(2,8,23,0.35)] backdrop-blur">
        <section className="hidden w-[45%] flex-col justify-between bg-slate-950 p-8 text-white lg:flex">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-300">
              <Sparkles size={16} />
              ABLE AI Platform
            </div>
            <h2 className="mt-6 text-3xl font-semibold leading-tight">
              Welcome to the creator operating system.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Manage AI agents, automate growth workflows, and keep your team moving from one streamlined workspace.
            </p>
          </div>

          {showBenefits ? (
            <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-3 text-sm text-slate-200">
                <ShieldCheck size={18} className="text-cyan-300" />
                Secure access for your team
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-200">
                <ShieldCheck size={18} className="text-cyan-300" />
                Modern AI workflow dashboard
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-200">
                <ShieldCheck size={18} className="text-cyan-300" />
                Stripe-ready billing and automation
              </div>
            </div>
          ) : null}
        </section>

        <section className="flex flex-1 flex-col justify-center p-6 sm:p-10 lg:p-12">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-sm font-semibold tracking-[0.2em] text-slate-600 uppercase">
              ABLE
            </Link>
            <Link href={footerLinkHref} className="text-sm font-medium text-cyan-700 transition hover:text-cyan-800">
              {footerLinkText}
            </Link>
          </div>

          <div className="mt-10">
            <p className="text-sm font-medium text-cyan-700">{eyebrow}</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">{title}</h1>
            <p className="mt-2 text-sm leading-7 text-slate-600">{subtitle}</p>
          </div>

          {children}

          <p className="mt-6 text-center text-sm text-slate-500">
            {footerLabel}{" "}
            <Link href={footerLinkHref} className="font-semibold text-cyan-700 hover:text-cyan-800">
              {footerLinkText}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
