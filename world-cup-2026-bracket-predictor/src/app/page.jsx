import Link from "next/link";
import { Trophy, Users, Shuffle, Save } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
            <Trophy size={16} />
            FIFA World Cup 2026
          </div>

          <h1 className="text-5xl font-black tracking-tight text-slate-950 md:text-7xl">
            World Cup 2026 Bracket Predictor
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Build your full prediction: enter your name, rank every group, choose the best third-place teams,
            complete the knockout bracket and save your final prediction.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/predictor"
              className="inline-flex items-center justify-center rounded-2xl bg-slate-950 px-7 py-4 text-base font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              Start prediction
            </Link>

            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-7 py-4 text-base font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-100"
            >
              View features
            </a>
          </div>
        </div>

        <div id="features" className="mt-16 grid gap-4 md:grid-cols-4">
          <FeatureCard icon={<Users size={22} />} title="Player name" text="Every prediction starts with a participant name." />
          <FeatureCard icon={<Shuffle size={22} />} title="Best thirds" text="Select the eight third-place teams that advance." />
          <FeatureCard icon={<Trophy size={22} />} title="Full bracket" text="Predict every knockout match." />
          <FeatureCard icon={<Save size={22} />} title="Export result" text="Download the final prediction as an Excel file." />
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-900">
        {icon}
      </div>
      <h2 className="text-lg font-bold text-slate-950">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
    </div>
  );
}
