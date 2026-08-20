import React from 'react';
import resumePdf from '../assets/Abhilash  P Resume .pdf';

const EXPERIENCE = [
  {
    role: 'Full-Stack Developer Intern',
    company: 'AlgoHire',
    period: 'Jan 2026 – Jul 2026',
    location: 'Hyderabad, India',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Kafka', 'Docker', 'AWS', 'GitHub Actions'],
    bullets: [
      'Built scalable full-stack features and REST APIs for Kaushalam, a government skilling platform, using React 19, Node.js, and PostgreSQL with Drizzle ORM.',
      'Implemented Kafka consumers, background workers, and pg_cron jobs for distributed async processing, notifications, and automated analytics refresh.',
      'Maintained CI/CD pipelines with GitHub Actions, Docker, and AWS — participated in live production deployments.',
    ],
  },
  {
    role: 'Software Developer Intern',
    company: 'BizAcuity Solutions Pvt. Ltd.',
    period: 'Jun 2025 – Aug 2025',
    location: 'Hyderabad, India',
    tags: ['React', 'Node.js', 'AWS EC2', 'SQL', 'MongoDB'],
    bullets: [
      'Developed a full-stack wall customization platform with drag-and-resize functionality using React and Node.js.',
      'Built RESTful APIs and deployed end-to-end features on AWS EC2 with SQL and MongoDB.',
      'Designed an admin dashboard for managing user subscriptions and platform-wide operational settings.',
    ],
  },
];

const EDUCATION = [
  {
    institution: 'Mahindra University',
    degree: 'B.Tech in Computer Science and Engineering',
    period: 'Aug 2022 – Aug 2026',
    location: 'Hyderabad, India',
    grade: 'CGPA 6.77 / 10',
  },
  {
    institution: 'Sri Chaitanya College',
    degree: 'Intermediate (Class XII)',
    period: 'May 2020 – Apr 2022',
    location: 'Hyderabad, India',
    grade: '95.2%',
  },
];

const SKILLS = [
  { title: 'Languages',           skills: ['Java', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'] },
  { title: 'Frontend',            skills: ['React', 'React Native', 'Vite', 'TanStack Query', 'Tailwind CSS'] },
  { title: 'Backend',             skills: ['Node.js', 'Express.js', 'Spring Boot', 'REST APIs'] },
  { title: 'Databases',           skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Drizzle ORM'] },
  { title: 'Cloud & DevOps',      skills: ['AWS EC2', 'Docker', 'GitHub Actions', 'CI/CD', 'Linux'] },
  { title: 'Messaging',           skills: ['Apache Kafka', 'Background Workers', 'Redis', 'Cron Jobs'] },
  { title: 'Tools',               skills: ['Git', 'GitHub', 'System Design', 'Agile', 'Microservices'] },
];

export default function Resume() {
  return (
    <div>
      <div className="page-title-block">
        <span className="page-title-kicker">Career record</span>
        <h1 className="page-title-main">Résumé</h1>
      </div>

      {/* Experience */}
      <section className="resume-section" aria-labelledby="exp-heading">
        <span className="resume-section-label" id="exp-heading">Experience</span>

        {EXPERIENCE.map((job) => (
          <div className="resume-item" key={job.company}>
            <div className="resume-item-body">
              <h3>{job.role}</h3>
              <p className="subtitle">{job.company}</p>
              <ul>
                {job.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
              <div className="skill-tags">
                {job.tags.map((t) => <span key={t} className="skill-tag">{t}</span>)}
              </div>
            </div>
            <div className="resume-item-meta">
              <p className="period">{job.period}</p>
              <p className="location">{job.location}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Education */}
      <section className="resume-section" aria-labelledby="edu-heading">
        <span className="resume-section-label" id="edu-heading">Education</span>

        {EDUCATION.map((edu) => (
          <div className="resume-item" key={edu.institution}>
            <div className="resume-item-body">
              <h3>{edu.institution}</h3>
              <p className="subtitle">{edu.degree}</p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-fg-light)', marginTop: '0.25rem' }}>
                {edu.grade}
              </p>
            </div>
            <div className="resume-item-meta">
              <p className="period">{edu.period}</p>
              <p className="location">{edu.location}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Skills */}
      <section className="resume-section" aria-labelledby="skills-heading">
        <span className="resume-section-label" id="skills-heading">Skills</span>

        <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid var(--color-border)' }}>
          {SKILLS.map((group) => (
            <div
              key={group.title}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                alignItems: 'flex-start',
                padding: '1rem 0',
                borderBottom: '1px solid var(--color-border)',
              }}
            >
              <div style={{ width: '140px', flexShrink: 0 }}>
                <span className="skill-row-label" style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-2xs)',
                  letterSpacing: 'var(--tracking-label)',
                  textTransform: 'uppercase',
                  color: 'var(--color-fg-light)',
                }}>
                  {group.title}
                </span>
              </div>
              <div className="skill-tags" style={{ flex: 1 }}>
                {group.skills.map((s) => (
                  <span key={s} className="skill-tag">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Download CTA */}
      <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--color-border)' }}>
        <a
          href={resumePdf}
          download="Abhilash Podisetty Resume.pdf"
          className="button"
        >
          Download PDF
        </a>
      </div>
    </div>
  );
}
