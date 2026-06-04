import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { courses, getCourse } from "@/lib/courses";
import CoursePlayer from "@/app/components/CoursePlayer";
import SyllabusAccordion from "@/app/components/SyllabusAccordion";
import TestimonialCard from "@/app/components/TestimonialCard";

export async function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};
  return {
    title: `${course.title} — Craft School`,
    description: course.description,
  };
}

const courseTestimonials: Record<string, { quote: string; name: string; role: string }[]> = {
  "design-fundamentals": [
    {
      quote: "I finished the course in two weekends and immediately reworked my entire portfolio. Got three client inquiries the following week.",
      name: "Tom Adeyemi",
      role: "Design student turned freelancer",
    },
    {
      quote: "Maya explains colour theory in a way that finally made it click for me. I'd read five books on this before with no luck.",
      name: "Zara Kim",
      role: "UI Designer",
    },
  ],
  "brand-strategy": [
    {
      quote: "The competitive mapping framework alone was worth ten times the price. We used it to reposition our startup and raised our seed round three months later.",
      name: "David Park",
      role: "Founder",
    },
    {
      quote: "Best brand course I've taken, and I've taken a lot. James is candid about what actually matters vs. what sounds good in theory.",
      name: "Amelia Rogers",
      role: "Brand Strategist",
    },
  ],
  "content-creation": [
    {
      quote: "From 200 to 8,000 followers in six months. I followed the content calendar framework exactly and the results shocked me.",
      name: "Chris Osei",
      role: "Creator & Consultant",
    },
    {
      quote: "Sofia teaches with such clarity. The module on writing hooks alone transformed my open rates from 18% to 41%.",
      name: "Nina Johansson",
      role: "Email Marketer",
    },
  ],
  "typography-mastery": [
    {
      quote: "After twenty years in design, I still learned things from this course. The variable fonts section is something I've never seen covered anywhere else.",
      name: "Laurent Dupont",
      role: "Senior Art Director",
    },
    {
      quote: "Typography Mastery is the most thorough course I've encountered online or in any design school. Maya's depth of knowledge is remarkable.",
      name: "Hana Yamoto",
      role: "Type Designer",
    },
  ],
};

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const testimonials = courseTestimonials[slug] ?? [];

  return (
    <main>
      {/* ── Course hero ── */}
      <section className="course-hero">
        <div className="container">
          <span className="section-label">{course.level} · {course.duration}</span>
          <h1>{course.title}</h1>
          <p className="course-hero-subtitle">{course.subtitle}</p>
          <div className="course-hero-meta">
            <span className="course-hero-meta-item">
              with <strong>{course.instructor}</strong>
            </span>
            <span className="course-hero-meta-item">⭐ {course.rating} rating</span>
            <span className="course-hero-meta-item">{course.students.toLocaleString()} students</span>
            <span className="course-hero-meta-item" style={{ marginLeft: "auto", fontSize: "24px", fontWeight: 700, letterSpacing: "-0.02em", fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)" }}>
              ${course.price}
            </span>
            <Link href="/signup" className="btn-primary">
              Enroll now {/* TODO: connect to Stripe */}
            </Link>
          </div>
        </div>
      </section>

      {/* ── Video preview ── */}
      <div className="container" style={{ padding: "0 40px", marginTop: "40px" }}>
        {/* Using qYzbzuBmqDo for all courses — template placeholder */}
        <CoursePlayer videoId="qYzbzuBmqDo" title={`${course.title} — preview`} />
      </div>

      {/* ── Two-column layout ── */}
      <div className="container">
        <div className="course-detail-layout">
          {/* ─ Main content ─ */}
          <div className="course-detail-main">
            {/* Description */}
            <div>
              <h2 style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "16px" }}>
                About this course
              </h2>
              <p style={{ fontSize: "15px", color: "#888888", lineHeight: 1.75 }}>
                {course.description}
              </p>
            </div>

            {/* Topics */}
            <div>
              <h2 style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "20px" }}>
                What you&apos;ll learn
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                {course.topics.map((t) => (
                  <div key={t} style={{ fontSize: "14px", color: "#444444", paddingLeft: "20px", position: "relative" }}>
                    <span style={{ position: "absolute", left: 0, color: "#aaaaaa" }}>✓</span>
                    {t}
                  </div>
                ))}
              </div>
            </div>

            {/* Syllabus */}
            <div>
              <h2 style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "20px" }}>
                Course syllabus
              </h2>
              <SyllabusAccordion modules={course.modules} />
            </div>

            {/* Instructor bio */}
            <div style={{ borderTop: "1px solid #e4e4e4", paddingTop: "40px" }}>
              <h2 style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "20px" }}>
                Your instructor
              </h2>
              <div style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>
                <div style={{ width: "80px", height: "80px", background: "#f0f0f0", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", color: "#cccccc", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  Photo {/* TODO: instructor photo */}
                </div>
                <div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#0a0a0a", marginBottom: "4px" }}>
                    {course.instructor}
                  </h3>
                  <p style={{ fontSize: "13px", color: "#888888", marginBottom: "12px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                    {/* TODO: copy — instructor credentials */}
                    Designer & Educator
                  </p>
                  <p style={{ fontSize: "14px", color: "#888888", lineHeight: 1.75 }}>
                    {/* TODO: copy */}
                    {course.instructor} brings years of real-world practice to every lesson. Their courses are built around what actually works in studios, agencies, and in-house teams — not just academic frameworks.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ─ Sticky sidebar ─ */}
          <div className="course-detail-sidebar">
            <div className="course-sidebar-price">${course.price}</div>
            <Link href="/signup" className="btn-primary" style={{ width: "100%", textAlign: "center" }}>
              Enroll now {/* TODO: connect to Stripe */}
            </Link>
            <Link href="/pricing" className="btn-secondary" style={{ width: "100%", textAlign: "center" }}>
              View Pro membership
            </Link>
            <div className="course-sidebar-includes">
              <span className="course-sidebar-includes-title">This course includes</span>
              <div className="course-sidebar-includes-item">{course.duration} of video content</div>
              <div className="course-sidebar-includes-item">Lifetime access</div>
              <div className="course-sidebar-includes-item">{course.modules.length} modules · {course.modules.reduce((sum, m) => sum + m.lessons.length, 0)} lessons</div>
              <div className="course-sidebar-includes-item">Downloadable resources</div>
              <div className="course-sidebar-includes-item">Community access</div>
              <div className="course-sidebar-includes-item">Certificate of completion (Pro)</div>
              <div className="course-sidebar-includes-item">14-day money-back guarantee</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Testimonials ── */}
      {testimonials.length > 0 && (
        <section className="section" style={{ borderTop: "1px solid #e4e4e4" }}>
          <div className="container">
            <div style={{ marginBottom: "48px" }}>
              <span className="section-label">Student Reviews</span>
              <h2 className="section-title">What students say</h2>
            </div>
            <div className="testimonial-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              {testimonials.map((t) => (
                <TestimonialCard key={t.name} quote={t.quote} name={t.name} role={t.role} course={course.title} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
