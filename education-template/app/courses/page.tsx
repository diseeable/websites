import type { Metadata } from "next";
import { courses } from "@/lib/courses";
import CourseCard from "@/app/components/CourseCard";

export const metadata: Metadata = {
  title: "Courses — Craft School",
  description: "Browse all Craft School courses. Expert-led training in design, brand strategy, content creation, and typography.",
};

export default function CoursesPage() {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <span className="section-label">All Courses</span>
          <h1>
            {/* TODO: copy */}
            {courses.length} courses. Zero filler.
          </h1>
          <p>
            {/* TODO: copy */}
            Every course is built around a skill you can use immediately. No bloated curriculums, no outdated theory — just focused, practical instruction from working practitioners.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {/* Filter row — visual placeholders, no JS */}
          <div className="filter-row">
            <span className="filter-label">Filter by</span>
            <button className="filter-btn active">All levels</button>
            <button className="filter-btn">Beginner</button>
            <button className="filter-btn">Intermediate</button>
            <button className="filter-btn">Advanced</button>
            <button className="filter-btn" style={{ marginLeft: "16px" }}>Design</button>
            <button className="filter-btn">Brand</button>
            <button className="filter-btn">Content</button>
            <button className="filter-btn">Typography</button>
          </div>

          <div className="course-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
            {courses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
