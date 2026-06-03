import type { Metadata } from "next";
import Link from "next/link";
import { courses } from "@/lib/courses";
import CourseCard from "./components/CourseCard";
import TestimonialCard from "./components/TestimonialCard";
import FAQ from "./components/FAQ";
import Newsletter from "./components/Newsletter";

export const metadata: Metadata = {
  title: "Craft School — Learn design, brand, and content from working creators",
  description: "Expert-led courses in visual design, brand strategy, content creation, and typography. Join 4,200+ students building skills that matter.",
};

const testimonials = [
  {
    quote: "Craft School completely changed how I approach visual design. Within three weeks of finishing Design Fundamentals, I landed my first freelance project at a rate I never thought possible.",
    name: "Priya Srinivasan",
    course: "Design Fundamentals",
    role: "Freelance Designer",
  },
  {
    quote: "The Brand Strategy course is the most practical resource I've found anywhere — online or in school. The instructor teaches like someone who has actually built brands, not just studied them.",
    name: "Marcus Webb",
    course: "Brand Strategy",
    role: "Founder, Verb Studio",
  },
  {
    quote: "I went from posting inconsistently and getting almost no engagement to having a newsletter with 2,000 subscribers in four months. The Content Creation course gave me the system I needed.",
    name: "Leila Nasser",
    course: "Content Creation",
    role: "Content Strategist",
  },
];

const faqItems = [
  {
    question: "Do I get lifetime access to the course material?",
    answer: "Yes. Once you enrol in a course, you have lifetime access to all lessons, resources, and any future updates. Learn at your own pace — there are no deadlines.",
  },
  {
    question: "Are the courses suitable for complete beginners?",
    answer: "It depends on the course. Design Fundamentals and Content Creation are built for beginners with no prior experience. Brand Strategy is best if you have some design or marketing background. Typography Mastery is our most advanced offering and assumes comfort with design tools.",
  },
  {
    question: "Do you offer refunds?",
    answer: "We offer a 14-day, no-questions-asked refund on all individual course purchases. If you're on a Pro membership, you can cancel any time — you will keep access until the end of your billing period.",
  },
  {
    question: "What is the difference between a course and a cohort?",
    answer: "Courses are self-paced — you work through the material on your own schedule. Cohorts are live sessions where you go through the same course alongside a small group of students, with weekly calls, live feedback, and peer accountability.",
  },
  {
    question: "Can I get a certificate when I finish?",
    answer: "Certificates of completion are available on the Pro plan and above. Free plan students can access selected lessons but are not eligible for certification.",
  },
];

export default function HomePage() {
  const featuredCourses = courses.slice(0, 3);

  return (
    <main>
      {/* ── Hero ── */}
      <section className="hero-edu">
        <div className="container">
          <h1 className="fade-up-1">
            {/* TODO: copy */}
            Learn design from people who actually do it.
          </h1>
          <p className="fade-up-2">
            {/* TODO: copy */}
            Expert-led courses in visual design, brand strategy, content creation, and typography. Build real skills, do real work.
          </p>
          <div className="hero-actions fade-up-3">
            <Link href="/courses" className="btn-primary">
              Browse Courses
            </Link>
            <Link href="/pricing" className="btn-secondary">
              See Pricing
            </Link>
          </div>
          <div className="hero-social-proof fade-up-4">
            <span>4,200+ students</span>
            <span>4 courses</span>
            <span>4.9 avg rating</span>
            <span>14-day refund</span>
          </div>
        </div>
      </section>

      {/* ── Featured Courses ── */}
      <section className="section">
        <div className="container">
          <div className="section-header-centered">
            <span className="section-label">Courses</span>
            <h2 className="section-title">
              {/* TODO: copy */}
              Start with what matters most
            </h2>
            <p className="section-sub">
              {/* TODO: copy */}
              Four focused courses built around the skills that working designers, strategists, and creators use every day.
            </p>
          </div>
          <div className="course-grid">
            {featuredCourses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link href="/courses" className="btn-secondary">
              View all courses
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why learn here ── */}
      <section className="section" style={{ paddingTop: 0, borderTop: "1px solid #e4e4e4" }}>
        <div className="container">
          <div className="section-header-centered" style={{ paddingTop: "96px" }}>
            <span className="section-label">Why Craft School</span>
            <h2 className="section-title">
              {/* TODO: copy */}
              Learning that actually sticks
            </h2>
          </div>
          <div className="value-grid">
            <div className="value-card">
              <div className="value-card-number">01</div>
              <h3>Expert instruction</h3>
              <p>
                {/* TODO: copy */}
                Our instructors are active practitioners — designers, brand directors, and content strategists who work with real clients right now. They teach what works today.
              </p>
            </div>
            <div className="value-card">
              <div className="value-card-number">02</div>
              <h3>Lifetime access</h3>
              <p>
                {/* TODO: copy */}
                Buy once, learn forever. Every course purchase includes lifetime access and free updates. Come back when you need a refresher or when the curriculum evolves.
              </p>
            </div>
            <div className="value-card">
              <div className="value-card-number">03</div>
              <h3>Community support</h3>
              <p>
                {/* TODO: copy */}
                Join a community of 4,200+ students sharing work, giving feedback, and building careers together. You will never be stuck learning alone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="section" style={{ borderTop: "1px solid #e4e4e4" }}>
        <div className="container">
          <div className="section-header-centered">
            <span className="section-label">Student Stories</span>
            <h2 className="section-title">
              {/* TODO: copy */}
              Results that speak for themselves
            </h2>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Instructor strip ── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="instructor-strip">
            <div className="instructor-photo">
              {/* TODO: instructor photo */}
              Photo
            </div>
            <div>
              <span className="section-label">Your Instructor</span>
              <h2 className="instructor-name">Maya Chen</h2> {/* TODO: copy */}
              <p className="instructor-credentials">
                {/* TODO: copy */}
                Design Director · 12 years industry experience · Former Google, Figma
              </p>
              <p className="instructor-bio">
                {/* TODO: copy */}
                Maya has spent over a decade leading design teams at some of the world&apos;s most-watched companies. She believes great design education is rare because most teachers stopped doing the work. At Craft School, she teaches the same frameworks she uses with clients every week — no fluff, no theory for theory&apos;s sake.
              </p>
              <div style={{ marginTop: "24px" }}>
                <Link href="/about" className="btn-secondary">
                  Learn more about Maya
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <Newsletter />

      {/* ── FAQ ── */}
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: "720px", margin: "0 auto" }}>
            <div style={{ marginBottom: "48px" }}>
              <span className="section-label">FAQ</span>
              <h2 className="section-title">
                {/* TODO: copy */}
                Common questions
              </h2>
            </div>
            <FAQ items={faqItems} />
          </div>
        </div>
      </section>
    </main>
  );
}
