import Link from "next/link";

const TEASERS = [
  {
    tag: "Diagnostic Hub",
    tagColor: "text-amber",
    url:"/images/fruit.jpeg",
    title: "Send a photo, get a real answer.",
    body: "Upload images of an affected crop and receive advisory feedback grounded in laboratory diagnostic method — the same approach used in KEPHIS field inspections.",
    href: "/diagnostic-hub",
    cta: "Start a diagnosis",
  },
  {
    tag: "Knowledge Base",
    tagColor: "text-teal",
    
    url:"/images/seed.jpeg",
    title: "Guides for the problems costing you money.",
    body: "Organized by crop — maize, avocado, tomato — and by issue: pests, disease, soil health. Written to solve one problem at a time, fast.",
    href: "/blog",
    cta: "Browse the guides",
  },
  {
    tag: "Credentials",
    tagColor: "text-rust",
    
    url:"/images/beans.jpeg",
    title: "Who's behind the diagnosis.",
    body: "KEPHIS background, certifications, and hands-on experience in molecular and mycology laboratory diagnostics — so you know the advice is grounded in real training.",
    href: "/credentials",
    cta: "See the background",
  },
];

export default function SectionTeasers() {
  return (
    <section className="bg-white text-black">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {TEASERS.map((t) => (
            <div key={t.tag} className="flex flex-col">
              <span
                className={`font-mono text-xs font-medium uppercase tracking-widest ${t.tagColor}`}
              >
                {t.tag}
              </span>
              <span className="">
                <img src={t.url}  className="w-full h-64" />
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-ink">
                {t.title}
              </h3>
              <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-ink/70">
                {t.body}
              </p>
              <Link
                href={t.href}
                className="mt-8 inline-flex w-fit items-center gap-1 font-body text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest"
              >
                {t.cta} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}