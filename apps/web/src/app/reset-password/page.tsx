import Link from "next/link";
import { ArrowRight, LockOpen } from "lucide-react";

export default function ResetPasswordPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_30%),linear-gradient(135deg,_#07111f_0%,_#111827_100%)] px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-2xl flex-col gap-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur sm:p-8 lg:p-10">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300">
            <LockOpen size={22} />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Password reset</p>
            <h1 className="mt-1 text-3xl font-semibold text-white">A secure reset flow is ready</h1>
          </div>
        </div>

        <p className="text-sm leading-7 text-slate-400">
          If you opened this page from the email link, your reset experience can be connected to Supabase next. For now, the route is live and returns you safely to the sign-in experience.
        </p>

        <Link href="/login" className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
          Return to sign in <ArrowRight size={16} />
        </Link>
      </div>
    </main>
  );
}
