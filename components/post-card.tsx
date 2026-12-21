import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { imageUrl, type PostSummary } from "@/sanity/client";

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default function PostCard({ post }: { post: PostSummary }) {
  const cover = post.coverImage ? imageUrl(post.coverImage, 800, 500) : null;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-card transition-colors hover:border-accent/40">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-soft">
        {cover ? (
          <Image
            src={cover}
            alt={post.coverImage?.alt ?? ""}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:28px_28px]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="font-mono text-sm text-muted">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          {post.tags?.length ? <> · {post.tags.slice(0, 2).join(", ")}</> : null}
        </p>
        <h3 className="mt-3 text-xl leading-snug font-bold text-ink">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 leading-relaxed text-muted">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-semibold text-accent">
          Read article <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </article>
  );
}
