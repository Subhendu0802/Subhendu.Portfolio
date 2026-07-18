export const site = {
  name: 'Subhendu Adhikari',
  title: 'Data Engineer',
  tagline: 'Building reliable data pipelines, warehouses, and analytics platforms.',
  email: 'ssadhikari@gmail.com',
  github: 'https://github.com/Subhendu0802',
  linkedin: 'https://linkedin.com/in/subhendu0802',
  location: 'India',
  available: true,
} as const

export const about = [
  'I design and operate scalable data infrastructure — from ingestion and transformation to delivery for analytics and ML.',
  'I care about data quality, observability, and cost-efficient architectures on cloud and modern stack tools.',
  'Currently open to data engineering roles and consulting on pipeline modernization.',
]

export const skills = [
  {
    category: 'Languages & Query',
    items: ['Python', 'SQL', 'PySpark'],
  },
  {
    category: 'Data Platforms',
    items: ['Apache Spark', 'Airflow'],
  },
  {
    category: 'Storage & Warehouses',
    items: ['Redshift', 'PostgreSQL'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS', 'Docker', 'CI/CD'],
  },
]

export type Project = {
  title: string
  description: string
  stack: string[]
  highlights: string[]
  link?: string
}

export const projects: Project[] = [
  {
    title: 'Real-time Analytics Pipeline',
    description:
      'Event streaming platform ingesting millions of events daily with sub-minute latency to dashboards.',
    stack: ['Kafka', 'Spark Structured Streaming', 'Airflow', 'Snowflake'],
    highlights: [
      'Reduced pipeline latency from 45 min to under 3 min',
      'Implemented data quality checks with Great Expectations',
      'Cut warehouse compute costs by 30% via partitioning strategy',
    ],
    link: '#',
  },
  {
    title: 'Lakehouse Migration',
    description:
      'Migrated legacy ETL jobs to a medallion architecture on Delta Lake with dbt transformations.',
    stack: ['Databricks', 'Delta Lake', 'dbt', 'AWS S3'],
    highlights: [
      'Consolidated 120+ batch jobs into 40 modular dbt models',
      'Enabled incremental loads and schema evolution',
      'Built lineage documentation for stakeholders',
    ],
    link: '#',
  },
  {
    title: 'Data Observability Platform',
    description:
      'Monitoring layer for pipeline SLAs, freshness alerts, and anomaly detection on key metrics.',
    stack: ['Python', 'Airflow', 'Prometheus', 'Grafana', 'Slack'],
    highlights: [
      'Automated freshness alerts across 200+ tables',
      'Dashboard for on-call engineers with run history',
      'Integrated with incident response workflows',
    ],
    link: '#',
  },
]

export type Experience = {
  role: string
  company: string
  period: string
  summary: string
  bullets: string[]
}

export const experience: Experience[] = [
  {
    role: 'Data Engineer',
    company: 'TATA Consultancy Services',
    period: '2024 — Present',
    summary: 'Owned batch and streaming pipelines for product and finance analytics.',
    bullets: [
      'Built Airflow DAGs orchestrating 50+ daily ETL workflows',
      'Designed star-schema models in Snowflake for self-serve BI',
      'Partnered with analysts to define SLAs and data contracts',
    ],
  },
  // {
  //   role: 'Analytics Engineer',
  //   company: 'Previous Company',
  //   period: '2021 — 2023',
  //   summary: 'Transformed raw data into trusted datasets for reporting and experimentation.',
  //   bullets: [
  //     'Introduced dbt testing and documentation standards',
  //     'Optimized SQL queries reducing warehouse spend by 25%',
  //     'Mentored junior analysts on SQL and data modeling',
  //   ],
  // },
]

export const stats = [
  { value: '2+', label: 'Years in data' },
  { value: '50+', label: 'Pipelines built' },
  { value: '99.9%', label: 'Pipeline uptime target' },
] as const

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const
