import type { Metadata } from "next";
import { notFound } from "next/navigation";

const slugs = ["teaching-yourself-design", "typography-mistakes"];

interface PostMeta {
  title: string;
  description: string;
  date: string;
  author: string;
  readTime: string;
}

export async function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!slugs.includes(slug)) return {};
  const mod = await import(`@/content/blog/${slug}.mdx`);
  const meta = mod.metadata as PostMeta;
  return {
    title: `${meta.title} — Craft School`,
    description: meta.description,
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const mod = await import(`@/content/blog/${slug}.mdx`);
  const Post = mod.default;
  const meta = mod.metadata as PostMeta;

  return (
    <main>
      <div className="container">
        <article className="blog-prose" style={{ paddingTop: "56px", paddingBottom: "96px" }}>
          <header className="blog-post-header">
            <h1>{meta.title}</h1>
            <div className="blog-post-header-meta">
              <span>{formatDate(meta.date)}</span>
              <span>by {meta.author}</span>
              <span>{meta.readTime}</span>
            </div>
          </header>

          <Post />
        </article>
      </div>
    </main>
  );
}
