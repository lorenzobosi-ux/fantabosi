"use client";

import { ArrowRight } from "lucide-react";

export default function NameForm({ playerName, setPlayerName, onContinue }) {
  const canContinue = playerName.trim().length >= 2;

  return (
    <section className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-3xl font-black tracking-tight text-slate-950">
        Enter your name
      </h2>

      <p className="mt-3 text-sm leading-6 text-slate-600">
        This name will be saved together with the final prediction and included in the exported Excel file.
      </p>

      <label className="mt-8 block">
        <span className="mb-2 block text-sm font-bold text-slate-700">
          Participant name
        </span>
        <input
          value={playerName}
          onChange={(event) => setPlayerName(event.target.value)}
          placeholder="Example: Lorenzo"
          className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-lg font-semibold text-slate-950 outline-none transition focus:border-slate-950"
        />
      </label>

      <div className="mt-8 flex justify-end">
        <button
          type="button"
          disabled={!canContinue}
          onClick={onContinue}
          className={`inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-black transition ${
            canContinue
              ? "bg-slate-950 text-white hover:bg-slate-800"
              : "cursor-not-allowed bg-slate-300 text-slate-500"
          }`}
        >
          Continue
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
