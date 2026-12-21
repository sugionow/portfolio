import type { Metadata } from "next";
import { PenLine } from "lucide-react";
import PostCard from "@/components/post-card";
import { getPosts } from "@/sanity/client";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog | Sugiono",
  description: "Notes on Laravel, React, databases and building enterprise web systems end to end.",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <header className="max-w-2xl">
        <p className="mb-4 text-lg font-semibold text-accent">/ Blog</p>
        <h1 className="text-4xl leading-[1.15] font-extrabold tracking-tight text-ink [text-wrap:balance] sm:text-5xl">
          Notes from building web systems
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          What I learn shipping Laravel backends, React dashboards and the databases behind them.
        </p>
      </header>

      {posts.length ? (
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      ) : (
        <div className="mt-14 flex flex-col items-center rounded-3xl border border-dashed border-line bg-card px-6 py-16 text-center">
          <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent">
            <PenLine className="size-5" aria-hidden />
          </span>
          <h2 className="mt-5 text-xl font-bold text-ink">No articles yet</h2>
          <p className="mt-2 max-w-sm text-muted">The first posts are on the way. Check back soon.</p>
        </div>
      )}
    </div>
  );
}
