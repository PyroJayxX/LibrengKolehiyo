import type { Course, CourseCategory, RankedSchool, School, SchoolType, SchoolWithCourses } from "@/lib/types";
import { schools } from "./schools";
import { courses } from "./courses";
import { schoolCourses } from "./school-courses";

export { createSubmission } from "./submissions";
export type { NewSubmissionInput } from "./submissions";

export { createFeedback } from "./feedback";
export type { NewFeedbackInput } from "./feedback";

export interface SchoolFilters {
  region?: string;
  courseSlug?: string;
  libreOnly?: boolean;
  query?: string;
  type?: SchoolType;
}

/**
 * Repository layer standing in for D1 queries. Every page calls these
 * functions rather than the raw mock arrays, so swapping in real D1 queries
 * later only touches this file.
 */
export function getSchools(filters: SchoolFilters = {}): School[] {
  let results = schools;

  if (filters.region) {
    results = results.filter((s) => s.region === filters.region);
  }

  if (filters.type) {
    results = results.filter((s) => s.type === filters.type);
  }

  if (filters.libreOnly) {
    results = results.filter((s) => s.type === "public");
  }

  if (filters.courseSlug) {
    const course = courses.find((c) => c.slug === filters.courseSlug);
    const schoolIds = new Set(
      course
        ? schoolCourses.filter((sc) => sc.courseId === course.id).map((sc) => sc.schoolId)
        : [],
    );
    results = results.filter((s) => schoolIds.has(s.id));
  }

  if (filters.query) {
    const q = filters.query.toLowerCase();
    results = results.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.province.toLowerCase().includes(q),
    );
  }

  return results;
}

export function getSchoolBySlug(slug: string): School | undefined {
  return schools.find((s) => s.slug === slug);
}

export function getSchoolWithCourses(slug: string): SchoolWithCourses | undefined {
  const school = getSchoolBySlug(slug);
  if (!school) return undefined;

  const entries = schoolCourses
    .filter((sc) => sc.schoolId === school.id)
    .map((sc) => ({ ...sc, course: courses.find((c) => c.id === sc.courseId)! }));

  return { ...school, courses: entries };
}

export function getCourses(): Course[] {
  return courses;
}

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function getRankedSchoolsForCourse(slug: string): RankedSchool[] {
  const course = getCourseBySlug(slug);
  if (!course) return [];

  return schoolCourses
    .filter((sc) => sc.courseId === course.id)
    .map((sc) => ({ ...schools.find((s) => s.id === sc.schoolId)!, schoolCourse: sc }))
    .sort((a, b) => {
      const rateA = a.schoolCourse.boardPassRate;
      const rateB = b.schoolCourse.boardPassRate;
      if (rateA === null && rateB === null) {
        return b.schoolCourse.yearsOffered - a.schoolCourse.yearsOffered;
      }
      if (rateA === null) return 1;
      if (rateB === null) return -1;
      return rateB - rateA;
    });
}

export function getAllSchoolSlugs(): string[] {
  return schools.map((s) => s.slug);
}

export interface SchoolHighlight {
  category: CourseCategory;
  courseName: string;
  boardPassRate: number | null;
}

/**
 * The course a school is "strongest" in — highest board pass rate if it has
 * one, otherwise the longest-running program. Used for card summaries.
 */
export function getSchoolHighlight(schoolId: string): SchoolHighlight | null {
  const entries = schoolCourses
    .filter((sc) => sc.schoolId === schoolId)
    .map((sc) => ({ ...sc, course: courses.find((c) => c.id === sc.courseId)! }));

  if (entries.length === 0) return null;

  const best = entries.reduce((top, entry) => {
    if (entry.boardPassRate === null && top.boardPassRate === null) {
      return entry.yearsOffered > top.yearsOffered ? entry : top;
    }
    if (entry.boardPassRate === null) return top;
    if (top.boardPassRate === null) return entry;
    return entry.boardPassRate > top.boardPassRate ? entry : top;
  });

  return {
    category: best.course.category,
    courseName: best.course.name,
    boardPassRate: best.boardPassRate,
  };
}

/** One representative course per category, for homepage "browse by course" teasers. */
export function getFeaturedCourses(): Course[] {
  const seen = new Set<CourseCategory>();
  const featured: Course[] = [];
  for (const course of courses) {
    if (!seen.has(course.category)) {
      seen.add(course.category);
      featured.push(course);
    }
  }
  return featured;
}
