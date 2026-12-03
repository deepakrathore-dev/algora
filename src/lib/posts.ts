import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

// Blog posts are markdown files in content/blog. A post with "draft: true" is not shown.
const DIR = path.join(process.cwd(), "content", "blog");

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  html: string;
}

function read(file: string): Post & { draft: boolean } {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  return {
    slug: file.replace(/\.md$/, ""),
    title: String(data.title ?? ""),
    description: String(data.description ?? ""),
    date: data.date ? new Date(data.date).toISOString().slice(0, 10) : "",
    author: String(data.author ?? "Algora Team"),
    draft: Boolean(data.draft),
    html: marked.parse(content, { async: false }) as string,
  };
}

export function allPosts(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(read)
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function onePost(slug: string): Post | null {
  return allPosts().find((p) => p.slug === slug) ?? null;
}
