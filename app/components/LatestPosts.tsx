import Link from "next/link";
import BlogCard from "@/app/components/BlogCard";
import { getLatestPosts } from "@/lib/posts";

export default function LatestPosts() {
  const posts = getLatestPosts(3);

  return (
    <section className="border-t border-ink/10 bg-parchment">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-teal">
              Knowledge Base
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              Latest field reports
            </h2>
          </div>
          <Link
            href="/blog"
            className="font-body text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest"
          >
            Browse all guides →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}