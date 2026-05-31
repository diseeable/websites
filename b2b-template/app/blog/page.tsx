import Link from "next/link";
import { metadata as gettingStartedMeta } from "@/content/blog/getting-started.mdx";
import { metadata as industryTrendsMeta } from "@/content/blog/industry-trends.mdx";

const posts = [
  { slug: "getting-started", ...gettingStartedMeta },
  { slug: "industry-trends", ...industryTrendsMeta },
];

export default function BlogPage() {
  return (
    <div className="container">
      <div className="page-header">
        <span className="eyebrow">Blog</span>
        <h1>Insights for revenue teams</h1> {/* TODO: copy */}
        <p>
          {/* TODO: copy */}
          Practical advice on revenue operations, sales process, and B2B growth.
        </p>
      </div>

      <section style={{ marginBottom: "80px" }}>
        <div className="blog-grid">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} style={{ display: "block", textDecoration: "none" }}>
              <div className="blog-post-item">
                <span className="blog-post-date">{post.date}</span>
                <div>
                  <p className="blog-post-title">{post.title}</p>
                  <p className="blog-post-desc">{post.description}</p>
                </div>
                <span className="blog-post-meta">{post.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Subscribe section */}
      <section style={{ borderTop: "1px solid #e4e4e4", paddingTop: "64px", paddingBottom: "80px", maxWidth: "480px" }}>
        <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "16px" }}>Subscribe to updates</h2> {/* TODO: copy */}
        <p style={{ fontSize: "14px", color: "#888", lineHeight: 1.7, marginBottom: "24px" }}>
          {/* TODO: copy */}
          Get the latest articles on revenue operations and B2B growth delivered to your inbox.
        </p>
        {/* TODO: wire newsletter form */}
        <form action="#" method="post" style={{ display: "flex", gap: "8px" }}>
          <input type="email" placeholder="Work email" className="form-input" style={{ flex: 1 }} />
          <button type="submit" className="btn-primary">Subscribe</button>
        </form>
      </section>
    </div>
  );
}
