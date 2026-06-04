"use client";

import { RotateCcw } from "lucide-react";

export default function GroupCard({ groupName, teams, ranking, onChange }) {
  const selectedTeams = ranking || [];

  function selectTeam(team) {
    if (selectedTeams.includes(team)) return;
    if (selectedTeams.length >= 4) return;

    const nextRanking = [...selectedTeams, team];

    if (nextRanking.length === 3) {
      const remainingTeam = teams.find((candidate) => !nextRanking.includes(candidate));
      if (remainingTeam) nextRanking.push(remainingTeam);
    }

    onChange(groupName, nextRanking);
  }

  function resetGroup() {
    onChange(groupName, []);
  }

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-950">Group {groupName}</h2>
          <p className="mt-1 text-xs text-slate-500">Tap teams in finishing order.</p>
        </div>

        <button
          type="button"
          onClick={resetGroup}
          className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100"
          aria-label={`Reset group ${groupName}`}
        >
          <RotateCcw size={16} />
        </button>
      </div>

      <div className="space-y-2">
        {teams.map((team) => {
          const position = selectedTeams.indexOf(team);
          const selected = position >= 0;

          return (
            <button
              key={team}
              type="button"
              onClick={() => selectTeam(team)}
              className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                selected
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-slate-200 bg-white text-slate-900 hover:bg-slate-100"
              }`}
            >
              <span className="flex items-center justify-between gap-3">
                <span className="font-semibold">{team}</span>
                {selected && (
                  <span className="rounded-full bg-white px-2.5 py-1 text-xs font-black text-slate-950">
                    {position + 1}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-2xl bg-slate-50 p-4">
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
          Current ranking
        </p>

        <ol className="space-y-1 text-sm">
          {[0, 1, 2, 3].map((index) => (
            <li key={index} className="flex justify-between text-slate-700">
              <span>{index + 1}.</span>
              <span className="font-semibold">{selectedTeams[index] || "—"}</span>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}
