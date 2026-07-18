import Link from "next/link";
import { type Post, formatDate } from "@/lib/posts";
import { CROP_STYLES } from "@/lib/cropStyles";

export default function BlogCard({ post }: { post: Post }) {
  const cropStyle = CROP_STYLES[post.crop];

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex flex-col rounded-sm border ${cropStyle.border} bg-parchment p-5 transition-shadow hover:shadow-md`}
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-ink/40">
        <span>{post.fieldNote}</span>
        <span>{formatDate(post.date)}</span>
      </div>

      <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink group-hover:underline group-hover:decoration-forest/40 group-hover:underline-offset-4">
        {post.title}
      </h3>

      <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-ink/70">
        {post.excerpt}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-3">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest">
          <span className={cropStyle.text}>{post.crop}</span>
          <span className="text-ink/30">·</span>
          <span className="text-ink/50">{post.topic}</span>
        </div>
        <span className="font-body text-xs text-ink/50">{post.readTime}</span>
      </div>
    </Link>
  );
}