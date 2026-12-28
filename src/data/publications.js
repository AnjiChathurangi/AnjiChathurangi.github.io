
/**
 * @typedef {Object} PublicationItem
 * @property {string} id - Unique publication identifier.
 * @property {string} title - Full publication title.
 * @property {string} abstract - Research summary.
 * @property {string} [publisher] - Publication publisher.
 * @property {string} [venue] - Conference or journal.
 * @property {string} [year] - Publication year.
 * @property {string} [type] - Publication type.
 * @property {string} [doi] - Digital Object Identifier.
 * @property {string} url - Publication URL.
 * @property {string} [contribution] - Individual research contribution.
 * @property {string[]} [supervisors] - Research supervisors.
 * @property {string[]} [keywords] - Research keywords.
 * @property {string} [projectSlug] - Related portfolio project.
 * @property {string} [imagePath] - Relative public asset path.
 * @property {string} [imageAlt] - Accessible image description.
 * @property {boolean} [imageAvailable] - Whether the image exists.
 */

/** @type {PublicationItem[]} */
export const publications = [
    {
        id: 'adaptive-intelligent-tutoring-ichora-2026',

        title:
            'An Agentic AI-Driven Adaptive Intelligent Tutoring System Using Reinforcement Learning, Emotion-Aware Vision, and RAG-Based Content Generation',

        abstract:
            'This research explores an adaptive intelligent tutoring system that integrates reinforcement learning, emotion-aware computer vision, agentic AI planning, and retrieval-augmented generation to support personalized learning. The system combines learner engagement information with adaptive decision-making and contextual educational content generation.',

        publisher: 'IEEE',
        venue: '2026 8th International Congress on Human-Computer Interaction, Optimization and Robotic Applications (ICHORA 2026)',
        year: '2026',
        type: 'Conference Paper',

        doi: '10.1109/ICHORA69329.2026.11537145',

        url: 'https://doi.org/10.1109/ICHORA69329.2026.11537145',

        contribution:
            'Developed the reinforcement learning component of the intelligent tutoring system using a Deep Q-Network (DQN) approach to support adaptive instructional decision-making based on learner states and feedback.',

        supervisors: [
            'Mr. Jeewaka Perera',
            'Mrs. Kalpani Manatunga',
        ],

        keywords: [
            'Reinforcement Learning',
            'Deep Q-Network',
            'Agentic AI',
            'Intelligent Tutoring Systems',
            'Computer Vision',
            'Retrieval-Augmented Generation',
            'Adaptive Learning',
        ],

        projectSlug: 'adaptive-intelligent-tutoring',

        imagePath: 'images/research/ichora-2026.webp',
        imageAlt: 'IEEE ICHORA 2026 research publication',
        imageAvailable: false,
    },
]
