import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allPosts, onePost } from "@/lib/posts";

export function generateStaticParams() {
  return allPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = onePost((await params).slug);
  if (!post) return {};
  return { title: post.title, description: post.description || undefined };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = onePost((await params).slug);
  if (!post) notFound();
  return (
    <article className="post">
      <h1>{post.title}</h1>
      <p className="meta">{post.date} by {post.author}</p>
      <div dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}
