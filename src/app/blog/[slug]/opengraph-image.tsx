import { getBlogPost, getBlogPosts } from "@/lib/blog";
import { ogCard, ogSize } from "@/lib/og";

export const alt = "Essay by Rajesh Jadhav";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getBlogPost((await params).slug);
  return ogCard(post?.metadata.title ?? "Writing", "Essay");
}
