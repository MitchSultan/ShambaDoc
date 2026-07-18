const SPECIALTIES = [
  {
    tag: "Molecular Diagnostics",
    tagColor: "text-amber",
    body: "PCR-based pathogen identification — distinguishing look-alike diseases at the genetic level when visual symptoms alone aren't conclusive.",
  },
  {
    tag: "Mycology Lab Diagnostics",
    tagColor: "text-teal",
    body: "Fungal culture identification, separating pathogenic species from harmless saprophytes affecting crop tissue.",
  },
  {
    tag: "Field Inspection & Export Compliance",
    tagColor: "text-rust",
    body: "On-site crop inspection for phytosanitary certification, including pest-free status and MRL-related export requirements.",
  },
];

export default function LabSpecialties() {
  return (
    <section className="border-t border-ink/10 bg-forest text-parchment">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-widest text-parchment/50">
          Lab &amp; Field Expertise
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
          What the diagnosis is grounded in
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {SPECIALTIES.map((s) => (
            <div key={s.tag}>
              <span
                className={`font-mono text-xs font-medium uppercase tracking-widest ${s.tagColor}`}
              >
                {s.tag}
              </span>
              <p className="mt-3 font-body text-sm leading-relaxed text-parchment/80">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}