import React from 'react';
import { Link } from 'react-router-dom';
import profilePhoto from '../assets/abhilash Profile.png';

export default function About() {
  return (
    <div>
      <div className="about-grid">
        {/* Text block */}
        <div className="about-body">
          <span className="role-badge">Full-Stack Developer</span>
          <h1>About Me</h1>

          <p style={{ marginTop: '1.5rem' }}>
            I'm Abhilash Podisetty, a Computer Science student at Mahindra University, Hyderabad,
            graduating in August 2026. I build full-stack systems — the kind that have to hold up
            under real traffic, distributed workers, and production pressure.
          </p>

          <p>
            At <a href="https://algohire.in" target="_blank" rel="noopener noreferrer">AlgoHire</a>,
            I've been working on <strong>Kaushalam</strong>, a government skilling platform, since
            January 2026. My work spans React frontends, Node.js APIs, PostgreSQL schemas,
            Kafka consumers, background workers, cron automation, and GitHub Actions CI/CD pipelines.
          </p>

          <p>
            Before that, I interned at BizAcuity Solutions where I built a full-stack wall
            customization platform with drag-and-resize functionality, RESTful APIs on AWS EC2,
            and an admin dashboard for subscription management.
          </p>

          <span className="about-section-label">What I'm focused on</span>

          <p>
            Distributed systems, async processing, and the unglamorous but critical work of making
            software reliable in production. I care about clean architecture, meaningful tests,
            and deployment pipelines that don't wake anyone up at 3 a.m.
          </p>

          <p>
            I'm also building <strong>GameOn</strong> — a React Native court-booking app with
            real-time slot management and payment integration — in my spare time.
          </p>

          <span className="about-section-label">Background</span>

          <p>
            B.Tech in Computer Science and Engineering at Mahindra University (CGPA 6.77/10).
            Before that, Intermediate at Sri Chaitanya College with 95.2%.
          </p>

          <p>
            Outside code: I've run a campus sticker business — designed the products, handled
            marketing, managed distribution across partner institutions. That taught me more
            about shipping and customer feedback than any classroom did.
          </p>

          <div style={{ marginTop: '2rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link to="/resume" className="button">View Resume</Link>
            <Link to="/contact" className="button button-secondary">Get in touch</Link>
          </div>
        </div>

        {/* Portrait */}
        <div className="about-portrait">
          <img src={profilePhoto} alt="Abhilash Podisetty" />
        </div>
      </div>
    </div>
  );
}
