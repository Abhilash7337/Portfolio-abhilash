import React from 'react';
import { Link } from 'react-router-dom';
import profilePhoto from '../assets/abhilash Profile.png';

const PROJECTS = [
  {
    id: 'gameon',
    category: 'Mobile App · React Native',
    title: 'GameOn App',
    description:
      'A court booking application with real-time slot management, user authentication, and payment integration for sports facilities.',
    status: 'In Development',
  },
  {
    id: 'ai-interviewer',
    category: 'AI Platform · Full-Stack',
    title: 'Full-Stack AI Interviewer',
    description:
      'An AI-powered technical interview platform that dynamically generates domain questions, evaluates responses, and delivers scored feedback reports.',
    status: 'Completed',
  },
  {
    id: 'kaushalam',
    category: 'Enterprise SaaS · Full-Stack',
    title: 'Kaushalam Platform',
    description:
      'Government skilling platform built at AlgoHire — features Kafka workers, distributed scheduling, analytics dashboards, and CI/CD automation.',
    status: 'In Production',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-bg" aria-hidden="true" />

        <div className="hero-grid">
          {/* Left: text */}
          <div className="hero-primary">
            <h1 className="hero-title">
              <span className="hero-name" id="hero-title">
                Abhilash<br />Podisetty
              </span>
            </h1>

            <p className="hero-tagline">
              Full-Stack Developer. Built production systems at{' '}
              <a
                href="https://algohire.in"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-highlight"
              >
                AlgoHire
              </a>
              {' '}with React, Node.js, Kafka, and PostgreSQL. Ready for what's next.
            </p>

            <div className="hero-cta">
              <Link to="/resume" className="button">View Resume</Link>
              <a
                href="https://github.com/Abhilash7337"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-resume-link"
              >
                GitHub →
              </a>
            </div>
          </div>

          {/* Right: portrait */}
          <div className="hero-portrait">
            <img src={profilePhoto} alt="Abhilash Podisetty" />
          </div>
        </div>
      </section>

      {/* Latest Projects */}
      <section className="home-projects" aria-labelledby="home-projects-title">
        <div className="home-projects-header">
          <div>
            <span className="home-section-kicker">Selected work</span>
            <h2 id="home-projects-title">Featured projects</h2>
          </div>
          <Link to="/projects" className="home-projects-all">View all</Link>
        </div>

        <div className="home-projects-list">
          {PROJECTS.map((p) => (
            <Link key={p.id} to="/projects" className="home-project-item">
              <span className="home-project-meta">{p.category}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
