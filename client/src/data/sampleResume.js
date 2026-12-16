/**
 * Synthetic, anonymised sample resume payload matching the Gemini responseSchema
 * so evaluators can test the portfolio generator in one click.
 */
export const SAMPLE_RESUME_DATA = {
  name: 'Alex Sharma',
  headline: 'Full Stack Software Engineer',
  about:
    'Full stack engineer specializing in building fast, accessible web applications with React, Node.js, and cloud-native APIs. Passionate about developer experience, clean system architecture, and turning complex workflows into intuitive products.',
  contact: {
    email: 'alex.sharma@example.dev',
    phone: '+91 98765 01234',
    location: 'Bengaluru, India',
    linkedin: 'https://linkedin.com/in/alex-sharma-dev',
    github: 'https://github.com/alexsharma-dev',
    website: 'https://alexsharma.example.dev',
  },
  skills: [
    {
      category: 'Frontend',
      items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vite'],
    },
    {
      category: 'Backend & APIs',
      items: ['Node.js', 'Express', 'Python', 'FastAPI', 'REST APIs', 'GraphQL'],
    },
    {
      category: 'Data & Cloud',
      items: ['PostgreSQL', 'Redis', 'Docker', 'GitHub Actions', 'AWS S3'],
    },
  ],
  experience: [
    {
      role: 'Software Development Engineer',
      company: 'NovaStack Labs',
      duration: 'Jun 2024 – Present',
      location: 'Bengaluru, India',
      highlights: [
        'Architected a real-time analytics dashboard in React and Node.js serving 40K+ monthly active users with sub-150ms API latency.',
        'Reduced CI/CD deployment times by 42% by containerizing backend services with Docker and optimizing GitHub Actions caching.',
        'Designed schema-validated REST endpoints with automated integration tests, cutting production regressions by 35%.',
      ],
    },
    {
      role: 'Full Stack Engineering Intern',
      company: 'PulseGrid Technologies',
      duration: 'Jan 2024 – May 2024',
      location: 'Remote',
      highlights: [
        'Built reusable UI component primitives with Tailwind CSS and accessible keyboard navigation across 12 dashboard views.',
        'Implemented Redis rate-limiting and structured error middleware for public webhook ingestion endpoints.',
      ],
    },
  ],
  projects: [
    {
      title: 'Analytics Dashboard',
      description:
        'Multi-tenant product telemetry workspace featuring live query filtering, CSV exports, and role-scoped metric views.',
      techStack: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
      liveUrl: 'https://analytics-demo.example.dev',
      repoUrl: 'https://github.com/alexsharma-dev/analytics-dashboard',
    },
    {
      title: 'Career Platform',
      description:
        'Campus recruitment portal connecting students with engineering assessments, automated submission checks, and structured feedback.',
      techStack: ['Next.js', 'Express', 'Python', 'Docker'],
      liveUrl: null,
      repoUrl: 'https://github.com/alexsharma-dev/career-platform',
    },
    {
      title: 'DocuFlow CLI',
      description:
        'Zero-config documentation generator that turns OpenAPI specs and markdown comments into searchable static sites.',
      techStack: ['TypeScript', 'Node.js', 'Vite'],
      liveUrl: 'https://docuflow.example.dev',
      repoUrl: 'https://github.com/alexsharma-dev/docuflow-cli',
    },
  ],
  education: [
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'National Institute of Technology, Karnataka',
      duration: '2020 – 2024',
      score: 'CGPA: 8.94 / 10',
    },
  ],
  certifications: [
    {
      title: 'AWS Certified Developer – Associate',
      issuer: 'Amazon Web Services',
      date: '2025',
    },
    {
      title: 'Google Cloud Digital Leader',
      issuer: 'Google Cloud',
      date: '2024',
    },
  ],
  achievements: [
    'Winner, Smart India Hackathon 2023 — Software Edition (1st out of 180+ teams)',
    'Top 1% finalist in National Coding League 2024 among 12,000+ participants',
    'Maintainer of open-source Tailwind UI accessibility presets (1.2k+ GitHub stars)',
  ],
};
