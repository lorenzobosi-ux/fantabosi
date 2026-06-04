"use client";

export default function ThirdPlaceSelector({ thirdPlacedTeams, selectedThirds, onToggle }) {
  function isSelected(item) {
    return selectedThirds.some((selected) => selected.id === item.id);
  }

  return (
    <section>
      <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-black text-slate-950">Select the best third-place teams</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
          Twelve teams finished third in your groups. Choose the eight teams that advance to the Round of 32.
        </p>
        <p className="mt-4 text-sm font-bold text-slate-900">
          Selected: {selectedThirds.length} / 8
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-4">
        {thirdPlacedTeams.map((item) => {
          const selected = isSelected(item);
          const disabled = !selected && selectedThirds.length >= 8;

          return (
            <button
              key={item.id}
              type="button"
              disabled={disabled}
              onClick={() => onToggle(item)}
              className={`rounded-3xl border p-5 text-left shadow-sm transition ${
                selected
                  ? "border-slate-950 bg-slate-950 text-white"
                  : disabled
                  ? "border-slate-200 bg-slate-100 text-slate-400"
                  : "border-slate-200 bg-white text-slate-950 hover:-translate-y-0.5 hover:bg-slate-100"
              }`}
            >
              <p className={`text-xs font-bold uppercase tracking-wide ${selected ? "text-slate-300" : "text-slate-500"}`}>
                Group {item.group}
              </p>
              <p className="mt-2 text-lg font-black">{item.team}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
