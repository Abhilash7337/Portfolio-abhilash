import React from 'react';

const PROJECTS = [
  {
    title: 'Kaushalam — Government Skilling Platform',
    category: 'Enterprise SaaS · Full-Stack',
    status: 'In Production',
    description:
      'Built and maintained a large-scale government skilling platform at AlgoHire. Implemented placement request flows, candidate analytics dashboards, self-scheduling with Kafka, report exports via MinIO, and automated ETL workers. CI/CD with GitHub Actions, Docker, and AWS.',
    tags: ['React 19', 'Node.js', 'PostgreSQL', 'Drizzle ORM', 'Kafka', 'Docker', 'AWS', 'GitHub Actions'],
    links: [],
  },
  {
    title: 'Full-Stack AI Interviewer',
    category: 'AI Platform · Full-Stack',
    status: 'Completed',
    description:
      'An AI-powered technical interview platform that conducts structured interviews, dynamically generates domain-specific questions, evaluates candidate responses in real-time, and delivers detailed feedback reports with scoring.',
    tags: ['React', 'Node.js', 'Express.js', 'AI Engine', 'Real-Time Evaluation'],
    links: [],
  },
  {
    title: 'GameOn App',
    category: 'Mobile App · React Native',
    status: 'In Development',
    description:
      'A court booking application with dedicated admin and client modules. Features include real-time slot availability tracking, user authentication, booking management, and payment integration for sports facilities.',
    tags: ['React Native', 'Node.js', 'Express.js', 'WebSockets', 'Payment Gateway'],
    links: [],
  },
  {
    title: 'Wall Customization Platform',
    category: 'Enterprise · Full-Stack',
    status: 'Completed',
    description:
      'A full-stack interior design tool with intuitive drag-and-resize wall panel configuration. Built RESTful APIs and deployed on AWS EC2 with SQL and MongoDB. Included an admin dashboard for subscription management.',
    tags: ['React', 'Node.js', 'AWS EC2', 'SQL', 'MongoDB', 'REST APIs'],
    links: [],
  },
  {
    title: 'Campus Sticker Business',
    category: 'Entrepreneurship',
    status: 'Completed',
    description:
      'Conceptualised and launched a profitable campus-wide sticker business — managed custom product design, targeted marketing, sales operations, strategic pricing, and distribution across partnering institutions.',
    tags: ['Product Design', 'Marketing', 'Sales', 'Operations'],
    links: [],
  },
];

export default function Projects() {
  return (
    <div>
      <div className="page-title-block">
        <span className="page-title-kicker">Selected work</span>
        <h1 className="page-title-main">Projects</h1>
      </div>

      <div className="projects-list">
        {PROJECTS.map((project) => (
          <article key={project.title} className="project-row">
            <div className="project-row-body">
              <span className="cat">{project.category}</span>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="skill-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="skill-tag">{tag}</span>
                ))}
              </div>
            </div>
            <div className="project-status">{project.status}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
