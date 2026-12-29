
/**
 * @typedef {Object} ProjectMetric
 * @property {string} label - Display label.
 * @property {string} value - Formatted metric value.
 * @property {string} [description] - Additional context.
 */

/**
 * @typedef {Object} ProjectMetricGroup
 * @property {string} title - Metric group heading.
 * @property {string} [description] - Context for the metrics.
 * @property {ProjectMetric[]} metrics - Metrics in this group.
 */

/**
 * @typedef {Object} ProjectScreenshot
 * @property {string} imagePath - Relative path under public/.
 * @property {string} alt - Accessible image description.
 * @property {string} [title] - Screenshot title.
 * @property {string} [caption] - Screenshot explanation.
 */

/**
 * @typedef {Object} ProjectResource
 * @property {string} label - Resource link label.
 * @property {string} url - Resource URL.
 * @property {string} type - Resource type.
 * @property {boolean} [enabled] - Whether the link is visible.
 */

/**
 * @typedef {Object} ProjectDataset
 * @property {string} name - Dataset name.
 * @property {string} [description] - Dataset overview.
 * @property {string[]} [details] - Dataset characteristics.
 */

/**
 * @typedef {Object} ProjectItem
 * @property {string} slug - Unique URL-safe identifier.
 * @property {string} title - Full project title.
 * @property {string} [shortTitle] - Short display title.
 * @property {string} summary - Concise project card description.
 * @property {string} description - Detailed project overview.
 * @property {string} category - Primary project category.
 * @property {string[]} categories - All applicable categories.
 * @property {string} [status] - Verified project status.
 * @property {string} [date] - Display timeframe.
 * @property {string} [projectType] - Project classification.
 * @property {boolean} featured - Homepage featured status.
 * @property {number} displayOrder - Project sorting order.
 * @property {string} icon - Project icon identifier.
 * @property {string[]} tags - Technologies and methods.
 * @property {string[]} highlights - Key project highlights.
 * @property {string} [imagePath] - Relative cover image path.
 * @property {string} [imageAlt] - Cover image alternative text.
 * @property {boolean} [imageAvailable] - Cover image availability.
 * @property {string} [repoUrl] - Primary repository URL.
 * @property {boolean} [repoEnabled] - Primary repository visibility.
 * @property {string} [liveUrl] - Live application URL.
 * @property {string} [publicationUrl] - Publication URL.
 * @property {ProjectResource[]} [resources] - Additional resources.
 * @property {string} [problemStatement] - Problem being addressed.
 * @property {string[]} [objectives] - Project objectives.
 * @property {ProjectDataset} [dataset] - Dataset information.
 * @property {string[]} [methodology] - Implementation methodology.
 * @property {string[]} [architecture] - Architecture stages.
 * @property {string[]} [keyFeatures] - Implemented functionality.
 * @property {string[]} [evaluation] - Evaluation findings.
 * @property {ProjectMetricGroup[]} [metricGroups] - Grouped results.
 * @property {string[]} [businessImpact] - Business relevance.
 * @property {string[]} [assumptions] - Simulation assumptions.
 * @property {string} [personalContribution] - Individual contribution.
 * @property {string[]} [teamInformation] - Team or supervisor details.
 * @property {string[]} [limitations] - Known limitations.
 * @property {string[]} [futureImprovements] - Planned improvements.
 * @property {string} [publicationTitle] - Full publication title.
 * @property {string} [publicationVenue] - Publication venue.
 * @property {string} [doi] - Publication DOI.
 * @property {string} [architectureImagePath] - Architecture image.
 * @property {ProjectScreenshot[]} [screenshots] - Project gallery.
 */

export const projectCategories = [
    'Data Science & Machine Learning',
    'Data Analytics & Business Intelligence',
    'Data Engineering',
    'Artificial Intelligence & Research',
    'IoT & Edge AI',
    'UX & Data Visualization',
    'Software & Web Development',
    'MLOps',
]

