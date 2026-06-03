import Link from "next/link";
import type { Course } from "@/lib/courses";

interface Props {
  course: Course;
}

export default function CourseCard({ course }: Props) {
  return (
    <Link href={`/courses/${course.slug}`} className="course-card" style={{ textDecoration: "none" }}>
      <div className="course-card-header">
        <h3 className="course-card-title">{course.title}</h3>
        <span className="badge">{course.level}</span>
      </div>
      <p className="course-card-subtitle">{course.subtitle}</p>
      <span className="course-card-instructor">with {course.instructor}</span>
      <div className="course-card-meta">
        <span className="course-card-stat">⭐ {course.rating}</span>
        <span className="course-card-stat">{course.duration}</span>
        <span className="course-card-stat">{course.students.toLocaleString()} students</span>
        <span className="course-card-price">${course.price}</span>
      </div>
    </Link>
  );
}
