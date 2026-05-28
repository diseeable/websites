import type { Metadata } from "next";
import Link from "next/link";
import { metadata as gettingStartedMeta } from "@/content/blog/getting-started.mdx";
import { metadata as whatsNewMeta } from "@/content/blog/whats-new.mdx";

export const metadata: Metadata = {
  title: "Blog — ProductName", /* TODO: copy */
  description: "Insights, updates, and guides from the ProductName team.", /* TODO: copy */
};

const posts = [
  { slug: "whats-new", meta: whatsNewMeta },
  { slug: "getting-started", meta: gettingStartedMeta },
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
            Insights from the team
          </h1>
          <p>
            {/* TODO: copy */}
            Product updates, how-to guides, and ideas on building great
            software — from the people who live it.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="blog-grid">
            {posts.map(({ slug, meta }) => (
              <Link key={slug} href={`/blog/${slug}`} className="blog-post-item" style={{ textDecoration: "none" }}>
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
