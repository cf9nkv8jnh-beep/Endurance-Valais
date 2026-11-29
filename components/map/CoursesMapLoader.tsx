"use client";

import dynamic from "next/dynamic";
import type { CourseSummary } from "@/data/courses";

// Leaflet a besoin du navigateur (window) : on le charge uniquement côté client.
const CoursesMap = dynamic(() => import("./CoursesMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-gray-100" />,
});

export default function CoursesMapLoader({
  courses,
  detailsLabel,
}: {
  courses: CourseSummary[];
  detailsLabel: string;
}) {
  return (
    <div className="relative z-0 h-[60vh] min-h-96 overflow-hidden rounded-carte ring-1 ring-black/10">
      <CoursesMap courses={courses} detailsLabel={detailsLabel} />
    </div>
  );
}
