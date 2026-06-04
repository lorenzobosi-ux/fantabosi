"use client";

import TeamSlot from "./TeamSlot";

const roundTitles = {
  roundOf32: "Round of 32",
  roundOf16: "Round of 16",
  quarterFinals: "Quarter-finals",
  semiFinals: "Semi-finals",
  final: "Final",
  thirdPlace: "Third-place match",
};

export default function KnockoutBracket({ rounds, onPickWinner }) {
  const roundOrder = [
    "roundOf32",
    "roundOf16",
    "quarterFinals",
    "semiFinals",
    "final",
    "thirdPlace",
  ];

  return (
    <section>
      <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-black text-slate-950">Knockout bracket</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
          Pick the winner of each match. Winners automatically advance to the next round.
        </p>
      </div>

      <div className="bracket-scroll overflow-x-auto pb-6">
        <div className="flex min-w-[1200px] gap-4">
          {roundOrder.map((roundKey) => (
            <RoundColumn
              key={roundKey}
              title={roundTitles[roundKey]}
              matches={rounds[roundKey] || []}
              roundKey={roundKey}
              onPickWinner={onPickWinner}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function RoundColumn({ title, matches, roundKey, onPickWinner }) {
  return (
    <div className="w-64 shrink-0">
      <h3 className="mb-4 rounded-2xl bg-slate-950 px-4 py-3 text-center text-sm font-black text-white">
        {title}
      </h3>

      <div className="space-y-4">
        {matches.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-5 text-center text-sm text-slate-500">
            Complete previous round.
          </div>
        ) : (
          matches.map((match) => (
            <article key={match.id} className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
              <p className="mb-3 px-1 text-xs font-bold uppercase tracking-wide text-slate-500">
                {match.label}
              </p>

              <div className="space-y-2">
                <TeamSlot
                  team={match.teamA}
                  selected={match.winner?.team === match.teamA?.team}
                  onClick={() => onPickWinner(roundKey, match.id, match.teamA)}
                />

                <TeamSlot
                  team={match.teamB}
                  selected={match.winner?.team === match.teamB?.team}
                  onClick={() => onPickWinner(roundKey, match.id, match.teamB)}
                />
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
