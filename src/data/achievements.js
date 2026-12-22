
/**
 * @typedef {Object} AchievementItem
 * @property {string} id - Unique identifier.
 * @property {string} title - Achievement or recognition title.
 * @property {string} issuer - Awarding institution.
 * @property {string} date - Date or academic period.
 * @property {string} description - Achievement summary.
 * @property {string} category - Achievement category.
 * @property {string} icon - Supported icon identifier.
 * @property {number} displayOrder - Display priority.
 * @property {string} [evidence] - Supporting evidence description.
 * @property {string} [url] - External reference URL.
 * @property {string} [projectSlug] - Related project identifier.
 * @property {string} [sectionId] - Related homepage section.
 */

/** @type {AchievementItem[]} */
export const achievements = [
    {
        id: 'deans-list-y1s1',
        title: "Dean's List Recognition",
        issuer: 'SLIIT',
        date: 'Year 1, Semester 1',
        category: 'Academic Excellence',
        icon: 'award',
        displayOrder: 1,
        description:
            'Recognized for outstanding academic performance during the first semester of undergraduate studies.',
        evidence:
            'Recorded in the official academic transcript.',
    },

    {
        id: 'second-class-upper-division',
        title: 'Second Class Honours (Upper Division)',
        issuer: 'SLIIT',
        date: '2026',
        category: 'Academic Distinction',
        icon: 'graduation',
        displayOrder: 2,
        description:
            'Graduated with a BSc (Hons) in Information Technology, specializing in Data Science, achieving a WGPA of 3.43.',
        sectionId: 'education',
    },

    {
        id: 'ieee-research-publication',
        title: 'IEEE Research Publication',
        issuer: 'IEEE - ICHORA 2026',
        date: '2026',
        category: 'Research Achievement',
        icon: 'book',
        displayOrder: 3,
        description:
            'Co-authored research on an agentic AI-driven adaptive intelligent tutoring system integrating reinforcement learning, emotion-aware vision, and retrieval-augmented generation.',
        url: 'https://doi.org/10.1109/ICHORA69329.2026.11537145',
        projectSlug: 'adaptive-intelligent-tutoring',
    },
]
