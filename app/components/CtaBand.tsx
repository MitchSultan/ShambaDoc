import Link from "next/link";

export default function CtaBand() {
  return (
    <section className="bg-ink text-parchment">
      <div className="mx-auto max-w-4xl px-6 py-14 text-center lg:px-8">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">
          Have a crop showing these symptoms?
        </h2>
        <p className="mx-auto mt-3 max-w-md font-body text-sm text-parchment/70">
          Send a photo through the Diagnostic Hub and get advisory feedback
          grounded in the same training behind this page.
        </p>
        <Link
          href="/diagnostic-hub"
          className="mt-6 inline-flex items-center justify-center rounded-sm bg-amber px-6 py-3 font-body text-sm font-semibold text-ink transition-colors hover:bg-amber/90"
        >
          Upload a photo for diagnosis →
        </Link>
      </div>
    </section>
  );
}