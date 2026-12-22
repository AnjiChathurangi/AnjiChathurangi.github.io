
/**
 * @typedef {Object} CertificationItem
 * @property {string} id - Unique identifier.
 * @property {string} title - Certification or course title.
 * @property {string} issuer - Issuing organization.
 * @property {string} issueDate - Display issue date.
 * @property {string} category - Technical category.
 * @property {string} type - Credential type.
 * @property {number} displayOrder - Display priority.
 * @property {string} [expiryDate] - Expiration date.
 * @property {string} [credentialId] - Credential identifier.
 * @property {string} [credentialUrl] - Verification URL.
 * @property {string} [certificatePath] - Relative PDF path.
 * @property {string} [logoPath] - Relative institution logo path.
 * @property {boolean} [logoAvailable] - Logo availability.
 * @property {string} [imagePath] - Relative certificate image path.
 * @property {boolean} [imageAvailable] - Certificate image availability.
 * @property {string} [description] - Brief credential description.
 * @property {string[]} [skills] - Relevant technical skills.
 */

/** @type {CertificationItem[]} */
export const certifications = [
    {
        id: 'ai-ml-engineer-stage-1',
        title: 'AI/ML Engineer - Stage 1',
        issuer: 'SLIIT',
        issueDate: 'April 2026',
        category: 'Machine Learning',
        type: 'Course Completion',
        displayOrder: 1,
        credentialId: 'sqzt3ok0ft',
        certificatePath: 'certificates/ai-ml-engineer-stage-1.pdf',
        logoPath: 'images/certificates/logos/sliit.webp',
        logoAvailable: false,
        skills: [
            'Artificial Intelligence',
            'Machine Learning',
        ],
    },

    {
        id: 'agentic-ai-evaluation-observability',
        title: 'Agentic AI Evaluation and Observability',
        issuer: 'DataExpert.io',
        issueDate: 'September 2026',
        category: 'AI & Cloud Computing',
        type: 'Digital Credential',
        displayOrder: 2,
        credentialId: '789',
        credentialUrl:
            'https://besa.techexpert.io/badge/anjanachathurangi102764570/789',
        logoPath: 'images/certificates/logos/dataexpert.webp',
        logoAvailable: false,
        skills: [
            'Agentic AI',
            'AI Evaluation',
            'Observability',
        ],
    },

    {
        id: 'ai-governance-aws',
        title: 'AI Governance on AWS',
        issuer: 'DataExpert.io',
        issueDate: 'October 2026',
        category: 'AI & Cloud Computing',
        type: 'Digital Credential',
        displayOrder: 3,
        credentialId: '790',
        credentialUrl:
            'https://besa.techexpert.io/badge/anjanachathurangi102764570/790',
        logoPath: 'images/certificates/logos/dataexpert.webp',
        logoAvailable: false,
        skills: [
            'AI Governance',
            'AWS',
        ],
    },

    {
        id: 'agentic-ai-aws-serverless',
        title: 'Building Agentic AI with AWS Serverless',
        issuer: 'DataExpert.io',
        issueDate: 'September 2026',
        category: 'AI & Cloud Computing',
        type: 'Digital Credential',
        displayOrder: 4,
        credentialId: '782',
        credentialUrl:
            'https://besa.techexpert.io/badge/anjanachathurangi102764570/782',
        logoPath: 'images/certificates/logos/dataexpert.webp',
        logoAvailable: false,
        skills: [
            'AI Agents',
            'Amazon Web Services',
            'Serverless Computing',
        ],
    },

    {
        id: 'agentic-ai-amazon-eks',
        title: 'Building Agentic AI on Amazon EKS',
        issuer: 'DataExpert.io',
        issueDate: 'September 2026',
        category: 'AI & Cloud Computing',
        type: 'Digital Credential',
        displayOrder: 5,
        credentialId: '783',
        credentialUrl:
            'https://besa.techexpert.io/badge/anjanachathurangi102764570/783',
        logoPath: 'images/certificates/logos/dataexpert.webp',
        logoAvailable: false,
        skills: [
            'Amazon EKS',
            'AI Agents',
        ],
    },

    {
        id: 'research-methodology',
        title: 'Research Methodology',
        issuer: 'SLIIT',
        issueDate: 'April 2026',
        category: 'Academic Research',
        type: 'Course Completion',
        displayOrder: 6,
        credentialId: 'mphcwfqivi',
        certificatePath: 'certificates/research-methodology.pdf',
        logoPath: 'images/certificates/logos/sliit.webp',
        logoAvailable: false,
        skills: [
            'Research Methodology',
            'Academic Research',
        ],
    },

    {
        id: 'authentication-authorization-logging',
        title: 'Design Authentication, Authorization and Logging',
        issuer: 'DataExpert.io',
        issueDate: 'October 2026',
        category: 'AI & Cloud Computing',
        type: 'Digital Credential',
        displayOrder: 7,
        credentialId: '788',
        credentialUrl:
            'https://besa.techexpert.io/badge/anjanachathurangi102764570/788',
        logoPath: 'images/certificates/logos/dataexpert.webp',
        logoAvailable: false,
        skills: [
            'Authentication',
            'Authorization',
            'Logging',
        ],
    },

    {
        id: 'anatomy-ai-agent',
        title: 'Anatomy of an AI Agent',
        issuer: 'DataExpert.io',
        issueDate: 'September 2026',
        category: 'AI & Cloud Computing',
        type: 'Digital Credential',
        displayOrder: 8,
        credentialId: '780',
        credentialUrl:
            'https://besa.techexpert.io/badge/anjanachathurangi102764570/780',
        logoPath: 'images/certificates/logos/dataexpert.webp',
        logoAvailable: false,
        skills: [
            'AI Agents',
            'Agentic AI',
        ],
    },

    {
        id: 'python-for-beginners',
        title: 'Python for Beginners',
        issuer: 'University of Moratuwa',
        issueDate: 'September 2026',
        category: 'Programming',
        type: 'Module Completion',
        displayOrder: 9,
        credentialId: 'BLSsRJ43hA',
        credentialUrl: 'https://open.uom.lk/verify',
        certificatePath: 'certificates/python-for-beginners.pdf',
        logoPath: 'images/certificates/logos/uom.webp',
        logoAvailable: false,
        description:
            'Completed the Python for Beginners online learning module offered through the Centre for Open & Distance Learning.',
        skills: [
            'Python',
            'Programming Fundamentals',
        ],
    },
]
