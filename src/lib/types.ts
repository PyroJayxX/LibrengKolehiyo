export type Region =
  | "NCR"
  | "CAR"
  | "Region I – Ilocos Region"
  | "Region II – Cagayan Valley"
  | "Region III – Central Luzon"
  | "Region IV-A – CALABARZON"
  | "Region V – Bicol Region";

export type SchoolType = "public" | "private";

export interface SchoolScholarship {
  name: string;
  description: string;
}

export interface School {
  id: string;
  slug: string;
  name: string;
  type: SchoolType;
  region: Region;
  province: string;
  city: string;
  commuteNotes: string;
  websiteUrl: string;
  lastVerified: string;
  /** Merit/academic scholarships the school itself grants — not government programs like CHED/DOST-SEI/LGU. */
  scholarships?: SchoolScholarship[];
}

export interface Course {
  id: string;
  slug: string;
  name: string;
  category: CourseCategory;
  hasLicensureExam: boolean;
}

export type CourseCategory =
  | "Education"
  | "Engineering"
  | "IT & Computer Studies"
  | "Business & Accountancy"
  | "Health Sciences"
  | "Criminology & Criminal Justice"
  | "Agriculture & Fisheries";

export type CoeCodStatus = "COE" | "COD" | "None";

export interface SchoolCourse {
  id: string;
  schoolId: string;
  courseId: string;
  boardPassRate: number | null;
  chedCoeCodStatus: CoeCodStatus;
  yearsOffered: number;
}

export type SubmissionStatus = "pending" | "reviewed" | "published" | "rejected";

export interface Submission {
  id: string;
  schoolName: string;
  contactName: string;
  email: string;
  message: string;
  status: SubmissionStatus;
  submittedAt: string;
}

export type FeedbackType = "review" | "feature_request" | "general";

export interface Feedback {
  id: string;
  type: FeedbackType;
  name: string;
  email: string;
  message: string;
  rating: number | null;
  submittedAt: string;
}

/** Convenience shapes composed by the data layer, not stored directly. */
export interface SchoolWithCourses extends School {
  courses: (SchoolCourse & { course: Course })[];
}

export interface RankedSchool extends School {
  schoolCourse: SchoolCourse;
}
