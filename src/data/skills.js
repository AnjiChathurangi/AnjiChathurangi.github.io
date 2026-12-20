/**
 * @typedef {Object} SkillCategory
 * @property {string} id - Unique category identifier.
 * @property {string} category - Category display heading.
 * @property {string} [icon] - Optional icon key mapped in `SkillsSection.jsx` ("code" | "analytics" | "ml" | "mlops" | "database" | "tools").
 * @property {string} [description] - Optional concise description of the skill group.
 * @property {string[]} items - List of technologies, tools, or methodologies in this category.
 */

/** @type {SkillCategory[]} */
export const skills = [
  {
    id: 'programming-languages',
    category: 'Programming & Query Languages',
    icon: 'code',
    description: 'Core languages for data processing, querying, and software implementation.',
    items: ['Python', 'SQL', 'Java'],
  },
  {
    id: 'data-analysis-bi',
    category: 'Data Analysis & Business Intelligence',
    icon: 'analytics',
    description: 'Exploratory analysis, operational reporting, and interactive dashboards.',
    items: ['Pandas', 'NumPy', 'Power BI', 'Excel'],
  },
  {
    id: 'machine-learning-ai',
    category: 'Machine Learning, AI & Explainability',
    icon: 'ml',
    description: 'Predictive modeling, sequential decision methods, and model interpretability.',
    items: ['Scikit-learn', 'XGBoost', 'LightGBM', 'Reinforcement Learning', 'SHAP'],
  },
  {
    id: 'mlops-tracking',
    category: 'MLOps & Experiment Tracking',
    icon: 'mlops',
    description: 'Reproducible model experimentation and hyperparameter optimization.',
    items: ['MLflow', 'Optuna'],
  },
  {
    id: 'databases-engineering',
    category: 'Databases & Data Engineering',
    icon: 'database',
    description: 'Relational data modeling, querying, and structured storage systems.',
    items: ['PostgreSQL', 'MySQL'],
  },
  {
    id: 'app-dev-tools',
    category: 'Application Development & Tools',
    icon: 'tools',
    description: 'Interactive ML interfaces, web foundations, version control, and notebooks.',
    items: ['Streamlit', 'HTML', 'CSS', 'JavaScript', 'Git', 'GitHub', 'Jupyter Notebook'],
  },
]
