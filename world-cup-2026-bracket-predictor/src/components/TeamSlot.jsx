"use client";

export default function TeamSlot({ team, selected, onClick }) {
  const empty = !team;

  return (
    <button
      type="button"
      disabled={empty}
      onClick={onClick}
      className={`min-h-12 w-full rounded-2xl border px-3 py-3 text-left text-sm transition ${
        empty
          ? "border-slate-200 bg-slate-100 text-slate-400"
          : selected
          ? "border-slate-950 bg-slate-950 text-white"
          : "border-slate-200 bg-white text-slate-900 hover:bg-slate-100"
      }`}
    >
      <span className="block font-bold">{team?.team || "TBD"}</span>
      {team?.source && (
        <span className={`mt-1 block text-xs ${selected ? "text-slate-300" : "text-slate-500"}`}>
          {team.source}
        </span>
      )}
    </button>
  );
}
