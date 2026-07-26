import type { School } from "@/lib/types";

/**
 * Mock catalog standing in for the `schools` table until D1 is wired up.
 * "public" schools (SUC/LUC) are free under RA 10931 (free tuition law);
 * "private" schools charge tuition, which this site doesn't track — see
 * commuteNotes for any callouts.
 */
export const schools: School[] = [
  {
    id: "s1",
    slug: "up-diliman",
    name: "University of the Philippines Diliman",
    type: "public",
    region: "NCR",
    province: "Metro Manila",
    city: "Quezon City",
    commuteNotes:
      "Near MRT Quezon Ave, with plenty of jeepneys and UV express vans headed to Katipunan and Commonwealth.",
    websiteUrl: "https://upd.edu.ph",
    lastVerified: "2026-06-01",
  },
  {
    id: "s2",
    slug: "pup-manila",
    name: "Polytechnic University of the Philippines (Manila Main)",
    type: "public",
    region: "NCR",
    province: "Metro Manila",
    city: "Manila",
    commuteNotes:
      "Just minutes from LRT Pedro Gil and Vito Cruz stations; lots of jeepneys and buses pass along Quirino Ave.",
    websiteUrl: "https://www.pup.edu.ph",
    lastVerified: "2026-06-01",
  },
  {
    id: "s3",
    slug: "feu-manila",
    name: "Far Eastern University (Manila)",
    type: "private",
    region: "NCR",
    province: "Metro Manila",
    city: "Manila",
    commuteNotes:
      "Right across LRT Doroteo Jose/Recto station, a hub for jeepney and bus routes.",
    websiteUrl: "https://www.feu.edu.ph",
    lastVerified: "2026-05-15",
    scholarships: [
      {
        name: "FEU Merit Scholarship",
        description:
          "Full or partial tuition waiver for incoming freshmen with high entrance exam scores or valedictorian/salutatorian standing, renewable each term based on GPA.",
      },
    ],
  },
  {
    id: "s4",
    slug: "batstateu-alangilan",
    name: "Batangas State University – Alangilan Campus",
    type: "public",
    region: "Region IV-A – CALABARZON",
    province: "Batangas",
    city: "Batangas City",
    commuteNotes: "About a 15-20 minute jeepney ride from Batangas City Grand Terminal.",
    websiteUrl: "https://www.batstate-u.edu.ph",
    lastVerified: "2026-04-20",
  },
  {
    id: "s5",
    slug: "bulsu-malolos",
    name: "Bulacan State University (Main Campus)",
    type: "public",
    region: "Region III – Central Luzon",
    province: "Bulacan",
    city: "Malolos City",
    commuteNotes: "Near Malolos Public Market; an affordable tricycle ride to campus.",
    websiteUrl: "https://www.bulsu.edu.ph",
    lastVerified: "2026-05-02",
  },
  {
    id: "s6",
    slug: "csu-carig",
    name: "Cagayan State University (Carig Campus)",
    type: "public",
    region: "Region II – Cagayan Valley",
    province: "Cagayan",
    city: "Tuguegarao City",
    commuteNotes: "A 10-minute tricycle ride from Tuguegarao City proper to Carig Sur.",
    websiteUrl: "https://csu.edu.ph",
    lastVerified: "2026-03-30",
  },
  {
    id: "s7",
    slug: "mmsu-batac",
    name: "Mariano Marcos State University (Main Campus)",
    type: "public",
    region: "Region I – Ilocos Region",
    province: "Ilocos Norte",
    city: "Batac City",
    commuteNotes: "Right in Batac city proper; easy to reach by tricycle or jeepney.",
    websiteUrl: "https://www.mmsu.edu.ph",
    lastVerified: "2026-04-10",
  },
  {
    id: "s8",
    slug: "bicol-u-legazpi",
    name: "Bicol University (Legazpi City Campus)",
    type: "public",
    region: "Region V – Bicol Region",
    province: "Albay",
    city: "Legazpi City",
    commuteNotes: "Near Legazpi City Grand Terminal; plenty of jeepneys headed to Rizal St.",
    websiteUrl: "https://www.bicol-u.edu.ph",
    lastVerified: "2026-05-28",
  },
];
