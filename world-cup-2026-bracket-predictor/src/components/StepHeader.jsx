export default function StepHeader({ currentStep }) {
  const steps = [
    { key: "name", label: "1. Name" },
    { key: "groups", label: "2. Groups" },
    { key: "thirds", label: "3. Best thirds" },
    { key: "knockout", label: "4. Knockout" },
    { key: "result", label: "5. Result" },
  ];

  return (
    <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="grid gap-2 md:grid-cols-5">
        {steps.map((step) => {
          const active = step.key === currentStep;

          return (
            <div
              key={step.key}
              className={`rounded-2xl px-4 py-3 text-sm font-semibold ${
                active
                  ? "bg-slate-950 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {step.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
