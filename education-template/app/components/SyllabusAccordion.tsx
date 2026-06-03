"use client";

import { useState } from "react";

interface Module {
  title: string;
  lessons: string[];
}

interface Props {
  modules: Module[];
}

export default function SyllabusAccordion({ modules }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="syllabus">
      {modules.map((mod, i) => (
        <div key={i} className="syllabus-module">
          <button
            className="syllabus-module-trigger"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <div>
              <span className="syllabus-module-title">{mod.title}</span>
              <span className="syllabus-module-count" style={{ marginLeft: "12px" }}>
                {mod.lessons.length} lessons
              </span>
            </div>
            <svg
              className={`syllabus-chevron${openIndex === i ? " open" : ""}`}
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path d="M5 7.5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {openIndex === i && (
            <div className="syllabus-lessons">
              {mod.lessons.map((lesson, j) => (
                <div key={j} className="syllabus-lesson">
                  {lesson}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
