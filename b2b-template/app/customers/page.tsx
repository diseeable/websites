import CaseStudyCard from "@/app/components/CaseStudyCard";
import MetricsBar from "@/app/components/MetricsBar";
import CTASection from "@/app/components/CTASection";

const caseStudies = [
  {
    slug: "acme-corp",
    company: "Acme Corp",
    metric: "2.4× faster deal cycles",
    excerpt: "How Acme Corp eliminated manual handoffs and doubled their close rate in 90 days.", /* TODO: copy */
    industry: "Technology",
  },
  {
    slug: "globex-industries",
    company: "Globex Industries",
    metric: "60% reduction in onboarding time",
    excerpt: "Globex cut customer onboarding from 6 weeks to under 2 using automated workflows.", /* TODO: copy */
    industry: "Manufacturing",
  },
  {
    slug: "apex-solutions",
    company: "Apex Solutions",
    metric: "$4.2M additional ARR",
    excerpt: "Apex unlocked $4.2M in net new ARR by improving forecast accuracy and pipeline hygiene.", /* TODO: copy */
    industry: "Financial Services",
  },
];

export default function CustomersPage() {
  return (
    <>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">Customers</span>
          <h1>Customer stories</h1> {/* TODO: copy */}
          <p>
            {/* TODO: copy */}
            Real results from real revenue teams. See how companies like yours are transforming their pipeline with CompanyName.
          </p>
        </div>
      </div>

      <MetricsBar />

      <div className="container">
        <section style={{ padding: "80px 0" }}>
          {/* TODO: add industry/role filter */}
          <div className="case-study-grid">
            {caseStudies.map((cs) => (
              <CaseStudyCard key={cs.slug} {...cs} />
            ))}
          </div>
        </section>
      </div>

      <CTASection
        headline="Join 500+ revenue teams" /* TODO: copy */
        subhead="See how CompanyName can accelerate your pipeline — just like these customers." /* TODO: copy */
        primaryLabel="Book a demo"
        primaryHref="/demo"
        secondaryLabel="View pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
