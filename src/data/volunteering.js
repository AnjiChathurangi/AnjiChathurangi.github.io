
/**
 * @typedef {Object} VolunteerActivity
 * @property {string} title - Activity title.
 * @property {string} description - Activity description.
 * @property {string} icon - Supported activity icon.
 */

/**
 * @typedef {Object} VolunteerPhoto
 * @property {string} imagePath - Relative public asset path.
 * @property {string} alt - Accessible image description.
 * @property {string} [caption] - Optional photograph caption.
 */

/**
 * @typedef {Object} VolunteeringItem
 * @property {string} id - Unique identifier.
 * @property {string} role - Volunteer role.
 * @property {string} organization - Organization name.
 * @property {string} [program] - Volunteer program.
 * @property {string} [hostOrganization] - Host organization.
 * @property {string} [institution] - Placement institution.
 * @property {string} [location] - Geographic location.
 * @property {string} startDate - Start date.
 * @property {string} endDate - End date.
 * @property {string} [duration] - Experience duration.
 * @property {string} description - Experience summary.
 * @property {VolunteerActivity[]} [activities] - Contribution areas.
 * @property {string[]} [skills] - Skills demonstrated.
 * @property {string[]} [learningAreas] - Educational focus areas.
 * @property {string} [reflection] - Professional development summary.
 * @property {string} [imagePath] - Relative public asset path.
 * @property {string} [imageAlt] - Accessible image description.
 * @property {boolean} [imageAvailable] - Whether the image exists.
 * @property {VolunteerPhoto[]} [photos] - Optional photograph gallery.
 */

/** @type {VolunteeringItem[]} */
export const volunteering = [
    {
        id: 'global-classroom-hyderabad',

        role: 'Global Volunteer',
        organization: 'AIESEC',
        program: 'Global Classroom',
        hostOrganization: 'AIESEC in Hyderabad',

        institution: "Princess Esin Women's Educational Centre",

        location: 'Hyderabad, India',

        startDate: '12 July 2026',
        endDate: '23 August 2026',
        duration: '6 Weeks',

        description:
            'Participated in an international volunteering experience through the AIESEC Global Classroom program, focusing on computer education, digital literacy, and technical knowledge sharing with school students in Hyderabad, India.',

        activities: [
            {
                title: 'Digital Literacy',
                description:
                    'Supported computer education and the development of foundational digital skills.',
                icon: 'monitor',
            },
            {
                title: 'Programming Education',
                description:
                    'Prepared learning activities introducing computational thinking and foundational programming concepts.',
                icon: 'code',
            },
            {
                title: 'Teaching & Mentoring',
                description:
                    'Adapted technical explanations and educational activities to suit different levels of student understanding.',
                icon: 'graduation',
            },
            {
                title: 'Cross-Cultural Collaboration',
                description:
                    'Worked within an international volunteering environment, engaging with students, educators, and program coordinators.',
                icon: 'users',
            },
        ],

        learningAreas: [
            'Computer Fundamentals',
            'Digital Literacy',
            'Algorithms & Flowcharts',
            'Programming Fundamentals',
            'Web Development',
            'Productivity Tools',
        ],

        skills: [
            'Communication',
            'Teaching & Mentoring',
            'Adaptability',
            'Cross-Cultural Collaboration',
            'Presentation Skills',
            'Technical Knowledge Sharing',
        ],

        reflection:
            'This experience strengthened my ability to communicate technical concepts clearly, adapt to different learning environments, and collaborate with people from diverse cultural backgrounds. It reinforced the importance of making technology accessible and meaningful through education.',

        imagePath:
            'images/volunteering/global-classroom-hyderabad/cover.webp',

        imageAlt:
            'AIESEC Global Classroom volunteering experience in Hyderabad, India',

        imageAvailable: false,

        photos: [],
    },
]
