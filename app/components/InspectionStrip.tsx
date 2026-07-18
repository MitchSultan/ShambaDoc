const STAMPS = [
  { value: "12+ yrs", label: "KEPHIS field & lab experience" },
  { value: "40+", label: "Crop types diagnosed" },
  { value: "<24 hrs", label: "Typical advisory turnaround" },
  { value: "Molecular", label: "& mycology lab background" },
];

export default function InspectionStrip() {
  return (
    <section className="border-b border-ink/10 bg-white text-black">
      <div className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
        <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {STAMPS.map((stamp) => (
            <div
              key={stamp.label}
              className="border-l-2 border-rust/40 pl-4"
            >
              <dt className="font-mono text-[11px] uppercase tracking-widest text-ink/50">
                {stamp.label}
              </dt>
              <dd className="mt-1 font-display text-2xl font-bold ">
                {stamp.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}