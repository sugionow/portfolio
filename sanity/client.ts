import { createClient, type PortableTextBlock } from "next-sanity";
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { apiVersion, dataset, isSanityConfigured, projectId } from "./env";

const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: "published" })
  : null;

const builder = isSanityConfigured ? createImageUrlBuilder({ projectId, dataset }) : null;

export function imageUrl(source: SanityImageSource, width: number, height?: number) {
  if (!builder) return null;
  const img = builder.image(source).width(width).auto("format").fit("crop");
  return (height ? img.height(height) : img).url();
}

export type PostImage = SanityImageSource & { alt?: string };

export type PostSummary = {
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  tags?: string[];
  coverImage?: PostImage;
};

export type Post = PostSummary & { body: PortableTextBlock[] };

const summaryFields = `title, "slug": slug.current, excerpt, publishedAt, tags, coverImage`;

/** All published posts, newest first. Returns [] while Sanity is not configured or unreachable. */
export async function getPosts(): Promise<PostSummary[]> {
  if (!client) return [];
  try {
    return await client.fetch(
      `*[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc) { ${summaryFields} }`,
    );
  } catch (err) {
    console.error("Sanity: could not load posts", err);
    return [];
  }
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!client) return null;
  try {
    return await client.fetch(
      `*[_type == "post" && slug.current == $slug && publishedAt <= now()][0] { ${summaryFields}, body }`,
      { slug },
    );
  } catch (err) {
    console.error("Sanity: could not load post", slug, err);
    return null;
  }
}
