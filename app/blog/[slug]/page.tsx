import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import BlogCard from "@/app/components/BlogCard";
import { getAllPosts, getPostBySlug, getRelatedPosts, formatDate } from "@/lib/posts";
import { CROP_STYLES } from "@/lib/cropStyles";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} — Shamba Diagnostics`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);
  const cropStyle = CROP_STYLES[post.crop];

  return (
    <>
      <Header />
      <main className="bg-parchment pt-20">
        <article className="mx-auto max-w-3xl px-6 py-14 lg:px-8">
          <Link
            href="/blog"
            className="font-mono text-xs uppercase tracking-widest text-ink/40 hover:text-ink/70"
          >
            ← Knowledge Base
          </Link>

          {/* Report header strip */}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-ink/10 pb-6 font-mono text-xs uppercase tracking-widest text-ink/40">
            <span>{post.fieldNote}</span>
            <span aria-hidden="true">·</span>
            <span>{formatDate(post.date)}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="mt-6 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            {post.title}
          </h1>

          <div className="mt-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
            <span className={cropStyle.text}>{post.crop}</span>
            <span className="text-ink/30">·</span>
            <span className="text-ink/50">{post.topic}</span>
          </div>

          <div className="mt-8 flex flex-col gap-5">
            {post.body.map((paragraph, i) => (
              <p
                key={i}
                className="font-body text-base leading-relaxed text-ink/80"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* CTA back to diagnostic hub */}
          <div className="mt-12 rounded-sm border border-forest/20 bg-forest/5 p-6">
            <p className="font-body text-sm text-ink/80">
              Seeing this problem in your own field? Send a photo and get
              advisory feedback.
            </p>
            <Link
              href="/diagnostic-hub"
              className="mt-3 inline-flex items-center gap-1 font-body text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest"
            >
              Start a diagnosis →
            </Link>
          </div>
        </article>

        {related.length > 0 && (
          <div className="border-t border-ink/10 bg-parchment">
            <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
              <span className="font-mono text-xs uppercase tracking-widest text-ink/40">
                Related reports
              </span>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {related.map((p) => (
                  <BlogCard key={p.slug} post={p} />
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}