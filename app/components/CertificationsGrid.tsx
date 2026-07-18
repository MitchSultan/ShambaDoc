const CERTIFICATIONS = [
  {
    title: "Certified Plant Health Inspector",
    body: "KEPHIS",
    year: "2017",
  },
  {
    title: "Molecular Plant Pathology Diagnostics",
    body: "KEPHIS Molecular Diagnostics Unit",
    year: "2019",
  },
  {
    title: "Mycology Laboratory Techniques",
    body: "KEPHIS Mycology Laboratory",
    year: "2021",
  },
  {
    title: "Seed Certification & Quality Assurance",
    body: "KEPHIS",
    year: "2018",
  },
  {
    title: "Integrated Pest Management Practitioner",
    body: "KEPHIS Extension Training",
    year: "2020",
  },
  {
    title: "Phytosanitary Export Compliance",
    body: "KEPHIS",
    year: "2022",
  },
];

export default function CertificationsGrid() {
  return (
    <section className="border-t border-ink/10 bg-parchment">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-widest text-teal">
          Certifications
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
          Formal credentials
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="flex flex-col rounded-sm border border-ink/10 bg-white/40 p-5"
            >
              <span className="font-mono text-[11px] uppercase tracking-widest text-ink/40">
                {cert.year}
              </span>
              <h3 className="mt-2 font-display text-base font-bold leading-snug text-ink">
                {cert.title}
              </h3>
              <p className="mt-1 font-body text-sm text-ink/60">{cert.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}