import type { Course } from "@/lib/types";

/** Mock catalog standing in for the `courses` table. */
export const courses: Course[] = [
  {
    id: "c1",
    slug: "bs-nursing",
    name: "BS Nursing",
    category: "Health Sciences",
    hasLicensureExam: true,
  },
  {
    id: "c2",
    slug: "bs-accountancy",
    name: "BS Accountancy",
    category: "Business & Accountancy",
    hasLicensureExam: true,
  },
  {
    id: "c3",
    slug: "bs-civil-engineering",
    name: "BS Civil Engineering",
    category: "Engineering",
    hasLicensureExam: true,
  },
  {
    id: "c4",
    slug: "beed",
    name: "Bachelor of Elementary Education",
    category: "Education",
    hasLicensureExam: true,
  },
  {
    id: "c5",
    slug: "bs-information-technology",
    name: "BS Information Technology",
    category: "IT & Computer Studies",
    hasLicensureExam: false,
  },
  {
    id: "c6",
    slug: "bs-criminology",
    name: "BS Criminology",
    category: "Criminology & Criminal Justice",
    hasLicensureExam: true,
  },
  {
    id: "c7",
    slug: "bs-business-administration",
    name: "BS Business Administration",
    category: "Business & Accountancy",
    hasLicensureExam: false,
  },
  {
    id: "c8",
    slug: "bs-agriculture",
    name: "BS Agriculture",
    category: "Agriculture & Fisheries",
    hasLicensureExam: true,
  },
];
