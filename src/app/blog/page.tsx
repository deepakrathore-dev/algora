import type { Metadata } from "next";
import Link from "next/link";
import { allPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles about data, dashboards and forecasting for B2B firms, from the Algora Analytics team.",
};

export default function Blog() {
  return (
    <section>
      <h1>Blog</h1>
      {allPosts().map((p) => (
        <article key={p.slug} className="card" style={{ marginBottom: 16 }}>
          <h2 style={{ marginTop: 0 }}><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
          <p className="meta">{p.date} by {p.author}</p>
          <p>{p.description}</p>
        </article>
      ))}
    </section>
  );
}
