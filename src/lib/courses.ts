/**
 * AP course catalog, grouped by subject. Used by project creation, onboarding
 * and the assistant's context selector. In Stage 2 this list is also seeded
 * into the database so course IDs are shared across features.
 */
export type APCourse = { id: string; name: string; subject: string };

const catalog: Record<string, string[]> = {
  "AP Capstone": ["AP Seminar", "AP Research"],
  Arts: [
    "AP 2-D Art and Design",
    "AP 3-D Art and Design",
    "AP Drawing",
    "AP Art History",
    "AP Music Theory",
  ],
  English: ["AP English Language and Composition", "AP English Literature and Composition"],
  "History and Social Sciences": [
    "AP African American Studies",
    "AP Comparative Government and Politics",
    "AP European History",
    "AP Human Geography",
    "AP Macroeconomics",
    "AP Microeconomics",
    "AP Psychology",
    "AP United States Government and Politics",
    "AP United States History",
    "AP World History: Modern",
  ],
  "Math and Computer Science": [
    "AP Precalculus",
    "AP Calculus AB",
    "AP Calculus BC",
    "AP Statistics",
    "AP Computer Science A",
    "AP Computer Science Principles",
  ],
  Sciences: [
    "AP Biology",
    "AP Chemistry",
    "AP Environmental Science",
    "AP Physics 1: Algebra-Based",
    "AP Physics 2: Algebra-Based",
    "AP Physics C: Mechanics",
    "AP Physics C: Electricity and Magnetism",
  ],
  "World Languages and Cultures": [
    "AP Chinese Language and Culture",
    "AP French Language and Culture",
    "AP German Language and Culture",
    "AP Italian Language and Culture",
    "AP Japanese Language and Culture",
    "AP Latin",
    "AP Spanish Language and Culture",
    "AP Spanish Literature and Culture",
  ],
};

const slug = (s: string) =>
  s.toLowerCase().replace(/^ap /, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const AP_COURSES: APCourse[] = Object.entries(catalog).flatMap(([subject, names]) =>
  names.map((name) => ({ id: slug(name), name, subject })),
);

export const AP_SUBJECTS = Object.keys(catalog);

export const OTHER_COURSE: APCourse = {
  id: "other",
  name: "Not sure / another course",
  subject: "Other",
};
