import React from 'react';

const LINKS = [
  { label: 'Email',    href: 'mailto:abhilashpodisetty0705@gmail.com', display: 'abhilashpodisetty0705@gmail.com' },
  { label: 'GitHub',   href: 'https://github.com/Abhilash7337',        display: 'github.com/Abhilash7337'         },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abhilash-podisetty-a7069b278/', display: 'linkedin.com/in/abhilash-podisetty' },
  { label: 'Location', href: null,                                      display: 'Hyderabad, India'                },
];

export default function Contact() {
  return (
    <div>
      <div className="page-title-block">
        <span className="page-title-kicker">Get in touch</span>
        <h1 className="page-title-main">Contact</h1>
      </div>

      <div className="contact-layout">
        <div className="contact-intro">
          <p>
            I'm currently open to new opportunities — full-time roles, freelance projects,
            or interesting collaborations. If you're building something meaningful, let's talk.
          </p>
          <p>
            The fastest way to reach me is email. I typically respond within a day.
          </p>

          <div className="contact-links">
            {LINKS.map(({ label, href, display }) => (
              <div key={label} className="contact-link-row">
                <span className="contact-link-label">{label}</span>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                    className="contact-link-value"
                  >
                    {display}
                  </a>
                ) : (
                  <span className="contact-link-value" style={{ color: 'var(--color-fg-light)', cursor: 'default' }}>
                    {display}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right column: availability note */}
        <div>
          <div style={{
            padding: '1.5rem',
            border: '1px solid var(--color-border)',
            background: 'var(--color-surface-subtle)',
          }}>
            <span style={{
              display: 'block',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-2xs)',
              letterSpacing: 'var(--tracking-label)',
              textTransform: 'uppercase',
              color: 'var(--color-fg-light)',
              marginBottom: '0.75rem',
            }}>
              Status
            </span>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-md)',
              fontWeight: 700,
              color: 'var(--color-fg-bold)',
              marginBottom: '0.5rem',
            }}>
              Available for opportunities
            </p>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-sm)',
              color: 'var(--color-fg-light)',
              lineHeight: 'var(--leading-snug)',
            }}>
              Graduating August 2026 from Mahindra University. Currently interning at AlgoHire.
              Open to full-time roles starting late 2026.
            </p>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <span style={{
              display: 'block',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-2xs)',
              letterSpacing: 'var(--tracking-label)',
              textTransform: 'uppercase',
              color: 'var(--color-fg-light)',
              marginBottom: '0.75rem',
              paddingBottom: '0.5rem',
              borderBottom: '1px solid var(--color-border)',
            }}>
              Interests
            </span>
            {[
              'Full-stack engineering',
              'Distributed systems',
              'Developer tooling',
              'Open-source infrastructure',
            ].map((item) => (
              <div key={item} style={{
                padding: '0.6rem 0',
                borderBottom: '1px solid var(--color-border)',
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                color: 'var(--color-fg)',
              }}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
