const TIMELINE = [
  {
    range: "2024 — Present",
    role: "Independent Plant Diagnostics Advisor",
    org: "Shamba Diagnostics",
    note: "Advisory diagnostics and seed guidance for farmers, direct via photo submission and WhatsApp.",
  },
  {
    range: "2021 — 2024",
    role: "Senior Inspector, Mycology Laboratory",
    org: "KEPHIS",
    note: "Fungal culture identification and pathogen confirmation supporting phytosanitary certification.",
  },
  {
    range: "2017 — 2021",
    role: "Plant Health Inspector, Molecular Diagnostics Unit",
    org: "KEPHIS",
    note: "PCR-based pathogen identification for export compliance and quarantine pest screening.",
  },
  {
    range: "2014 — 2017",
    role: "Plant Health Inspector Trainee",
    org: "KEPHIS — Nairobi Station",
    note: "Field inspection training across crop health, seed certification, and pest survey protocol.",
  },
];

export default function CareerTimeline() {
  return (
    <section className="bg-parchment">
      <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-widest text-ink/40">
          Field Record
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
          Career timeline
        </h2>

        <ol className="mt-10 flex flex-col gap-8">
          {TIMELINE.map((entry) => (
            <li
              key={entry.range}
              className="border-l-2 border-rust/40 pl-5"
            >
              <span className="font-mono text-[11px] uppercase tracking-widest text-ink/40">
                {entry.range}
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-ink">
                {entry.role}
              </h3>
              <p className="mt-0.5 font-body text-sm font-medium text-forest">
                {entry.org}
              </p>
              <p className="mt-2 max-w-xl font-body text-sm leading-relaxed text-ink/70">
                {entry.note}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}