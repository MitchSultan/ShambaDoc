import Link from "next/link";

/**
 * Hero — "Field Report" layout.
 *
 * Left: authoritative headline + dual CTA stack, framed like the header
 * of an inspection report (report no., station, date).
 * Right: an annotated leaf specimen card — the signature element. It's
 * drawn to look like a real diagnostic annotation (pin markers with
 * leader lines to symptom labels), not a decorative illustration.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden  bg-[url(/images/hero.gif)] bg-center bg-no-repeat bg-cover text-white">
      <div className='absolute h-full w-full z-10 bg-black/20'></div>
      <div className="mx-auto z-50 max-w-6xl px-6 py-14 sm:py-20 lg:px-8">
        {/* Report header strip */}
        <div className="mb-10 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-widest text-parchment/60">
          <span>Get Diagnosis</span>
          <span aria-hidden="true">·</span>
          <span>Based in Nairobi</span>
          <span aria-hidden="true">·</span>
          <span>KEPHIS-Trained Diagnostics</span>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Copy + CTAs */}
          <div className="animate-fade-up">
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.25rem]">
              Protecting your yields.
              <br />
              Expert plant diagnostics
              <br />
              &amp; seed advice for
              <br />
              <span className="text-amber">Kenyan farmers.</span>
            </h1>

            <p className="mt-6 max-w-md font-body text-base leading-relaxed text-parchment/80 sm:text-lg">
              Send a photo of a sick crop and get advisory feedback grounded
              in real laboratory diagnostics — not guesswork. Trained through
              KEPHIS in molecular and mycology diagnostics.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/diagnostic-hub"
                className="inline-flex items-center justify-center rounded-sm bg-amber px-6 py-3 font-body text-sm font-semibold text-ink transition-colors hover:bg-amber/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
              >
                Upload a photo for diagnosis →
              </Link>
              <Link
                href="/credentials"
                className="inline-flex items-center justify-center rounded-sm border border-parchment/30 px-6 py-3 font-body text-sm font-semibold text-parchment transition-colors hover:border-parchment/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-parchment"
              >
                View credentials
              </Link>
            </div>
          </div>

          {/* Signature element: annotated leaf specimen card */}
          <div className="relative mx-auto w-full max-w-sm">
            {/* <SpecimenCard /> */}
            
          </div>
        </div>
      </div>
    </section>
  );
}

function SpecimenCard() {
  return (
    <div className="relative rounded-sm border border-parchment/15 bg-ink/40 p-5 backdrop-blur-sm">
      <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-parchment/50">
        <span>Specimen 04-A</span>
        <span>Tomato leaf</span>
      </div>

      <div className="relative overflow-hidden rounded-sm bg-parchment/[0.04]">
        {/* Scan sweep — respects reduced-motion via Tailwind's motion-safe */}
        <div
          aria-hidden="true"
          className="motion-safe:animate-scan pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-amber/25 via-amber/5 to-transparent"
        />
        <svg
          viewBox="0 0 320 340"
          role="img"
          aria-label="Illustration of a tomato leaf annotated with three diagnostic markers: interveinal chlorosis, leaf curl, and a necrotic margin."
          className="h-auto w-full"
        >
          {/* Leaf body */}
          <path
            d="M160 40 C230 60 270 130 250 200 C235 255 195 290 160 305 C125 290 85 255 70 200 C50 130 90 60 160 40 Z"
            fill="#3E5A3F"
            stroke="#8FB27A"
            strokeWidth="1.5"
          />
          {/* Midrib + veins */}
          <path
            d="M160 60 L160 295"
            stroke="#8FB27A"
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M160 100 L110 130 M160 100 L210 130 M160 150 L100 185 M160 150 L220 185 M160 205 L115 235 M160 205 L205 235"
            stroke="#8FB27A"
            strokeWidth="1"
            fill="none"
            opacity="0.7"
          />
          {/* Chlorosis patch (pale interveinal blotch) */}
          <ellipse cx="118" cy="150" rx="20" ry="14" fill="#D8C978" opacity="0.85" />
          {/* Necrotic margin marks */}
          <path
            d="M92 210 Q80 225 90 245 Q100 260 120 268"
            fill="none"
            stroke="#7A4A2E"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.8"
          />
          {/* Leaf curl indicator (edge fold hint) */}
          <path
            d="M210 110 Q232 118 228 138 Q224 152 205 150"
            fill="none"
            stroke="#8FB27A"
            strokeWidth="1.4"
            opacity="0.9"
          />

          {/* Marker 1: chlorosis */}
          <Marker cx={118} cy={150} labelX={20} labelY={118} label="Interveinal chlorosis" />
          {/* Marker 2: leaf curl */}
          <Marker cx={216} cy={128} labelX={222} labelY={90} label="Leaf curl" align="end" />
          {/* Marker 3: necrotic margin */}
          <Marker cx={100} cy={235} labelX={14} labelY={260} label="Necrotic margin" />
        </svg>
      </div>

      <p className="mt-4 font-mono text-[11px] leading-relaxed text-parchment/50">
        Sample annotation from a diagnostic report — this is what your photo
        gets back in the Diagnostic Hub.
      </p>
    </div>
  );
}

function Marker({
  cx,
  cy,
  labelX,
  labelY,
  label,
  align = "start",
}: {
  cx: number;
  cy: number;
  labelX: number;
  labelY: number;
  label: string;
  align?: "start" | "end";
}) {
  return (
    <g>
      <line x1={cx} y1={cy} x2={labelX + (align === "end" ? 55 : 0)} y2={labelY} stroke="#E2932E" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="3.5" fill="#E2932E" />
      <text
        x={labelX}
        y={labelY - 6}
        textAnchor={align === "end" ? "end" : "start"}
        className="font-mono"
        fontSize="9.5"
        fill="#F3EFDD"
        opacity="0.85"
      >
        {label}
      </text>
    </g>
  );
}