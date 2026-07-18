"use client";

import { useMemo, useState } from "react";
import { type Post, type Crop, type Topic, CROPS, TOPICS } from "@/lib/posts";
import BlogCard from "@/app/components/BlogCard";

export default function BlogIndexClient({ posts }: { posts: Post[] }) {
  const [crop, setCrop] = useState<Crop | "All">("All");
  const [topic, setTopic] = useState<Topic | "All">("All");

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const cropMatch = crop === "All" || p.crop === crop;
      const topicMatch = topic === "All" || p.topic === topic;
      return cropMatch && topicMatch;
    });
  }, [posts, crop, topic]);

  return (
    <>
      <div className="flex flex-col gap-4 border-b border-ink/10 pb-6">
        <FilterRow
          label="Crop"
          value={crop}
          options={CROPS}
          onChange={setCrop}
        />
        <FilterRow
          label="Issue"
          value={topic}
          options={TOPICS}
          onChange={setTopic}
        />
      </div>

      <p className="mt-6 font-mono text-xs uppercase tracking-widest text-ink/40">
        {filtered.length} {filtered.length === 1 ? "report" : "reports"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-10 font-body text-sm text-ink/60">
          No reports match that combination yet — try a different filter.
        </p>
      )}
    </>
  );
}

function FilterRow<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T | "All";
  options: T[];
  onChange: (val: T | "All") => void;
}) {
  const allOptions: (T | "All")[] = ["All", ...options];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 font-mono text-[11px] uppercase tracking-widest text-ink/40">
        {label}
      </span>
      {allOptions.map((opt) => {
        const active = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            aria-pressed={active}
            className={`rounded-sm border px-3 py-1.5 font-body text-xs font-medium transition-colors ${
              active
                ? "border-forest bg-forest text-parchment"
                : "border-ink/15 text-ink/60 hover:border-ink/30 hover:text-ink"
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}