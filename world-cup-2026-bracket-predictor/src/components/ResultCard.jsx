"use client";

import { Download, Trophy } from "lucide-react";

export default function ResultCard({ playerName, champion, thirdPlaceWinner, onExport }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-950 text-white">
        <Trophy size={30} />
      </div>

      <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
        Prediction by
      </p>

      <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">
        {playerName || "Unnamed player"}
      </h2>

      <p className="mt-8 text-sm font-bold uppercase tracking-wide text-slate-500">
        Predicted champion
      </p>

      <h3 className="mt-3 text-5xl font-black tracking-tight text-slate-950">
        {champion?.team || "No champion yet"}
      </h3>

      {thirdPlaceWinner?.team && (
        <p className="mt-6 text-slate-600">
          Predicted third place: <strong className="text-slate-950">{thirdPlaceWinner.team}</strong>
        </p>
      )}

      {!champion?.team && (
        <p className="mt-6 text-sm text-slate-600">
          Complete the final in the knockout bracket to see your predicted champion.
        </p>
      )}

      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={onExport}
          className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-3 text-sm font-black text-white transition hover:bg-slate-800"
        >
          <Download size={16} />
          Save final prediction as Excel
        </button>
      </div>
    </section>
  );
}
