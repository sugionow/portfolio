import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PortableText, type PortableTextComponents } from "next-sanity";
import { formatDate } from "@/components/post-card";
import { getPost, getPosts, imageUrl, type PostImage } from "@/sanity/client";

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Article not found | Sugiono" };
  const cover = post.coverImage ? imageUrl(post.coverImage, 1200, 630) : null;
  return {
    title: `${post.title} | Sugiono`,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article", images: cover ? [cover] : undefined },
  };
}

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: PostImage }) => {
      const src = imageUrl(value, 1400);
      if (!src) return null;
      return (
        <figure className="my-8 overflow-hidden rounded-2xl border border-line">
          <Image src={src} alt={value.alt ?? ""} width={1400} height={875} sizes="(min-width: 768px) 720px, 100vw" className="h-auto w-full" />
        </figure>
      );
    },
    code: ({ value }: { value: { language?: string; code?: string } }) => (
      <pre className="my-6 overflow-x-auto rounded-2xl border border-line bg-soft p-5 font-mono text-sm leading-relaxed text-ink">
        {value.language ? <span className="mb-3 block text-xs text-muted">{value.language}</span> : null}
        <code>{value.code}</code>
      </pre>
    ),
  },
  block: {
    h2: ({ children }) => <h2 className="mt-12 mb-4 text-2xl font-bold text-ink sm:text-3xl">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-10 mb-3 text-xl font-bold text-ink">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-2 border-accent pl-5 text-lg text-ink">{children}</blockquote>
    ),
    normal: ({ children }) => <p className="my-5">{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="my-5 list-disc space-y-2 pl-6 marker:text-accent">{children}</ul>,
    number: ({ children }) => <ol className="my-5 list-decimal space-y-2 pl-6 marker:text-muted">{children}</ol>,
  },
  marks: {
    code: ({ children }) => <code className="rounded-md bg-soft px-1.5 py-0.5 font-mono text-[0.9em] text-ink">{children}</code>,
    link: ({ children, value }) => {
      const href: string = value?.href ?? "#";
      const external = /^https?:\/\//.test(href);
      return (
        <a href={href} className="font-medium text-accent underline underline-offset-4" {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
          {children}
        </a>
      );
    },
  },
};

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const cover = post.coverImage ? imageUrl(post.coverImage, 1600, 900) : null;

  return (
    <article className="mx-auto max-w-3xl px-5 sm:px-8">
      <Link href="/blog" className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline">
        <ArrowLeft className="size-4" aria-hidden /> All articles
      </Link>
      <p className="mt-8 font-mono text-sm text-muted">
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        {post.tags?.length ? <> · {post.tags.join(", ")}</> : null}
      </p>
      <h1 className="mt-3 text-4xl leading-[1.15] font-extrabold tracking-tight text-ink [text-wrap:balance] sm:text-5xl">
        {post.title}
      </h1>
      <p className="mt-5 text-xl leading-relaxed text-muted">{post.excerpt}</p>
      {cover ? (
        <div className="mt-10 overflow-hidden rounded-3xl border border-line">
          <Image src={cover} alt={post.coverImage?.alt ?? ""} width={1600} height={900} preload sizes="(min-width: 768px) 768px, 100vw" className="h-auto w-full" />
        </div>
      ) : null}
      <div className="mt-10 max-w-prose text-lg leading-[1.75] text-body">
        <PortableText value={post.body ?? []} components={components} />
      </div>
    </article>
  );
}
