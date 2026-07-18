import type { Metadata } from "next";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import BlogIndexClient from "./BlogIndexClient";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Knowledge Base — Shamba Diagnostics",
  description:
    "Guides on seed security, pest management, export readiness, and disease diagnostics for Kenyan farmers — organized by crop and issue.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <>
      <Header />
      <main className="bg-parchment pt-20">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
          <div className="mb-10 font-mono text-xs uppercase tracking-widest text-ink/40">
            Knowledge Base
          </div>
          <h1 className="max-w-2xl font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            Guides for the problems costing you money.
          </h1>
          <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-ink/70">
            Organized by crop and by issue — written to solve one problem at a
            time, sourced from real field and lab diagnostics.
          </p>

          <div className="mt-10">
            <BlogIndexClient posts={posts} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}