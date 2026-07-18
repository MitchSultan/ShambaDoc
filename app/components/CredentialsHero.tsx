export default function CredentialsHero() {
  return (
    <section className="bg-forest text-parchment">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20 lg:px-8">
        <div className="mb-10 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-widest text-parchment/60">
          <span>Report No. 0417-C</span>
          <span aria-hidden="true">·</span>
          <span>Credentials File</span>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
              Trained through KEPHIS.
              <br />
              <span className="text-amber">Grounded in the lab.</span>
            </h1>
            <p className="mt-6 max-w-md font-body text-base leading-relaxed text-parchment/80 sm:text-lg">
              Every diagnosis this site publishes is backed by field
              inspection training and laboratory experience in molecular and
              mycology diagnostics — not a guess from a photo alone.
            </p>
          </div>

          <div className="mx-auto flex w-full max-w-xs justify-center">
            <CertificationSeal />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Signature element — a circular inspection seal, styled after an official
 * certification stamp. Text runs along the circumference; the center marks
 * the core credential. Pure SVG, no image request.
 */
function CertificationSeal() {
  const radius = 92;
  const cx = 110;
  const cy = 110;

  return (
    <svg
      viewBox="0 0 220 220"
      role="img"
      aria-label="Certification seal reading KEPHIS-Trained Plant Health Inspector, Molecular and Mycology Diagnostics"
      className="h-auto w-56"
    >
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke="#E2932E"
        strokeWidth="1.5"
      />
      <circle
        cx={cx}
        cy={cy}
        r={radius - 10}
        fill="none"
        stroke="#F3EFDD"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <defs>
        <path
          id="sealTopPath"
          d={`M ${cx - radius + 18} ${cy} A ${radius - 18} ${radius - 18} 0 0 1 ${cx + radius - 18} ${cy}`}
          fill="none"
        />
        <path
          id="sealBottomPath"
          d={`M ${cx - radius + 18} ${cy} A ${radius - 18} ${radius - 18} 0 0 0 ${cx + radius - 18} ${cy}`}
          fill="none"
        />
      </defs>
      <text fontSize="9.5" letterSpacing="2" fill="#F3EFDD" className="font-mono">
        <textPath href="#sealTopPath" startOffset="50%" textAnchor="middle">
          KEPHIS-TRAINED INSPECTOR
        </textPath>
      </text>
      <text fontSize="9.5" letterSpacing="2" fill="#F3EFDD" className="font-mono">
        <textPath href="#sealBottomPath" startOffset="50%" textAnchor="middle">
          MOLECULAR · MYCOLOGY LAB
        </textPath>
      </text>

      {/* Center mark */}
      <circle cx={cx} cy={cy} r="30" fill="none" stroke="#E2932E" strokeWidth="1.2" />
      <path
        d={`M ${cx - 12} ${cy + 2} L ${cx - 3} ${cy + 11} L ${cx + 13} ${cy - 10}`}
        fill="none"
        stroke="#E2932E"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}