/** @type {ProjectItem[]} */
export const projects = [

    // =========================================================
    // ENTERPRISE SUPPLY CHAIN INTELLIGENCE & BI PLATFORM
    // =========================================================
    {
        slug: 'enterprise-supply-chain-intelligence',

        title: 'Enterprise Supply Chain Intelligence & BI Platform',

        shortTitle: 'Enterprise Supply Chain Intelligence',

        summary:
            'An enterprise-scale supply chain analytics platform integrating ERP data, SQL Server data warehousing, business intelligence, demand forecasting and inventory decision support.',

        description:
            'An end-to-end enterprise analytics solution developed for IM Apparel Manufacturing, a simulated apparel manufacturing organization. The platform integrates procurement, inventory, production, sales, logistics and financial data into a centralized analytical environment. It combines data engineering, relational database development, dimensional modeling, business intelligence, demand forecasting and replenishment analysis to support operational and strategic decision-making.',

        category: 'Data Analytics & Business Intelligence',

        categories: [
            'Data Analytics & Business Intelligence',
            'Data Engineering',
            'Data Science & Machine Learning',
        ],

        projectType: 'Independent Personal Project',
        date: 'December 2026',
        featured: true,
        displayOrder: 1,
        icon: 'Database',

        tags: [
            'Python',
            'Pandas',
            'SQL Server',
            'T-SQL',
            'ETL',
            'Data Warehousing',
            'Dimensional Modeling',
            'SSAS Tabular',
            'Power BI',
            'Tableau',
            'DAX',
            'Row-Level Security',
            'Microsoft Excel',
            'Demand Forecasting',
            'Data Validation',
            'Git',
        ],

        highlights: [
            '618,090 synthetic ERP records',
            '33 operational database tables',
            '17 dimensions and 18 fact tables',
            '117 passed data integrity checks',
            '94% logical-read reduction',
            '9.92% enterprise demand forecasting WAPE',
        ],

        problemStatement:
            'Manufacturing organizations generate large volumes of operational data across procurement, inventory, production, sales and finance. Fragmented data sources and inconsistent reporting can limit visibility into operational performance, inventory requirements and supply chain risks.',

        objectives: [
            'Develop a realistic enterprise manufacturing data environment.',
            'Implement reusable data profiling, cleaning and validation pipelines.',
            'Develop a normalized operational SQL Server database.',
            'Design and implement a dimensional data warehouse.',
            'Create analytical models and business intelligence dashboards.',
            'Evaluate supplier, inventory and manufacturing performance.',
            'Develop demand forecasting and inventory replenishment decision support.',
            'Implement data quality controls and reconciliation procedures.',
            'Optimize database query performance.',
        ],

        dataset: {
            name: 'IM Apparel Manufacturing Synthetic ERP Dataset',

            description:
                'A synthetic enterprise dataset designed to simulate interconnected business operations within an apparel manufacturing organization.',

            details: [
                '618,090 reference ERP records',
                '33 operational tables',
                'Simulation period: January 2023 to December 2025',
                'Three simulated manufacturing facilities',
                '60 finished products',
                '80 raw materials',
                '237 supplier-material relationships',
                '330 bill-of-material components',
                'Procurement, inventory, production, sales, logistics and finance data',
            ],
        },

        methodology: [
            'Business requirements analysis and enterprise data architecture planning.',
            'Synthetic ERP data generation with interconnected business entities.',
            'Data profiling and systematic identification of quality issues.',
            'Data cleaning, duplicate removal and exception quarantine.',
            'Primary key, foreign key and business rule validation.',
            'Procurement, inventory and production exploratory analysis.',
            'SQL Server operational database development.',
            'T-SQL query development and performance optimization.',
            'Dimensional data warehouse modeling.',
            'ETL development and source-to-target reconciliation.',
            'Slowly Changing Dimension Type 1 and Type 2 implementation.',
            'SSAS Tabular semantic modeling.',
            'DAX measures and factory-level row-level security.',
            'Power BI and Tableau dashboard development.',
            'Demand forecasting and model evaluation.',
            'Inventory replenishment policy analysis.',
            'Automated testing and final system validation.',
        ],

        architecture: [
            'Synthetic ERP Source Systems',
            'Data Profiling & Quality Validation',
            'Data Cleaning & Exception Management',
            'SQL Server Operational Database',
            'ETL & Dimensional Data Warehouse',
            'SSAS Tabular Semantic Model',
            'Business Intelligence & Reporting',
            'Demand Forecasting & Replenishment Analysis',
        ],

        keyFeatures: [
            'Enterprise-scale synthetic ERP data environment.',
            'Automated data profiling and quality assessment.',
            'Data cleaning and exception quarantine workflows.',
            'Relational integrity and business rule validation.',
            'Normalized SQL Server operational database.',
            'Dimensional data warehouse with 17 dimensions and 18 fact tables.',
            'Historical dimension tracking using SCD Type 1 and Type 2.',
            'Supplier performance analysis.',
            'Inventory turnover and ABC classification.',
            'Production efficiency and OEE analysis.',
            'Manufacturing cost and operational performance analysis.',
            'SQL query performance optimization.',
            'SSAS Tabular analytical model.',
            'Power BI and Tableau reporting.',
            'Factory-level row-level security.',
            'Demand forecasting for 60 finished products.',
            'Inventory replenishment policy evaluation.',
            'Automated validation and reconciliation.',
        ],

        evaluation: [
            'Validated 618,090 reference ERP records across 33 operational tables.',
            'Passed all 117 reference data integrity checks.',
            'Identified 1,127 intentionally injected source data quality issues.',
            'Removed 393 duplicate records and quarantined 47 records.',
            'Validated source-to-warehouse data reconciliation.',
            'Achieved a 94% logical-read reduction in query optimization evaluation.',
            'Evaluated monthly demand forecasting across 60 products.',
            'Seasonal Naive forecasting achieved an enterprise WAPE of 9.92% for 2025.',
            'Evaluated 240 inventory replenishment policies.',
        ],

        metricGroups: [
            {
                title: 'Enterprise Dataset',

                metrics: [
                    {
                        label: 'Reference ERP Records',
                        value: '618,090',
                    },
                    {
                        label: 'Operational Tables',
                        value: '33',
                    },
                    {
                        label: 'Manufacturing Facilities',
                        value: '3',
                    },
                    {
                        label: 'Finished Products',
                        value: '60',
                    },
                    {
                        label: 'Raw Materials',
                        value: '80',
                    },
                    {
                        label: 'Simulation Period',
                        value: '3 Years',
                    },
                ],
            },

            {
                title: 'Data Quality & Validation',

                metrics: [
                    {
                        label: 'Integrity Checks Passed',
                        value: '117/117',
                    },
                    {
                        label: 'Injected Data Issues',
                        value: '1,127',
                    },
                    {
                        label: 'Duplicates Removed',
                        value: '393',
                    },
                    {
                        label: 'Quarantined Records',
                        value: '47',
                    },
                    {
                        label: 'Cleaned Records',
                        value: '618,043',
                    },
                    {
                        label: 'Data Reconciliation',
                        value: 'PASS',
                    },
                ],
            },

            {
                title: 'Data Warehouse & Optimization',

                metrics: [
                    {
                        label: 'Dimensions',
                        value: '17',
                    },
                    {
                        label: 'Fact Tables',
                        value: '18',
                    },
                    {
                        label: 'Reference Tables',
                        value: '3',
                    },
                    {
                        label: 'Logical-Read Reduction',
                        value: '94%',
                    },
                ],
            },

            {
                title: 'Demand Forecasting & Inventory',

                description:
                    'Forecasting and replenishment evaluation using simulated manufacturing data.',

                metrics: [
                    {
                        label: 'Products Forecasted',
                        value: '60',
                    },
                    {
                        label: 'Enterprise WAPE',
                        value: '9.92%',
                    },
                    {
                        label: 'Selected Forecast Model',
                        value: 'Seasonal Naive',
                    },
                    {
                        label: 'Inventory Policies Evaluated',
                        value: '240',
                    },
                ],
            },

            {
                title: 'Manufacturing Performance',

                description:
                    'Illustrative operational performance indicators calculated from the synthetic manufacturing dataset.',

                metrics: [
                    {
                        label: 'IM Biyagama OEE',
                        value: '63.17%',
                    },
                    {
                        label: 'IM Katunayake OEE',
                        value: '62.32%',
                    },
                    {
                        label: 'IM Koggala OEE',
                        value: '56.39%',
                    },
                    {
                        label: 'Raw Material Inventory Turnover',
                        value: '17.48x',
                    },
                    {
                        label: 'Raw Material Inventory Days',
                        value: '20.88',
                    },
                ],
            },
        ],

        businessImpact: [
            'Demonstrates centralized reporting across manufacturing business functions.',
            'Supports supplier performance monitoring and procurement analysis.',
            'Provides visibility into inventory movement, valuation and turnover.',
            'Supports production efficiency and manufacturing cost analysis.',
            'Demonstrates demand-driven inventory planning.',
            'Provides a reusable analytical foundation for enterprise business intelligence.',
            'Demonstrates how data quality controls improve reporting reliability.',
        ],

        personalContribution:
            'Independently designed and implemented the project, including synthetic data generation, data quality pipelines, SQL Server development, dimensional modeling, business intelligence reporting, forecasting, testing and documentation.',

        limitations: [
            'The platform uses synthetic ERP data rather than confidential commercial records.',
            'Manufacturing performance indicators represent simulated operations.',
            'Forecasting results are specific to the generated historical dataset.',
            'The system is a portfolio implementation rather than a live commercial ERP deployment.',
        ],

        imagePath:
            'images/projects/enterprise-supply-chain-intelligence/cover.webp',

        imageAlt:
            'Enterprise Supply Chain Intelligence and BI Platform dashboard',

        imageAvailable: false,

        architectureImagePath:
            'images/projects/enterprise-supply-chain-intelligence/architecture.png',

        screenshots: [],

        repoUrl:
            'https://github.com/AnjiChathurangi/enterprise-supply-chain-intelligence',

        repoEnabled: true,
    },


    // =========================================================
    // MARKETING GROWTH INTELLIGENCE
    // =========================================================
    {
        slug: 'marketing-growth-intelligence',

        title: 'Marketing Growth Intelligence',

        shortTitle: 'Marketing Growth Intelligence',

        summary:
            'An end-to-end marketing analytics platform integrating campaign performance analysis, customer attribution, predictive lead scoring, forecasting, experimentation and automated reporting.',

        description:
            'A marketing intelligence platform designed to demonstrate how data analytics, machine learning and automation can support customer acquisition and business growth. The project combines synthetic SaaS business data with Google Analytics 4 event analysis, marketing attribution, predictive lead scoring, KPI forecasting, A/B testing and automated reporting workflows.',

        category: 'Data Analytics & Business Intelligence',

        categories: [
            'Data Analytics & Business Intelligence',
            'Data Science & Machine Learning',
            'Data Engineering',
            'Artificial Intelligence & Research',
        ],

        projectType: 'Independent Personal Project',
        date: 'December 2026',
        featured: true,
        displayOrder: 2,
        icon: 'ChartNoAxesCombined',

        tags: [
            'Python',
            'Pandas',
            'SQL',
            'BigQuery',
            'Google Analytics 4',
            'Machine Learning',
            'Lead Scoring',
            'Marketing Attribution',
            'Time Series Forecasting',
            'A/B Testing',
            'FastAPI',
            'Gemini',
            'n8n',
            'Automated Testing',
            'Git',
        ],

        highlights: [
            '1.36M+ validated synthetic SaaS records',
            '25 interconnected data tables',
            '4,295,584 GA4 events analyzed',
            'Five marketing attribution models',
            'Six-KPI forecasting framework',
            '1.64x top-20% lead scoring lift',
            '671 passing automated tests',
        ],

        problemStatement:
            'Marketing teams need to understand which acquisition channels generate valuable customers, how campaign spending translates into business outcomes and where growth opportunities exist. Fragmented marketing data and manual reporting can make these decisions difficult.',

        objectives: [
            'Develop a realistic marketing and SaaS business data environment.',
            'Analyze customer acquisition and conversion funnels.',
            'Evaluate campaign performance across marketing channels.',
            'Compare multiple marketing attribution approaches.',
            'Develop predictive lead scoring models.',
            'Forecast key marketing performance indicators.',
            'Apply statistical experimentation and A/B testing.',
            'Support automated analytical reporting.',
            'Integrate AI-assisted reporting capabilities.',
            'Validate analytical calculations and system reliability.',
        ],

        dataset: {
            name: 'Synthetic SaaS Marketing Data & GA4 Event Data',

            description:
                'The project combines a synthetic SaaS marketing environment with Google Analytics 4 event data analyzed through BigQuery. The two data sources represent separate analytical environments.',

            details: [
                'More than 1.36 million validated synthetic SaaS records',
                '25 interconnected synthetic data tables',
                '36 months of synthetic business history',
                '4,295,584 GA4 events',
                '270,154 GA4 users',
                '5,692 recorded purchases in the GA4 dataset',
                '92 days of GA4 event history',
                'Campaign, acquisition, conversion and customer performance data',
            ],
        },

        methodology: [
            'Marketing business requirements and KPI definition.',
            'Campaign performance calculation and validation.',
            'Customer acquisition and conversion funnel analysis.',
            'UTM parameter generation and event tracking.',
            'Google Analytics 4 event analysis using BigQuery.',
            'Synthetic SaaS data generation and validation.',
            'Exploratory marketing and customer behavior analysis.',
            'Multi-model marketing attribution analysis.',
            'Predictive lead scoring model development.',
            'Lead scoring performance and lift evaluation.',
            'Time series forecasting for six marketing KPIs.',
            'Statistical experimentation and A/B testing.',
            'AI-assisted analytical reporting.',
            'FastAPI reporting service development.',
            'n8n reporting workflow automation.',
            'Automated testing and final project validation.',
        ],

        architecture: [
            'Marketing Data & GA4 Events',
            'Data Extraction & Validation',
            'Analytical Data Processing',
            'Campaign & Attribution Analytics',
            'Lead Scoring & KPI Forecasting',
            'Experimentation & Decision Support',
            'AI-Assisted Reporting',
            'FastAPI & n8n Automation',
        ],

        keyFeatures: [
            'Multi-channel campaign performance analysis.',
            'Cost per lead and return on advertising spend calculations.',
            'Customer acquisition and conversion funnel analysis.',
            'UTM campaign tracking utilities.',
            'Google Analytics 4 event analysis through BigQuery.',
            'Five marketing attribution models.',
            'Predictive lead scoring.',
            'Lead prioritization using lift analysis.',
            'Forecasting framework covering six marketing KPIs.',
            'Statistical A/B testing.',
            'Gemini-assisted reporting capabilities.',
            'FastAPI-based reporting service.',
            'n8n automated reporting workflows.',
            'Automated data quality and analytical validation.',
        ],

        evaluation: [
            'Validated more than 1.36 million synthetic SaaS records.',
            'Analyzed 4,295,584 GA4 events using BigQuery.',
            'Generated and verified seven GA4 analytical reports.',
            'Implemented five marketing attribution approaches.',
            'Lead scoring achieved a ROC AUC of 0.666.',
            'Lead scoring achieved 1.64x lift within the top 20% of ranked leads.',
            'Implemented forecasting for six marketing KPIs.',
            'Verified the local FastAPI reporting service.',
            'Successfully executed the n8n reporting workflow.',
            'Final reporting validation identified 30 ready reports and zero reports requiring review.',
            'Passed 671 automated tests.',
        ],

        metricGroups: [
            {
                title: 'Synthetic Marketing Environment',

                metrics: [
                    {
                        label: 'Validated Records',
                        value: '1.36M+',
                    },
                    {
                        label: 'Data Tables',
                        value: '25',
                    },
                    {
                        label: 'Historical Coverage',
                        value: '36 Months',
                    },
                ],
            },

            {
                title: 'Google Analytics 4 Analysis',

                description:
                    'Observed metrics from the analyzed GA4 dataset, not revenue generated by the project.',

                metrics: [
                    {
                        label: 'Events Analyzed',
                        value: '4,295,584',
                    },
                    {
                        label: 'Users',
                        value: '270,154',
                    },
                    {
                        label: 'Purchases',
                        value: '5,692',
                    },
                    {
                        label: 'Recorded Revenue',
                        value: '$362,165',
                    },
                    {
                        label: 'Data Coverage',
                        value: '92 Days',
                    },
                    {
                        label: 'GA4 Reports',
                        value: '7',
                    },
                ],
            },

            {
                title: 'Predictive & Marketing Analytics',

                metrics: [
                    {
                        label: 'Attribution Models',
                        value: '5',
                    },
                    {
                        label: 'Forecasted KPIs',
                        value: '6',
                    },
                    {
                        label: 'Lead Scoring ROC AUC',
                        value: '0.666',
                    },
                    {
                        label: 'Top-20% Lift',
                        value: '1.64x',
                    },
                ],
            },

            {
                title: 'System Validation & Automation',

                metrics: [
                    {
                        label: 'Automated Tests Passed',
                        value: '671',
                    },
                    {
                        label: 'Ready Reports',
                        value: '30',
                    },
                    {
                        label: 'Reports Requiring Review',
                        value: '0',
                    },
                    {
                        label: 'Reporting API',
                        value: 'Operational',
                    },
                    {
                        label: 'n8n Workflow',
                        value: 'Verified',
                    },
                ],
            },
        ],

        businessImpact: [
            'Supports comparison of marketing channel performance.',
            'Demonstrates attribution-based campaign evaluation.',
            'Supports prioritization of higher-potential sales leads.',
            'Provides a framework for forecasting marketing performance.',
            'Demonstrates statistical evaluation of marketing experiments.',
            'Reduces manual reporting through workflow automation.',
            'Demonstrates AI-assisted communication of analytical findings.',
        ],

        personalContribution:
            'Independently developed the project, including marketing KPI calculations, data processing, GA4 analysis, attribution modeling, predictive analytics, forecasting, reporting automation, API development, testing and documentation.',

        limitations: [
            'Synthetic SaaS data does not represent actual commercial business performance.',
            'GA4 analysis and synthetic SaaS analysis use separate datasets.',
            'Lead scoring performance demonstrates moderate predictive discrimination and requires further validation before commercial use.',
            'Attribution estimates do not establish causal marketing effectiveness.',
            'Forecasting results depend on historical patterns and modeling assumptions.',
            'The reporting service and automation workflow were validated in a local environment.',
        ],

        imagePath:
            'images/projects/marketing-growth-intelligence/cover.webp',

        imageAlt:
            'Marketing Growth Intelligence analytics and reporting platform',

        imageAvailable: false,

        architectureImagePath:
            'images/projects/marketing-growth-intelligence/architecture.png',

        screenshots: [],

        repoUrl:
            'https://github.com/AnjiChathurangi/marketing-growth-intelligence',
        repoEnabled: true,
    },


    // =========================================================
    // MARKETING GROWTH INTELLIGENCE PLATFORM
    // =========================================================
    {
        "slug": "marketing-growth-intelligence",
        "title": "Marketing Growth Intelligence Platform",
        "shortTitle": "Marketing Growth Intelligence",
        "summary": "End-to-end B2B SaaS growth analytics combining marketing performance, CRM and SaaS KPIs, predictive lead scoring, forecasting, business intelligence and AI-assisted decision support.",
        "description": "A completed personal portfolio simulation for IM Cloud Technologies, a fictional B2B SaaS company. The platform integrates a reproducible, validated synthetic marketing and customer dataset with SQL analytics, statistical experiments, explainable machine learning, dashboards, automated reporting and evidence-backed quarterly growth planning. Independent GA4, BigQuery and Oracle FreeSQL exercises demonstrate additional analytics and database skills.",
        "category": "Data Analytics & Business Intelligence",
        "categories": [
            "Data Analytics & Business Intelligence",
            "Data Science & Machine Learning",
            "Data Engineering"
        ],
        "projectType": "Personal Project (simulated business)",
        "status": "Completed",
        "date": "December 2026",
        "featured": true,
        "displayOrder": 0,
        "icon": "ChartNoAxesCombined",
        "tags": [
            "Python",
            "Pandas",
            "NumPy",
            "SQL",
            "PostgreSQL",
            "Parquet",
            "Oracle SQL/PLSQL (FreeSQL)",
            "GA4",
            "BigQuery",
            "Power BI",
            "DAX",
            "Looker Studio",
            "Streamlit",
            "Scikit-learn",
            "XGBoost",
            "SHAP",
            "SciPy",
            "FastAPI",
            "n8n",
            "Google Gemini",
            "Git",
            "Pytest"
        ],
        "highlights": [
            "25 tables and 1,366,377 validated synthetic records",
            "Ten-page Power BI dashboard and ten-page Streamlit dashboard",
            "Five reconciled multi-touch attribution models",
            "Ten A/B tests and six-KPI forecasts",
            "671 passing automated tests and 19 release checks"
        ],
        "problemStatement": "A marketing team must connect acquisition, website engagement, CRM, campaign investment and recurring revenue to identify growth opportunities, measure performance and prioritize decisions. Disconnected reporting obscures conversion bottlenecks and channel efficiency.",
        "objectives": [
            "Validate and integrate acquisition, campaign, CRM, customer and SaaS data.",
            "Define measurable funnel, attribution, marketing, financial and retention KPIs.",
            "Evaluate growth experiments and predict lead conversion using time-aware validation.",
            "Forecast business performance and compare constrained budget scenarios.",
            "Deliver dashboards, automated briefings and evidence-backed management recommendations."
        ],
        "dataset": {
            "name": "IM Cloud Technologies — synthetic B2B SaaS data",
            "description": "Reproducible synthetic business history from January 2023 to December 2025, with a Q1 2026 planning simulation. Separate GA4 demo and public BigQuery event exercises are not merged with the synthetic company data.",
            "details": [
                "25 relational tables; 1,366,377 clean records",
                "150,000 website sessions, 15,000 leads, 6,000 opportunities and 2,500 customers",
                "59 integrity checks; 25 duplicates removed, 60 corrections, 30 quarantined rows",
                "50,000 randomized simulated experiment assignments across ten experiments",
                "Separate BigQuery public GA4 event exercise: 4,295,584 events over 92 days (2020–2021)"
            ]
        },
        "methodology": [
            "Generated relational synthetic data and injected controlled data-quality issues.",
            "Validated primary and foreign keys, corrected source issues, quarantined invalid data and reconciled financial totals.",
            "Loaded cleaned Parquet data into PostgreSQL; created SQL views, CTEs and window-function analyses.",
            "Analyzed acquisition, customer journeys, marketing efficiency, five attribution models, recurring revenue, churn, cohorts, SEO, email, social and competitor signals.",
            "Evaluated ten A/B experiments with two-proportion tests, confidence intervals, Holm correction and sample-size planning.",
            "Engineered point-in-time lead features; used chronological partitions, probability evaluation, XGBoost, capacity-based ranking and grouped SHAP.",
            "Compared naive, moving-average, seasonal and linear-trend forecast baselines using expanding-window backtests and a held-out quarter.",
            "Implemented Isolation Forest monitoring, budget variance alerts and constrained budget reallocation scenarios.",
            "Delivered Power BI, Looker Studio and Streamlit reports with a FastAPI briefing service and tested n8n workflow execution.",
            "Validated Gemini-assisted ranking against locally generated evidence; required human review before interventions."
        ],
        "architecture": [
            "GA4 / BigQuery exercises and synthetic marketing & CRM sources",
            "Python generation, validation, Parquet and quarantine",
            "PostgreSQL relational storage and analytics views",
            "KPI reporting, statistical experiments and ML models",
            "Power BI, Looker Studio and Streamlit dashboards",
            "FastAPI briefings, n8n automation and Gemini recommendation ranking",
            "Quarterly growth plan and release validation"
        ],
        "keyFeatures": [
            "Marketing channel, campaign, customer journey and full-funnel performance analysis.",
            "First-touch, last-touch, linear, time-decay and position-based attribution with financial reconciliation.",
            "CRM/SaaS metrics including CAC, MRR, churn, customer cohorts and payment recovery scenarios.",
            "Email, SEO, social and competitive intelligence.",
            "A/B testing with multiple-comparison correction and rollout planning.",
            "Temporally validated lead scoring and SHAP explanations.",
            "Multi-KPI forecasting, risk detection and constrained resource allocation.",
            "Ten-page Power BI report, Looker Studio PDF, Streamlit dashboard and local FastAPI reporting.",
            "n8n workflow with manual and scheduled test execution; daily schedule configured.",
            "Gemini-ranked management recommendations that preserve validated evidence."
        ],
        "evaluation": [
            "671 automated tests passed with warnings treated as errors; 19/19 release checks passed.",
            "All five attribution models reconcile to $15,685,501 in historical simulated collections.",
            "Three of ten experiments were significant after Holm correction and identified as simulated rollout candidates.",
            "Held-out XGBoost ROC AUC: 0.66573; average precision: 0.26074. The top-20% sales review policy identified 120 converters among 416 selected test leads (1.64× random-selection lift).",
            "Scored 615 pending synthetic leads; 123 high-priority leads designated for human review.",
            "Forecast comparison covered six targets and four candidate methods; two held-out target models underperformed a naive benchmark.",
            "Gemini returned eight validated ranked recommendations. No recommendation was automatically implemented."
        ],
        "metricGroups": [
            {
                "title": "Data and quality",
                "metrics": [
                    {
                        "label": "Clean synthetic records",
                        "value": "1,366,377"
                    },
                    {
                        "label": "Relational tables",
                        "value": "25"
                    },
                    {
                        "label": "Integrity checks",
                        "value": "59"
                    },
                    {
                        "label": "Automated tests passed",
                        "value": "671"
                    },
                    {
                        "label": "Release checks passed",
                        "value": "19/19"
                    }
                ]
            },
            {
                "title": "Held-out lead-scoring performance",
                "description": "Evaluation on a chronological test partition of simulated leads. Lift reflects ranking performance, not an intervention effect.",
                "metrics": [
                    {
                        "label": "ROC AUC",
                        "value": "0.666"
                    },
                    {
                        "label": "Average precision",
                        "value": "0.261"
                    },
                    {
                        "label": "Top-20% ranking lift",
                        "value": "1.64×"
                    },
                    {
                        "label": "Pending leads scored",
                        "value": "615"
                    },
                    {
                        "label": "High priority",
                        "value": "123"
                    }
                ]
            },
            {
                "title": "Growth analytics",
                "description": "Results from a fictional B2B SaaS simulation.",
                "metrics": [
                    {
                        "label": "Attribution models",
                        "value": "5"
                    },
                    {
                        "label": "Experiment assignments",
                        "value": "50,000"
                    },
                    {
                        "label": "Holm-adjusted rollout candidates",
                        "value": "3"
                    },
                    {
                        "label": "Forecast KPIs",
                        "value": "6"
                    },
                    {
                        "label": "Power BI report pages",
                        "value": "10"
                    }
                ]
            },
            {
                "title": "Illustrative quarterly plan",
                "description": "Model-based Q1 2026 scenarios, not actual realized business outcomes.",
                "metrics": [
                    {
                        "label": "Baseline and proposed budget",
                        "value": "$72,337.02"
                    },
                    {
                        "label": "Reallocation",
                        "value": "$3,555.62"
                    },
                    {
                        "label": "Estimated additional leads",
                        "value": "+47.50"
                    },
                    {
                        "label": "Estimated additional customers",
                        "value": "+7.67"
                    }
                ]
            }
        ],
        "businessImpact": [
            "Demonstrates how to quantify acquisition efficiency, retention, attribution sensitivity and conversion bottlenecks.",
            "Shows how statistical experiments and forecast uncertainty can inform staged marketing decisions.",
            "Demonstrates capacity-constrained sales prioritization, monitored budget scenarios and human-reviewed action planning."
        ],
        "assumptions": [
            "All IM Cloud business data and planning outcomes are synthetic.",
            "Quarterly scenarios assume historical estimated efficiency and are not causal or guaranteed.",
            "Management recommendations require approval and follow-up measurement."
        ],
        "personalContribution": "Designed and implemented the end-to-end portfolio simulation, Python and SQL analysis, reporting, machine learning evaluation, automation and verification.",
        "limitations": [
            "Synthetic data limits external validity; no commercial impact is claimed.",
            "Attribution allocates credit and does not prove channel incrementality.",
            "The lead-scoring model has moderate discrimination and misses some converters.",
            "Two held-out forecasts underperformed the naive benchmark; only 36 historical monthly observations were available.",
            "The n8n workflow was tested locally, not deployed as a continuously monitored production schedule."
        ],
        "futureImprovements": [
            "Integrate authorized live marketing and CRM data sources.",
            "Validate incremental impact through controlled real-world experiments.",
            "Improve weaker forecasts and monitor lead-scoring drift.",
            "Deploy monitored scheduling and alerting in a production environment."
        ],
        "imageAvailable": false,
        "repoEnabled": false,
        "screenshots": []
    },

    // =========================================================
    // 01. CUSTOMER RETENTION INTELLIGENCE PLATFORM
    // =========================================================
    {
        slug: 'customer-retention-intelligence',
        title: 'Customer Retention Intelligence Platform',
        shortTitle: 'Customer Retention Intelligence',

        summary:
            'An end-to-end customer retention platform combining churn prediction, explainable machine learning and business-oriented retention decision support.',

        description:
            'A machine learning platform designed to identify customers at risk of churn, explain individual predictions and support targeted retention strategies. The project combines reproducible data pipelines, advanced model development, probability calibration, threshold optimization, explainable AI and experiment tracking.',

        category: 'Data Science & Machine Learning',

        categories: [
            'Data Science & Machine Learning',
            'Data Analytics & Business Intelligence',
            'MLOps',
        ],

        projectType: 'Personal Project',
        status: 'In Progress',
        featured: true,
        displayOrder: 3,
        icon: 'BrainCircuit',

        tags: [
            'Python',
            'Pandas',
            'NumPy',
            'Scikit-learn',
            'XGBoost',
            'LightGBM',
            'Optuna',
            'SHAP',
            'MLflow',
            'Jupyter Notebook',
            'Git',
            'GitHub',
        ],

        highlights: [
            '7,043 customer records',
            '0.8473 held-out ROC AUC',
            '72.19% churn recall',
            '210 hyperparameter optimization trials',
            'Explainable customer-level predictions',
        ],

        problemStatement:
            'Customer churn reduces recurring revenue. Businesses need to identify customers at risk of leaving, understand the factors influencing churn and prioritize retention interventions within operational constraints.',

        objectives: [
            'Develop a reproducible customer churn prediction pipeline.',
            'Compare baseline and advanced machine learning models.',
            'Optimize model performance and classification thresholds.',
            'Provide interpretable customer-level predictions.',
            'Translate predictions into business retention decisions.',
            'Maintain reproducible experiments and model artifacts.',
        ],

        dataset: {
            name: 'Telco Customer Churn Dataset',
            description:
                'Customer demographic, account, service and billing information used for binary churn prediction.',

            details: [
                '7,043 customer records',
                '21 original columns',
                '5,174 non-churning customers',
                '1,869 churning customers',
                'Stratified 80/20 train-test split',
                '5,634 training records',
                '1,409 held-out test records',
                'Random state: 42',
            ],
        },

        methodology: [
            'Business problem definition and project planning.',
            'Data validation and quality assessment.',
            'Exploratory data analysis.',
            'Reusable preprocessing and feature engineering pipelines.',
            'Development of seven engineered customer features.',
            'Baseline classification model benchmarking.',
            'Advanced ensemble model development.',
            'Hyperparameter optimization using 210 Optuna trials.',
            'Probability calibration using sigmoid calibration.',
            'Classification threshold optimization.',
            'Global and local SHAP explainability.',
            'Business retention policy simulation.',
            'Reusable prediction and explanation services.',
            'MLflow experiment tracking.',
        ],

        architecture: [
            'Customer Data',
            'Data Validation',
            'Preprocessing & Feature Engineering',
            'Calibrated Machine Learning Model',
            'Prediction & SHAP Explanation',
            'Retention Decision Support',
        ],

        keyFeatures: [
            'Reusable customer data preprocessing pipeline.',
            'Baseline and advanced model comparison.',
            'Optimized Gradient Boosting classification model.',
            'Single-customer and batch prediction services.',
            'Customer-specific churn probability estimation.',
            'Configurable classification threshold.',
            'Global and local feature explanations.',
            'Suggested customer retention actions.',
            'Capacity-constrained retention campaign simulation.',
            'Experiment tracking and reproducible model artifacts.',
        ],

        evaluation: [
            'Evaluated Logistic Regression, Decision Tree, Random Forest, Gradient Boosting, XGBoost and LightGBM.',
            'Selected an optimized Gradient Boosting Classifier using enhanced features.',
            'Applied sigmoid probability calibration.',
            'Selected a classification threshold of 0.35.',
            'Evaluated final performance on 1,409 held-out customer records.',
            'Improved churn recall from 52.41% to 72.19% through threshold optimization.',
            '326 automated tests had passed by the end of Phase 09 of the project.',
        ],

        metricGroups: [
            {
                title: 'Dataset Overview',
                metrics: [
                    { label: 'Customers', value: '7,043' },
                    { label: 'Training Records', value: '5,634' },
                    { label: 'Test Records', value: '1,409' },
                    { label: 'Churn Rate', value: '26.54%' },
                ],
            },
            {
                title: 'Held-Out Test Performance',
                description:
                    'Results from the calibrated Gradient Boosting model evaluated at a classification threshold of 0.35.',

                metrics: [
                    { label: 'Accuracy', value: '77.15%' },
                    { label: 'Balanced Accuracy', value: '75.56%' },
                    { label: 'Precision', value: '55.33%' },
                    { label: 'Recall', value: '72.19%' },
                    { label: 'F1 Score', value: '0.6265' },
                    { label: 'ROC AUC', value: '0.8473' },
                    { label: 'Average Precision', value: '0.6715' },
                    { label: 'Brier Score', value: '0.1346' },
                ],
            },
            {
                title: 'Threshold Optimization',
                metrics: [
                    {
                        label: 'Recall at Threshold 0.50',
                        value: '52.41%',
                    },
                    {
                        label: 'Recall at Threshold 0.35',
                        value: '72.19%',
                    },
                    {
                        label: 'Recall Improvement',
                        value: '+19.78 pp',
                        description: 'Percentage-point improvement.',
                    },
                ],
            },
            {
                title: 'Simulated Retention Campaign',
                description:
                    'Illustrative business simulation based on predefined assumptions. These are not actual commercial outcomes.',

                metrics: [
                    { label: 'Selected Customers', value: '422' },
                    { label: 'Campaign Cost', value: '$4,220' },
                    { label: 'Expected Retained Customers', value: '74.7' },
                    { label: 'Simulated Net Savings', value: '$18,190' },
                    { label: 'Simulated ROI', value: '431.04%' },
                ],
            },
        ],

        assumptions: [
            'Estimated churn loss per customer: $300.',
            'Contact cost per customer: $10.',
            'Assumed retention success rate: 30%.',
            'Maximum campaign capacity: 30% of evaluated customers.',
        ],

        businessImpact: [
            'Supports prioritization of customers with elevated churn risk.',
            'Provides interpretable reasons behind individual predictions.',
            'Helps evaluate retention campaigns under budget and capacity constraints.',
            'Demonstrates how machine learning predictions can support business decisions.',
        ],

        limitations: [
            'Evaluation is based on a historical benchmark dataset.',
            'Business outcomes depend on simulation assumptions.',
            'Predicted churn risk does not establish the causal effectiveness of a retention intervention.',
            'The platform remains under active development.',
        ],

        imagePath:
            'images/projects/customer-retention-intelligence/cover.webp',

        imageAlt: 'Customer Retention Intelligence Platform',

        imageAvailable: false,

        architectureImagePath:
            'images/projects/customer-retention-intelligence/architecture.png',

        repoUrl:
            'https://github.com/AnjiChathurangi/customer-retention-intelligence',

        repoEnabled: true,

        screenshots: [],
    },

    // =========================================================
    // 02. EXPENSE INTELLIGENCE SYSTEM
    // =========================================================
    {
        slug: 'expense-intelligence',
        title: 'Expense Intelligence System',
        shortTitle: 'Expense Intelligence',

        summary:
            'A financial analytics application combining expense monitoring, unsupervised anomaly detection and interactive transaction management.',

        description:
            'An end-to-end financial analytics system that analyzes transaction patterns and identifies unusual expenses using Isolation Forest. The application integrates machine learning models with PostgreSQL storage and an interactive Streamlit interface.',

        category: 'Data Analytics & Business Intelligence',

        categories: [
            'Data Analytics & Business Intelligence',
            'Data Science & Machine Learning',
        ],

        projectType: 'Personal Project',
        featured: true,
        displayOrder: 4,
        icon: 'Wallet',

        tags: [
            'Python',
            'Pandas',
            'Scikit-learn',
            'Isolation Forest',
            'PostgreSQL',
            'SQL',
            'Streamlit',
        ],

        highlights: [
            '1,500 analyzed transactions',
            'Three anomaly detection configurations',
            '25 flagged expense transactions',
            'Interactive transaction management',
        ],

        problemStatement:
            'Unusual financial transactions can be difficult to identify through manual inspection, particularly when spending patterns vary across categories and time periods.',

        objectives: [
            'Analyze income and expense transaction patterns.',
            'Identify unusual expense transactions.',
            'Compare multiple anomaly detection feature configurations.',
            'Integrate machine learning predictions with persistent storage.',
            'Provide an interactive financial monitoring interface.',
        ],

        dataset: {
            name: 'Financial Transaction Dataset',
            details: [
                '1,500 total transactions',
                '1,222 expense transactions',
                '278 income transactions',
                'Transaction date, description, category, amount and type',
            ],
        },

        methodology: [
            'Transaction data validation and cleaning.',
            'Exploratory financial data analysis.',
            'Category and temporal feature engineering.',
            'Unsupervised anomaly detection using Isolation Forest.',
            'Comparison of three model configurations.',
            'Analysis of agreement between anomaly detection models.',
            'PostgreSQL database integration.',
            'Streamlit application development.',
        ],

        architecture: [
            'Financial Transactions',
            'Data Preprocessing',
            'Isolation Forest Models',
            'PostgreSQL Database',
            'Streamlit Application',
        ],

        keyFeatures: [
            'Financial overview dashboard.',
            'Transaction exploration and filtering.',
            'Expense category analysis.',
            'Anomaly identification.',
            'PostgreSQL transaction storage.',
            'CSV transaction export.',
            'New transaction entry.',
            'Anomaly prediction for newly entered expenses.',
        ],

        evaluation: [
            'Model 1 uses transaction amount.',
            'Model 2 uses transaction amount and category.',
            'Model 3 uses transaction amount, category and cyclical time features.',
            'Fourteen transactions were consistently identified as anomalies by all three configurations.',
        ],

        metricGroups: [
            {
                title: 'Transaction Overview',
                metrics: [
                    { label: 'Total Transactions', value: '1,500' },
                    { label: 'Expense Transactions', value: '1,222' },
                    { label: 'Income Transactions', value: '278' },
                ],
            },
            {
                title: 'Anomaly Detection Comparison',
                metrics: [
                    { label: 'Model 1 Anomalies', value: '24' },
                    { label: 'Model 2 Anomalies', value: '25' },
                    { label: 'Model 3 Anomalies', value: '25' },
                    { label: 'Agreement Across All Models', value: '14' },
                ],
            },
            {
                title: 'Final Expense Classification',
                metrics: [
                    { label: 'Normal Expenses', value: '1,197' },
                    { label: 'Flagged Expenses', value: '25' },
                    { label: 'Anomaly Rate', value: '2.05%' },
                ],
            },
        ],

        businessImpact: [
            'Supports identification of unusual spending patterns.',
            'Reduces reliance on manual transaction inspection.',
            'Provides a centralized interface for financial monitoring.',
        ],

        limitations: [
            'Detected anomalies are unusual transactions, not confirmed fraud.',
            'Anomaly classifications depend on the selected model configuration.',
            'Income transactions are excluded from expense anomaly classification.',
        ],

        imagePath: 'images/projects/expense-intelligence/cover.webp',
        imageAlt: 'Expense Intelligence System dashboard',
        imageAvailable: false,
        architectureImagePath:
            'images/projects/expense-intelligence/architecture.png',
        screenshots: [],
        repoUrl:
            'https://github.com/AnjiChathurangi/expense-intelligence',
        repoEnabled: true,
    },

    // =========================================================
    // 03. ADAPTIVE INTELLIGENT TUTORING SYSTEM
    // =========================================================
    {
        slug: 'adaptive-intelligent-tutoring',

        title:
            'Agentic AI-Driven Adaptive Intelligent Tutoring System',

        shortTitle: 'Adaptive Intelligent Tutoring',

        summary:
            'A multimodal intelligent tutoring system combining reinforcement learning, agentic AI, emotion-aware vision and retrieval-augmented content generation.',

        description:
            'A final-year collaborative research project investigating adaptive learning through the integration of reinforcement learning, intelligent planning, emotion-aware computer vision and retrieval-augmented generation. The system aims to personalize learning experiences using learner performance and engagement information.',

        category: 'Artificial Intelligence & Research',

        categories: [
            'Artificial Intelligence & Research',
            'Data Science & Machine Learning',
        ],

        projectType: 'Final-Year Research Project',
        featured: true,
        displayOrder: 5,
        icon: 'GraduationCap',

        tags: [
            'Python',
            'Reinforcement Learning',
            'Deep Q-Network',
            'Agentic AI',
            'Computer Vision',
            'Vision Transformer',
            'Retrieval-Augmented Generation',
        ],

        highlights: [
            'IEEE ICHORA 2026 publication',
            'Deep Q-Network adaptive learning engine',
            'Four integrated AI research components',
            'Multimodal personalized learning',
        ],

        problemStatement:
            'Traditional learning systems often provide fixed learning experiences without sufficiently adapting to individual learner performance, engagement and emotional state.',

        objectives: [
            'Investigate intelligent adaptation of learning experiences.',
            'Develop a reinforcement learning-based adaptation engine.',
            'Integrate learner engagement and emotional information.',
            'Support intelligent learning content selection and generation.',
        ],

        methodology: [
            'Research problem identification and literature review.',
            'Multimodal intelligent tutoring system design.',
            'Deep Q-Network reinforcement learning development.',
            'Emotion-aware computer vision integration.',
            'Agentic AI planning integration.',
            'Retrieval-augmented content generation.',
        ],

        architecture: [
            'Learner Interaction',
            'Learner Performance & Engagement Information',
            'Reinforcement Learning & Intelligent Planning',
            'Retrieval-Augmented Content Generation',
            'Adaptive Learning Experience',
        ],

        keyFeatures: [
            'Reinforcement learning-based adaptation.',
            'Agentic AI planning.',
            'Emotion-aware computer vision.',
            'Retrieval-augmented learning content generation.',
            'Multimodal intelligent tutoring architecture.',
        ],

        personalContribution:
            'Responsible for developing the reinforcement learning engine using a Deep Q-Network-based approach to adaptive learning. The agentic AI, computer vision and retrieval-augmented generation components were developed collaboratively by the other research team members.',

        teamInformation: [
            'Collaborative final-year research project at SLIIT.',
            'Research Supervisor: Mr. Jeewaka Perera.',
            'Research Supervisor: Mrs. Kalpani Manatunga.',
        ],

        publicationTitle:
            'An Agentic AI-Driven Adaptive Intelligent Tutoring System Using Reinforcement Learning, Emotion-Aware Vision, and RAG-Based Content Generation.',

        publicationVenue: '2026 8th International Congress on Human-Computer Interaction, Optimization and Robotic Applications (ICHORA 2026)',

        doi: '10.1109/ICHORA69329.2026.11537145',

        publicationUrl:
            'https://doi.org/10.1109/ICHORA69329.2026.11537145',

        imagePath:
            'images/projects/adaptive-intelligent-tutoring/cover.webp',

        repoUrl:
            'https://github.com/AnjiChathurangi/multimodal-ai-tutoring-system',
        repoEnabled: true,

        imageAlt: 'Adaptive Intelligent Tutoring System',
        imageAvailable: false,
        architectureImagePath:
            'images/projects/adaptive-intelligent-tutoring/architecture.png',
        screenshots: [
            {
                imagePath:
                    'images/projects/adaptive-intelligent-tutoring/screenshots/screenshot-01.webp',
                alt: 'Adaptive Intelligent Tutoring System interface screenshot 1',
                title: 'Adaptive Learning Workspace',
            },
            {
                imagePath:
                    'images/projects/adaptive-intelligent-tutoring/screenshots/screenshot-02.webp',
                alt: 'Adaptive Intelligent Tutoring System interface screenshot 2',
                title: 'Emotion-Aware Engagement Monitoring',
            },
            {
                imagePath:
                    'images/projects/adaptive-intelligent-tutoring/screenshots/screenshot-03.webp',
                alt: 'Adaptive Intelligent Tutoring System interface screenshot 3',
                title: 'Instructional Decision & Content Generation',
            },
            {
                imagePath:
                    'images/projects/adaptive-intelligent-tutoring/screenshots/screenshot-04.webp',
                alt: 'Adaptive Intelligent Tutoring System interface screenshot 4',
                title: 'Learner Progress & Analytics View',
            },
        ],
    },

    // =========================================================
    // 04. SMART MICRO-GREENHOUSE MONITORING SYSTEM
    // =========================================================
    {
        slug: 'smart-micro-greenhouse',

        title: 'Smart Micro-Greenhouse Monitoring System',

        shortTitle: 'Smart Micro-Greenhouse',

        summary:
            'An IoT and Edge AI greenhouse monitoring system with embedded soil moisture forecasting and cloud-based environmental analytics.',

        description:
            'An intelligent greenhouse monitoring system integrating an ESP32 edge device with on-device Random Forest inference, MQTT communication and AWS cloud services. The system forecasts soil moisture up to 180 minutes ahead and applies machine learning techniques to environmental anomaly detection and clustering.',

        category: 'IoT & Edge AI',

        categories: [
            'IoT & Edge AI',
            'Artificial Intelligence & Research',
            'Data Science & Machine Learning',
        ],

        featured: false,
        displayOrder: 7,
        icon: 'Sprout',

        tags: [
            'ESP32',
            'IoT',
            'Edge AI',
            'Random Forest',
            'm2cgen',
            'MQTT',
            'AWS Lambda',
            'Amazon DynamoDB',
            'Amazon API Gateway',
            'FastAPI',
            'Isolation Forest',
            'K-Means',
        ],

        highlights: [
            '180-minute soil moisture forecasting',
            'On-device machine learning inference',
            'AWS cloud data pipeline',
            'Environmental anomaly detection',
        ],

        problemStatement:
            'Greenhouse monitoring requires timely environmental insights and early identification of conditions that could negatively affect plant health.',

        objectives: [
            'Develop an IoT-based greenhouse monitoring system.',
            'Enable machine learning inference on an embedded device.',
            'Forecast future soil moisture conditions.',
            'Integrate edge monitoring with cloud-based analytics.',
            'Identify unusual environmental patterns.',
        ],

        methodology: [
            'ESP32-based IoT system development.',
            'Random Forest soil moisture forecasting.',
            'Model conversion using m2cgen.',
            'On-device model inference.',
            'MQTT-based data communication.',
            'AWS cloud pipeline integration.',
            'Isolation Forest anomaly detection.',
            'K-Means environmental pattern clustering.',
            'FastAPI service integration.',
        ],

        architecture: [
            'ESP32 & Edge Inference',
            'MQTT Communication',
            'AWS Cloud Processing & Storage',
            'API & Analytics Services',
        ],

        keyFeatures: [
            'ESP32-based greenhouse monitoring.',
            'Embedded Random Forest inference.',
            'Soil moisture forecasting up to 180 minutes ahead.',
            'MQTT communication.',
            'AWS Lambda processing.',
            'Amazon DynamoDB storage.',
            'Amazon API Gateway integration.',
            'FastAPI-based analytics.',
            'Isolation Forest anomaly detection.',
            'K-Means clustering.',
        ],

        metricGroups: [
            {
                title: 'Forecasting Capability',
                metrics: [
                    {
                        label: 'Forecast Horizon',
                        value: '180 min',
                        description:
                            'Soil moisture forecasting up to three hours ahead.',
                    },
                    {
                        label: 'Inference Location',
                        value: 'Edge',
                        description: 'Model inference on the ESP32 device.',
                    },
                ],
            },
        ],

        imagePath:
            'images/projects/smart-micro-greenhouse/cover.webp',

        imageAlt: 'Smart Micro-Greenhouse IoT monitoring system',
        imageAvailable: false,
        architectureImagePath:
            'images/projects/smart-micro-greenhouse/architecture.png',

        repoUrl:
            'https://github.com/AnjiChathurangi/GreenHouseProject',
        repoEnabled: true,
        screenshots: [
            {
                imagePath:
                    'images/projects/smart-micro-greenhouse/screenshots/screenshot-01.webp',
                alt: 'Smart Micro-Greenhouse Monitoring System screenshot 1',
                title: 'Micro-Greenhouse Hardware & Sensor Setup',
            },
            {
                imagePath:
                    'images/projects/smart-micro-greenhouse/screenshots/screenshot-02.webp',
                alt: 'Smart Micro-Greenhouse Monitoring System screenshot 2',
                title: 'Environmental Telemetry & Control View',
            },
            {
                imagePath:
                    'images/projects/smart-micro-greenhouse/screenshots/screenshot-03.webp',
                alt: 'Smart Micro-Greenhouse Monitoring System screenshot 3',
                title: 'Disease Classification & Plant Health View',
            },
            {
                imagePath:
                    'images/projects/smart-micro-greenhouse/screenshots/screenshot-04.webp',
                alt: 'Smart Micro-Greenhouse Monitoring System screenshot 4',
                title: 'System Output & Monitoring Interface',
            },
        ],
    },

    // =========================================================
    // 05. GREENHOUSE VISUAL ANALYTICS DASHBOARD
    // =========================================================
    {
        slug: 'smart-greenhouse-visual-analytics',

        title: 'Visual Analytics Dashboard for Smart Greenhouse',

        shortTitle: 'Greenhouse Visual Analytics',

        summary:
            'A responsive environmental analytics dashboard combining real-time visualization, predictive indicators and user-centered interface design.',

        description:
            'A visual analytics project focused on presenting greenhouse environmental information through an intuitive and responsive dashboard. The design combines real-time gauges, historical trends, predictive dryness indicators and derived environmental health measures, informed by UX research and usability evaluation.',

        category: 'UX & Data Visualization',

        categories: [
            'UX & Data Visualization',
            'Data Analytics & Business Intelligence',
            'Software & Web Development',
        ],

        featured: false,
        displayOrder: 8,
        icon: 'ChartNoAxesCombined',

        tags: [
            'React',
            'TypeScript',
            'Tailwind CSS',
            'Recharts',
            'UX Research',
            'Data Visualization',
            'Heuristic Evaluation',
        ],

        highlights: [
            'Real-time environmental visualization',
            'Predictive dryness indicators',
            'Plant health score',
            'Environmental stability index',
            'User-centered dashboard design',
        ],

        problemStatement:
            'Environmental monitoring information must be presented clearly so users can understand current conditions, recognize trends and anticipate potential plant health risks.',

        objectives: [
            'Design an intuitive environmental analytics dashboard.',
            'Present complex environmental data through clear visualizations.',
            'Support predictive environmental insights.',
            'Apply user-centered design and usability evaluation methods.',
        ],

        methodology: [
            'User interviews.',
            'Task flow development.',
            'User-centered interface design.',
            'Nielsen heuristic evaluation.',
            'Responsive dashboard implementation.',
            'Interactive data visualization development.',
        ],

        keyFeatures: [
            'Responsive analytics dashboard.',
            'Real-time environmental gauges.',
            'Historical trend charts.',
            'Predictive dryness indicators.',
            'Plant health score.',
            'Environmental stability index.',
        ],

        imagePath:
            'images/projects/smart-greenhouse-visual-analytics/cover.webp',
        repoUrl:
            'https://github.com/AnjiChathurangi/GreenHouseProject',
        repoEnabled: true,
        imageAlt: 'Smart greenhouse visual analytics dashboard',
        imageAvailable: false,
        architectureImagePath:
            'images/projects/smart-greenhouse-visual-analytics/architecture.png',
        screenshots: [
            {
                imagePath:
                    'images/projects/smart-greenhouse-visual-analytics/screenshots/screenshot-01.webp',
                alt: 'Smart Greenhouse Visual Analytics Dashboard screenshot 1',
                title: 'Executive Environmental Overview',
            },
            {
                imagePath:
                    'images/projects/smart-greenhouse-visual-analytics/screenshots/screenshot-02.webp',
                alt: 'Smart Greenhouse Visual Analytics Dashboard screenshot 2',
                title: 'Sensor Trend & Stability Analysis',
            },
            {
                imagePath:
                    'images/projects/smart-greenhouse-visual-analytics/screenshots/screenshot-03.webp',
                alt: 'Smart Greenhouse Visual Analytics Dashboard screenshot 3',
                title: 'Plant Health & Alert Breakdown',
            },
            {
                imagePath:
                    'images/projects/smart-greenhouse-visual-analytics/screenshots/screenshot-04.webp',
                alt: 'Smart Greenhouse Visual Analytics Dashboard screenshot 4',
                title: 'Interactive Filtering & Drill-Down',
            },
        ],
    },

    // =========================================================
    // 06. SALES DATA WAREHOUSE & BI SOLUTION
    // =========================================================
    {
        slug: 'sales-data-warehouse-bi',

        title: 'Sales Data Warehouse & BI Solution',

        shortTitle: 'Sales Data Warehouse & BI',

        summary:
            'An end-to-end business intelligence solution integrating dimensional data warehousing, ETL pipelines, OLAP analytics and Power BI reporting.',

        description:
            'A sales analytics solution built around a dimensional data warehouse using a snowflake schema. The project integrates SSIS-based ETL processes, an SSAS multidimensional OLAP cube and Power BI dashboards with DAX measures to support sales analysis across time, product and region.',

        category: 'Data Engineering',

        categories: [
            'Data Engineering',
            'Data Analytics & Business Intelligence',
        ],

        featured: true,
        displayOrder: 6,
        icon: 'Database',

        tags: [
            'SQL',
            'SSIS',
            'SSAS',
            'OLAP',
            'ETL',
            'Dimensional Modeling',
            'Snowflake Schema',
            'Power BI',
            'DAX',
        ],

        highlights: [
            'Dimensional data warehouse',
            'End-to-end SSIS ETL pipeline',
            'SSAS multidimensional OLAP cube',
            'Power BI dashboards and DAX measures',
        ],

        problemStatement:
            'Sales data must be consolidated into a consistent analytical structure to enable multidimensional reporting and business performance analysis.',

        objectives: [
            'Design a dimensional sales data warehouse.',
            'Develop a structured ETL pipeline.',
            'Enable multidimensional analytical processing.',
            'Develop interactive sales performance dashboards.',
        ],

        methodology: [
            'Sales data structure analysis.',
            'Dimensional data warehouse modeling.',
            'Snowflake schema design.',
            'SSIS ETL pipeline development.',
            'SSAS OLAP cube development and deployment.',
            'DAX measure development.',
            'Power BI dashboard development.',
        ],

        architecture: [
            'Source Data',
            'SSIS ETL',
            'Dimensional Data Warehouse',
            'SSAS OLAP Cube',
            'Power BI Dashboards',
        ],

        keyFeatures: [
            'Snowflake schema dimensional modeling.',
            'Structured extraction, transformation and loading.',
            'Multidimensional OLAP analysis.',
            'Interactive Power BI dashboards.',
            'DAX-based analytical measures.',
            'Sales analysis across time, product and region.',
        ],

        businessImpact: [
            'Demonstrates centralized analytical data management.',
            'Supports multidimensional sales performance analysis.',
            'Provides a structured foundation for business intelligence reporting.',
        ],

        imagePath:
            'images/projects/sales-data-warehouse-bi/cover.webp',

        imageAlt: 'Sales data warehouse and business intelligence solution',
        imageAvailable: false,
        architectureImagePath:
            'images/projects/sales-data-warehouse-bi/architecture.png',
        screenshots: [],
    },

    // =========================================================
    // 07. PRODUCT RECOMMENDATION SYSTEM
    // =========================================================
    {
        slug: 'product-recommendation-system',

        title: 'Product Recommendation System',

        summary:
            'A hybrid recommendation engine combining collaborative filtering, content-based filtering and popularity-based recommendations.',

        description:
            'A product recommendation system developed using Amazon Electronics data. The project combines multiple recommendation approaches into a hybrid engine and exposes recommendation functionality through a Flask REST API with MySQL database integration.',

        category: 'Data Science & Machine Learning',

        categories: [
            'Data Science & Machine Learning',
            'Artificial Intelligence & Research',
        ],

        featured: false,
        displayOrder: 9,
        icon: 'ShoppingCart',

        tags: [
            'Python',
            'Machine Learning',
            'Collaborative Filtering',
            'Content-Based Filtering',
            'Popularity-Based Filtering',
            'Flask',
            'REST API',
            'MySQL',
        ],

        highlights: [
            'Hybrid recommendation engine',
            'Three recommendation approaches',
            '1,000+ product categories',
            'Flask REST API integration',
        ],

        problemStatement:
            'Large product catalogs can make it difficult for customers to discover relevant products. Recommendation systems can support product discovery by combining user behavior, item characteristics and popularity information.',

        dataset: {
            name: 'Amazon Electronics Dataset',
            description:
                'Electronics product data used to develop hybrid product recommendations.',
        },

        methodology: [
            'Collaborative filtering.',
            'Content-based filtering.',
            'Popularity-based recommendations.',
            'Hybrid recommendation strategy.',
            'Flask REST API development.',
            'MySQL database integration.',
        ],

        architecture: [
            'Amazon Electronics Data',
            'Recommendation Methods',
            'Hybrid Recommendation Engine',
            'Flask REST API',
        ],

        keyFeatures: [
            'Collaborative filtering recommendations.',
            'Content-based recommendations.',
            'Popularity-based recommendations.',
            'Hybrid recommendation generation.',
            'REST API-based recommendation access.',
            'MySQL database integration.',
        ],

        metricGroups: [
            {
                title: 'System Capabilities',
                metrics: [
                    { label: 'Product Categories', value: '1,000+' },
                    { label: 'Recommendation Approaches', value: '3' },
                ],
            },
        ],

        imagePath:
            'images/projects/product-recommendation-system/cover.webp',

        imageAlt: 'Hybrid product recommendation system',
        imageAvailable: false,
        architectureImagePath:
            'images/projects/product-recommendation-system/architecture.png',
        screenshots: [],
        repoUrl:
            'https://github.com/AnjiChathurangi/Ecommerce-Recommendation-System',
        repoEnabled: true,
    },

    // =========================================================
    // 08. ROAD TRAFFIC ACCIDENT SEVERITY PREDICTION
    // =========================================================
    {
        slug: 'road-traffic-accident-severity',

        title: 'Road Traffic Accident Severity Prediction',

        shortTitle: 'Accident Severity Prediction',

        summary:
            'A comparative machine learning project predicting road traffic accident severity through feature engineering and classification model benchmarking.',

        description:
            'A predictive analytics project focused on road traffic accident severity classification. Five machine learning classifiers were benchmarked using a Kaggle accident severity dataset and extensive feature engineering, with Random Forest identified as the best-performing model.',

        category: 'Data Science & Machine Learning',

        categories: [
            'Data Science & Machine Learning',
            'Data Analytics & Business Intelligence',
        ],

        featured: false,
        displayOrder: 10,
        icon: 'Car',

        tags: [
            'Python',
            'Machine Learning',
            'Feature Engineering',
            'Logistic Regression',
            'Support Vector Machine',
            'Random Forest',
            'Gradient Boosting',
            'Neural Networks',
        ],

        highlights: [
            'Five benchmarked classifiers',
            'Extensive feature engineering',
            'Random Forest selected as best performer',
        ],

        problemStatement:
            'Understanding factors associated with road traffic accident severity can support the development of predictive analytical approaches to road safety.',

        objectives: [
            'Prepare accident data for classification.',
            'Develop relevant predictive features.',
            'Compare multiple machine learning classifiers.',
            'Identify the best-performing model among the evaluated approaches.',
        ],

        dataset: {
            name: 'Kaggle Road Traffic Accident Severity Dataset',
        },

        methodology: [
            'Data preprocessing.',
            'Exploratory data analysis.',
            'Feature engineering.',
            'Classification model development.',
            'Comparative model evaluation.',
        ],

        evaluation: [
            'Logistic Regression.',
            'Support Vector Machine.',
            'Random Forest.',
            'Gradient Boosting.',
            'Neural Network.',
            'Random Forest was identified as the best-performing classifier among the five evaluated models.',
        ],

        metricGroups: [
            {
                title: 'Model Benchmarking',
                metrics: [
                    { label: 'Classifiers Evaluated', value: '5' },
                    { label: 'Selected Model', value: 'Random Forest' },
                ],
            },
        ],

        imagePath:
            'images/projects/road-traffic-accident-severity/cover.webp',

        imageAlt: 'Road traffic accident severity prediction project',
        imageAvailable: false,
        architectureImagePath:
            'images/projects/road-traffic-accident-severity/architecture.png',
        screenshots: [],
        repoUrl:
            'https://github.com/AnjiChathurangi/Accident_Severity_Prediction',
        repoEnabled: true,
    },

    // =========================================================
    // 09. WEB-BASED WEDDING PLANNING SYSTEM
    // =========================================================
    {
        slug: 'wedding-planning-system',

        title: 'Web-Based Wedding Planning System',

        shortTitle: 'Wedding Planning System',

        summary:
            'A full-stack MERN wedding planning platform integrating budgets, guest lists, seating arrangements, suppliers and planning tasks.',

        description:
            'A full-stack wedding planning web application with separate frontend and backend implementations. The platform integrates wedding budget management, guest and table management, supplier services, packages, enquiries, reviews and planning checklists through dedicated user and supplier interfaces.',

        category: 'Software & Web Development',

        categories: ['Software & Web Development'],

        featured: false,
        displayOrder: 11,
        icon: 'CalendarHeart',

        tags: [
            'React',
            'TypeScript',
            'Node.js',
            'Express.js',
            'MongoDB',
            'Mongoose',
            'Material UI',
            'Redux Toolkit',
            'REST API',
        ],

        highlights: [
            'Full-stack MERN architecture',
            'Budget and expense management',
            'Guest and seating management',
            'User and supplier dashboards',
        ],

        problemStatement:
            'Wedding planning involves coordinating budgets, guests, suppliers and numerous tasks. A centralized application can organize these activities within a single platform.',

        architecture: [
            'React & TypeScript Frontend',
            'Express REST API',
            'Application Controllers',
            'MongoDB Database',
        ],

        keyFeatures: [
            'User registration and login.',
            'User profile management.',
            'User and supplier dashboards.',
            'Supplier management.',
            'Wedding package management.',
            'Supplier enquiries.',
            'Supplier reviews.',
            'Budget category management.',
            'Expense management.',
            'Guest list management.',
            'Table allocation and seating arrangements.',
            'Wedding checklist management.',
            'REST API endpoints.',
            'Role-based authorization middleware.',
        ],

        imagePath:
            'images/projects/wedding-planning-system/cover.webp',

        imageAlt: 'Web-based wedding planning application',
        imageAvailable: false,

        resources: [
            {
                label: 'Frontend Repository',
                url: 'https://github.com/AnjiChathurangi/wedding-planner-frontend',
                type: 'github',
                enabled: true,
            },
            {
                label: 'Backend Repository',
                url: 'https://github.com/AnjiChathurangi/wedding-planner-backend',
                type: 'github',
                enabled: false,
            },
        ],

        architectureImagePath:
            'images/projects/wedding-planning-system/architecture.png',

        screenshots: [],
    },

    // =========================================================
    // 10. STOCKFLOW — STOCK MANAGEMENT SYSTEM
    // =========================================================
    {
        slug: 'stock-management-system',

        title: 'StockFlow — Stock Management System',

        shortTitle: 'StockFlow',

        summary:
            'A Java-based stock management web application featuring administrative user management and database-driven CRUD operations.',

        description:
            'A second-year academic web development project at SLIIT using Java Servlets, JSP and JDBC with MySQL integration. The available implementation focuses on user administration, login functionality, user profiles and database-driven account management.',

        category: 'Software & Web Development',

        categories: ['Software & Web Development'],

        projectType: 'Second-Year Academic Project',
        date: 'Year 2 — Semester 1',
        featured: false,
        displayOrder: 12,
        icon: 'Package',

        tags: [
            'Java',
            'Java Servlets',
            'JSP',
            'JSTL',
            'JDBC',
            'MySQL',
            'HTML',
            'CSS',
            'Object-Oriented Programming',
        ],

        highlights: [
            'Java Servlet-based web application',
            'Database-driven user management',
            'Administrative dashboard',
            'CRUD functionality',
        ],

        architecture: [
            'JSP User Interface',
            'Java Servlets',
            'JDBC Data Access',
            'MySQL Database',
        ],

        keyFeatures: [
            'User login.',
            'Administrator dashboard.',
            'User creation.',
            'User listing and management.',
            'User profile management.',
            'User account updates.',
            'User deletion.',
            'Database-driven CRUD operations.',
        ],

        imagePath:
            'images/projects/stock-management-system/cover.webp',

        imageAlt: 'StockFlow Java web application',
        imageAvailable: false,

        architectureImagePath:
            'images/projects/stock-management-system/architecture.png',

        repoUrl:
            'https://github.com/AnjiChathurangi/StockManagementSystem',

        screenshots: [],
    },

    // =========================================================
    // 11. ONLINE EXAMINATION SYSTEM FOR EMPLOYEES
    // =========================================================
    {
        slug: 'online-examination-system',

        title: 'Online Examination System for Employees',

        shortTitle: 'Online Examination System',

        summary:
            'A PHP-based web application enabling employees to take examinations online with database-driven examination management.',

        description:
            'A first-year academic project at SLIIT developed to enable employees to take examinations through a web-based platform. The application uses HTML and CSS for its interface, PHP for server-side CRUD operations and MySQL for database management.',

        category: 'Software & Web Development',

        categories: ['Software & Web Development'],

        projectType: 'First-Year Academic Project',
        date: 'Year 1 — Semester 2',
        featured: false,
        displayOrder: 13,
        icon: 'ClipboardList',

        tags: [
            'HTML',
            'CSS',
            'PHP',
            'MySQL',
            'CRUD',
        ],

        highlights: [
            'Online employee examinations',
            'PHP-based CRUD operations',
            'MySQL database integration',
        ],

        problemStatement:
            'Employees require an accessible online platform through which examinations can be taken and examination-related information can be managed.',

        objectives: [
            'Provide a web-based employee examination interface.',
            'Implement server-side functionality using PHP.',
            'Manage examination-related data using CRUD operations.',
            'Integrate the application with a relational database.',
        ],

        architecture: [
            'HTML & CSS Interface',
            'PHP Application',
            'CRUD Operations',
            'MySQL Database',
        ],

        keyFeatures: [
            'Online examinations for employees.',
            'PHP-based CRUD operations.',
            'Database-driven examination management.',
            'Web-based user interface.',
            'MySQL database integration.',
        ],

        imagePath:
            'images/projects/online-examination-system/cover.webp',

        imageAlt: 'Online Examination System for Employees',
        imageAvailable: false,

        architectureImagePath:
            'images/projects/online-examination-system/architecture.png',

        repoUrl:
            'https://github.com/AnjiChathurangi/Online-Examination-System-for-Employees',

        screenshots: [],
    },
]
