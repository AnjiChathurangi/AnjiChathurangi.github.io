/**
 * @typedef {Object} EducationItem
 * @property {string} id - Unique identifier.
 * @property {string} institution - University or academic institution.
 * @property {string} degree - Degree or qualification title.
 * @property {string} [fieldOfStudy] - Major or specialization.
 * @property {string} [grade] - Honours classification or academic standing.
 * @property {string} [wgpa] - Optional Weighted Grade Point Average.
 * @property {string} [startYear] - Optional start year.
 * @property {string} [graduationYear] - Graduation or expected completion year.
 * @property {string} [graduationDate] - Optional full graduation date.
 * @property {string} [location] - Optional institution location.
 * @property {string} [logoPath] - Optional relative path under `public/` (resolved via `resolvePublicAsset`).
 * @property {string} [logoAlt] - Accessible alt text for institution logo.
 * @property {string[]} [coursework] - Optional relevant coursework list.
 * @property {string[]} [highlights] - Optional academic highlights.
 * @property {string} [researchProject] - Optional final-year research project title or summary.
 * @property {string} [institutionUrl] - Optional official `https://` institution URL.
 */

/** @type {EducationItem[]} */
export const education = [
  {
    id: 'sliit-bsc-data-science',
    institution: 'Sri Lanka Institute of Information Technology (SLIIT)',
    degree: 'BSc (Hons) in Information Technology',
    fieldOfStudy: 'Data Science',
    grade: 'Second Class Honours (Upper Division)',
    wgpa: '3.43',
    startYear: '',
    graduationYear: '2026',
    graduationDate: '',
    location: '',
    logoPath: '',
    logoAlt: '',
    coursework: [],
    highlights: [],
    researchProject: '',
    institutionUrl: '',
  },
]
