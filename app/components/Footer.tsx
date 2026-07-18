import Link from "next/link";

const NAV_LINKS = [
  { href: "/diagnostic-hub", label: "Diagnostic Hub" },
  { href: "/blog", label: "Knowledge Base" },
  { href: "/credentials", label: "Credentials" },
];

const SOCIAL_LINKS = [
  { href: "https://wa.me/254700000000", label: "WhatsApp" },
  { href: "https://instagram.com/", label: "Instagram" },
  { href: "https://tiktok.com/", label: "TikTok" },
  { href: "https://facebook.com/", label: "Facebook" },
];

export default function Footer() {
  return (
    <footer className="bg-white text-black">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-[1.3fr_1fr_1fr]">
          {/* Wordmark + credential line */}
          <div>
            <span className="font-display text-lg font-bold tracking-tight">
              Shamba Doc
            </span>
            <p className="mt-3 max-w-xs font-body text-sm leading-relaxed text-parchment/60">
              Plant diagnostics and seed advisory for Kenyan farmers, grounded
              in KEPHIS field and laboratory training.
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-parchment/40">
              KEPHIS-trained · Molecular &amp; mycology diagnostics
            </p>
          </div>

          {/* Nav */}
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-parchment/40">
              Navigate
            </span>
            <ul className="mt-4 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-parchment/70 hover:text-parchment"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / social */}
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-parchment/40">
              Reach us
            </span>
            <ul className="mt-4 flex flex-col gap-3">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-parchment/70 hover:text-parchment"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-parchment/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-parchment/40">
            © {new Date().getFullYear()} Shamba Diagnostics. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-parchment/40">
            Nairobi, Kenya
          </p>
        </div>
      </div>
    </footer>
  );
}