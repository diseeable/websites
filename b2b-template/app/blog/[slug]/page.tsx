import { notFound } from "next/navigation";
import CTASection from "@/app/components/CTASection";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { slug: "getting-started" },
    { slug: "industry-trends" },
  ];
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let MDXContent: React.ComponentType;
  let postMetadata: { title: string; description: string; date: string; author: string; readTime: string };

  try {
    const mod = await import(`@/content/blog/${slug}.mdx`);
    MDXContent = mod.default;
    postMetadata = mod.metadata;
  } catch {
    notFound();
  }

  return (
    <>
      <div className="container">
        <div className="blog-post-header">
          <h1>{postMetadata.title}</h1>
          <div className="blog-post-header-meta">
            <span>{postMetadata.date}</span>
            <span>{postMetadata.author}</span>
            <span>{postMetadata.readTime}</span>
          </div>
        </div>
        <div className="blog-prose" style={{ marginBottom: "80px" }}>
          <MDXContent />
        </div>
      </div>

      <CTASection
        headline="Ready to accelerate your pipeline?" /* TODO: copy */
        subhead="See how CompanyName can transform your revenue operations in 30 minutes." /* TODO: copy */
        primaryLabel="Book a demo"
        primaryHref="/demo"
        secondaryLabel="View pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
