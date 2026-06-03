import type { Metadata } from "next";
import Link from "next/link";
import { metadata as teachingMeta } from "@/content/blog/teaching-yourself-design.mdx";
import { metadata as typographyMeta } from "@/content/blog/typography-mistakes.mdx";

export const metadata: Metadata = {
  title: "Blog — Craft School",
  description: "Design insights, tutorials, and career advice from the Craft School team.", /* TODO: copy */
};

const posts = [
  { slug: "teaching-yourself-design", meta: teachingMeta },
  { slug: "typography-mistakes", meta: typographyMeta },
];

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <span className="section-label">Blog</span>
          <h1>
            {/* TODO: copy */}
            Ideas on design, brand, and craft.
          </h1>
          <p>
            {/* TODO: copy */}
            Practical guides, case studies, and perspectives from the designers and educators behind Craft School.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="blog-grid">
            {posts.map(({ slug, meta }) => (
              <Link
                key={slug}
                href={`/blog/${slug}`}
                className="blog-post-item"
                style={{ textDecoration: "none" }}
              >
                <span className="blog-post-date">{formatDate(meta.date)}</span>
                <div>
                  <div className="blog-post-title">{meta.title}</div>
                  <p className="blog-post-desc">{meta.description}</p>
                </div>
                <span className="blog-post-meta">{meta.readTime}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
