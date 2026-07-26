-- Sample seed data: the same ~8 Luzon schools, 8 courses, and board pass rates
-- as src/lib/data/*.ts. Not run automatically.
-- Apply with: npx wrangler d1 execute libreng-kolehiyo --local --file=d1/seed.sql

insert into schools
  (id, slug, name, type, region, province, city, commute_notes, website_url, last_verified)
values
  ('s1', 'up-diliman', 'University of the Philippines Diliman', 'public', 'NCR', 'Metro Manila', 'Quezon City', 'Near MRT Quezon Ave, with plenty of jeepneys and UV express vans headed to Katipunan and Commonwealth.', 'https://upd.edu.ph', '2026-06-01'),
  ('s2', 'pup-manila', 'Polytechnic University of the Philippines (Manila Main)', 'public', 'NCR', 'Metro Manila', 'Manila', 'Just minutes from LRT Pedro Gil and Vito Cruz stations; lots of jeepneys and buses pass along Quirino Ave.', 'https://www.pup.edu.ph', '2026-06-01'),
  ('s3', 'feu-manila', 'Far Eastern University (Manila)', 'private', 'NCR', 'Metro Manila', 'Manila', 'Right across LRT Doroteo Jose/Recto station, a hub for jeepney and bus routes.', 'https://www.feu.edu.ph', '2026-05-15'),
  ('s4', 'batstateu-alangilan', 'Batangas State University – Alangilan Campus', 'public', 'Region IV-A – CALABARZON', 'Batangas', 'Batangas City', 'About a 15-20 minute jeepney ride from Batangas City Grand Terminal.', 'https://www.batstate-u.edu.ph', '2026-04-20'),
  ('s5', 'bulsu-malolos', 'Bulacan State University (Main Campus)', 'public', 'Region III – Central Luzon', 'Bulacan', 'Malolos City', 'Near Malolos Public Market; an affordable tricycle ride to campus.', 'https://www.bulsu.edu.ph', '2026-05-02'),
  ('s6', 'csu-carig', 'Cagayan State University (Carig Campus)', 'public', 'Region II – Cagayan Valley', 'Cagayan', 'Tuguegarao City', 'A 10-minute tricycle ride from Tuguegarao City proper to Carig Sur.', 'https://csu.edu.ph', '2026-03-30'),
  ('s7', 'mmsu-batac', 'Mariano Marcos State University (Main Campus)', 'public', 'Region I – Ilocos Region', 'Ilocos Norte', 'Batac City', 'Right in Batac city proper; easy to reach by tricycle or jeepney.', 'https://www.mmsu.edu.ph', '2026-04-10'),
  ('s8', 'bicol-u-legazpi', 'Bicol University (Legazpi City Campus)', 'public', 'Region V – Bicol Region', 'Albay', 'Legazpi City', 'Near Legazpi City Grand Terminal; plenty of jeepneys headed to Rizal St.', 'https://www.bicol-u.edu.ph', '2026-05-28');

insert into courses (id, slug, name, category, has_licensure_exam)
values
  ('c1', 'bs-nursing', 'BS Nursing', 'Health Sciences', 1),
  ('c2', 'bs-accountancy', 'BS Accountancy', 'Business & Accountancy', 1),
  ('c3', 'bs-civil-engineering', 'BS Civil Engineering', 'Engineering', 1),
  ('c4', 'beed', 'Bachelor of Elementary Education', 'Education', 1),
  ('c5', 'bs-information-technology', 'BS Information Technology', 'IT & Computer Studies', 0),
  ('c6', 'bs-criminology', 'BS Criminology', 'Criminology & Criminal Justice', 1),
  ('c7', 'bs-business-administration', 'BS Business Administration', 'Business & Accountancy', 0),
  ('c8', 'bs-agriculture', 'BS Agriculture', 'Agriculture & Fisheries', 1);

insert into school_courses (id, school_id, course_id, board_pass_rate, ched_coe_cod_status, years_offered)
values
  ('sc1', 's1', 'c3', 92.5, 'COE', 45),
  ('sc2', 's1', 'c2', 88.0, 'COE', 50),
  ('sc3', 's1', 'c5', null, 'None', 20),

  ('sc4', 's2', 'c2', 75.3, 'COD', 40),
  ('sc5', 's2', 'c5', null, 'None', 25),
  ('sc6', 's2', 'c7', null, 'COD', 35),
  ('sc7', 's2', 'c4', 70.1, 'None', 30),

  ('sc8', 's3', 'c2', 80.4, 'COD', 55),
  ('sc9', 's3', 'c5', null, 'None', 20),
  ('sc10', 's3', 'c1', 85.0, 'COE', 30),

  ('sc11', 's4', 'c3', 78.6, 'COD', 25),
  ('sc12', 's4', 'c5', null, 'None', 15),
  ('sc13', 's4', 'c6', 65.2, 'None', 10),

  ('sc14', 's5', 'c4', 68.9, 'None', 40),
  ('sc15', 's5', 'c1', 72.0, 'None', 15),
  ('sc16', 's5', 'c7', null, 'None', 20),

  ('sc17', 's6', 'c8', 60.5, 'COE', 35),
  ('sc18', 's6', 'c4', 66.3, 'None', 30),
  ('sc19', 's6', 'c6', 58.0, 'None', 12),

  ('sc20', 's7', 'c8', 74.8, 'COE', 50),
  ('sc21', 's7', 'c3', 61.2, 'None', 20),
  ('sc22', 's7', 'c4', 64.5, 'None', 45),

  ('sc23', 's8', 'c1', 79.4, 'COD', 25),
  ('sc24', 's8', 'c6', 62.7, 'None', 15),
  ('sc25', 's8', 'c8', 69.0, 'COD', 30);
