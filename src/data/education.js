/**
 * @typedef {Object} ExaminationSubject
 * @property {string} subject - Subject name.
 * @property {string} grade - Grade achieved.
 */

/**
 * @typedef {Object} ExaminationResult
 * @property {string} id - Unique examination identifier.
 * @property {string} title - Examination name (e.g. "G.C.E. Advanced Level").
 * @property {string} session - Examination year or sitting details.
 * @property {string} [stream] - Subject stream if applicable.
 * @property {string} [summary] - Concise summary of results (e.g. "8 A passes and 1 B pass").
 * @property {ExaminationSubject[]} [subjects] - Individual subject grades if applicable.
 */

/**
 * @typedef {Object} EducationItem
 * @property {string} id - Unique identifier.
 * @property {string} institution - University or academic institution.
 * @property {string} degree - Degree, qualification, or education level title.
 * @property {string} [fieldOfStudy] - Major or specialization.
 * @property {string} [grade] - Honours classification or academic standing.
 * @property {string} [wgpa] - Optional Weighted Grade Point Average.
 * @property {string} [startYear] - Optional start year.
 * @property {string} [graduationYear] - Graduation or end year.
 * @property {string} [graduationDate] - Optional full graduation date.
 * @property {string} [location] - Optional institution location.
 * @property {string} [logoPath] - Optional relative path under `public/` (resolved via `resolvePublicAsset`).
 * @property {string} [logoAlt] - Accessible alt text for institution logo.
 * @property {ExaminationResult[]} [examinations] - Optional national or school examination results.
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
    logoPath: 'images/education/sliit.webp',
    logoAlt: 'Sri Lanka Institute of Information Technology (SLIIT) logo',
    coursework: [],
    highlights: [],
    researchProject: '',
    institutionUrl: '',
  },
  {
    id: 'dharmapala-vidyalaya',
    institution: 'Dharmapala Vidyalaya, Pannipitiya',
    degree: 'Primary and Secondary Education',
    fieldOfStudy: '',
    grade: '',
    wgpa: '',
    startYear: '2008',
    graduationYear: '2022',
    graduationDate: '',
    location: 'Pannipitiya, Sri Lanka',
    logoPath: 'images/education/dharmapala-vidyalaya.webp',
    logoAlt: 'Dharmapala Vidyalaya, Pannipitiya logo',
    examinations: [
      {
        id: 'gce-al',
        title: 'G.C.E. Advanced Level',
        session: '2021 examination, held in 2022',
        stream: 'Commerce',
        subjects: [
          { subject: 'Accounting', grade: 'A' },
          { subject: 'Economics', grade: 'B' },
          { subject: 'Statistics', grade: 'C' },
        ],
      },
      {
        id: 'gce-ol',
        title: 'G.C.E. Ordinary Level',
        session: '2018',
        summary: '8 A passes and 1 B pass',
      },
    ],
    coursework: [],
    highlights: [],
    researchProject: '',
    institutionUrl: '',
  },
]
