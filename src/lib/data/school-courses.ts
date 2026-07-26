import type { SchoolCourse } from "@/lib/types";

/** Mock join table standing in for the `school_courses` table. */
export const schoolCourses: SchoolCourse[] = [
  // UP Diliman (s1)
  { id: "sc1", schoolId: "s1", courseId: "c3", boardPassRate: 92.5, chedCoeCodStatus: "COE", yearsOffered: 45 },
  { id: "sc2", schoolId: "s1", courseId: "c2", boardPassRate: 88.0, chedCoeCodStatus: "COE", yearsOffered: 50 },
  { id: "sc3", schoolId: "s1", courseId: "c5", boardPassRate: null, chedCoeCodStatus: "None", yearsOffered: 20 },

  // PUP Manila (s2)
  { id: "sc4", schoolId: "s2", courseId: "c2", boardPassRate: 75.3, chedCoeCodStatus: "COD", yearsOffered: 40 },
  { id: "sc5", schoolId: "s2", courseId: "c5", boardPassRate: null, chedCoeCodStatus: "None", yearsOffered: 25 },
  { id: "sc6", schoolId: "s2", courseId: "c7", boardPassRate: null, chedCoeCodStatus: "COD", yearsOffered: 35 },
  { id: "sc7", schoolId: "s2", courseId: "c4", boardPassRate: 70.1, chedCoeCodStatus: "None", yearsOffered: 30 },

  // FEU Manila (s3)
  { id: "sc8", schoolId: "s3", courseId: "c2", boardPassRate: 80.4, chedCoeCodStatus: "COD", yearsOffered: 55 },
  { id: "sc9", schoolId: "s3", courseId: "c5", boardPassRate: null, chedCoeCodStatus: "None", yearsOffered: 20 },
  { id: "sc10", schoolId: "s3", courseId: "c1", boardPassRate: 85.0, chedCoeCodStatus: "COE", yearsOffered: 30 },

  // BatStateU Alangilan (s4)
  { id: "sc11", schoolId: "s4", courseId: "c3", boardPassRate: 78.6, chedCoeCodStatus: "COD", yearsOffered: 25 },
  { id: "sc12", schoolId: "s4", courseId: "c5", boardPassRate: null, chedCoeCodStatus: "None", yearsOffered: 15 },
  { id: "sc13", schoolId: "s4", courseId: "c6", boardPassRate: 65.2, chedCoeCodStatus: "None", yearsOffered: 10 },

  // BulSU Malolos (s5)
  { id: "sc14", schoolId: "s5", courseId: "c4", boardPassRate: 68.9, chedCoeCodStatus: "None", yearsOffered: 40 },
  { id: "sc15", schoolId: "s5", courseId: "c1", boardPassRate: 72.0, chedCoeCodStatus: "None", yearsOffered: 15 },
  { id: "sc16", schoolId: "s5", courseId: "c7", boardPassRate: null, chedCoeCodStatus: "None", yearsOffered: 20 },

  // CSU Carig (s6)
  { id: "sc17", schoolId: "s6", courseId: "c8", boardPassRate: 60.5, chedCoeCodStatus: "COE", yearsOffered: 35 },
  { id: "sc18", schoolId: "s6", courseId: "c4", boardPassRate: 66.3, chedCoeCodStatus: "None", yearsOffered: 30 },
  { id: "sc19", schoolId: "s6", courseId: "c6", boardPassRate: 58.0, chedCoeCodStatus: "None", yearsOffered: 12 },

  // MMSU Batac (s7)
  { id: "sc20", schoolId: "s7", courseId: "c8", boardPassRate: 74.8, chedCoeCodStatus: "COE", yearsOffered: 50 },
  { id: "sc21", schoolId: "s7", courseId: "c3", boardPassRate: 61.2, chedCoeCodStatus: "None", yearsOffered: 20 },
  { id: "sc22", schoolId: "s7", courseId: "c4", boardPassRate: 64.5, chedCoeCodStatus: "None", yearsOffered: 45 },

  // Bicol University Legazpi (s8)
  { id: "sc23", schoolId: "s8", courseId: "c1", boardPassRate: 79.4, chedCoeCodStatus: "COD", yearsOffered: 25 },
  { id: "sc24", schoolId: "s8", courseId: "c6", boardPassRate: 62.7, chedCoeCodStatus: "None", yearsOffered: 15 },
  { id: "sc25", schoolId: "s8", courseId: "c8", boardPassRate: 69.0, chedCoeCodStatus: "COD", yearsOffered: 30 },
];
