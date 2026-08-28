import React from 'react';
import './globals.css';

/**
 * Credential type representing a stored credential on the holder page.
 */
interface Credential {
  id: string;
  name: string;
  issuer: string;
  issuedAt: string;
}

/**
 * Inline SVG illustration for the empty state.
 * Uses only CSS custom properties (--accent and --border) so it adapts
 * to any theme without hardcoded colour values.
 */
const EmptyIllustration: React.FC = () => (
  <div className="empty-state__illustration" aria-hidden="true">
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background circle */}
      <circle cx="60" cy="60" r="50" fill="var(--border)" opacity="0.4" />

      {/* Shield / credential shape */}
      <path
        d="M60 24 L82 36 V60 C82 78 72 92 60 98 C48 92 38 78 38 60 V36 L60 24Z"
        fill="var(--accent)"
        opacity="0.15"
        stroke="var(--accent)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Plus icon inside shield */}
      <line
        x1="60" y1="46"
        x2="60" y2="74"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1="46" y1="60"
        x2="74" y2="60"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

/**
 * Holder page – displays the user's verifiable credentials.
 *
 * When no credentials are stored, a well-designed empty state is shown
 * to guide the user toward obtaining their first credential via /verify.
 */
export default async function HolderPage() {
  // TODO: Replace with real data fetching (e.g. API call or DB query)
  const credentials: Credential[] = [];

  if (credentials.length === 0) {
    return (
      <main style={{ padding: '1rem' }}>
        <div
          style={{
            backgroundColor: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: 12,
          }}
        >
          <section className="empty-state" role="region" aria-label="No credentials">
            <EmptyIllustration />

            <h2 className="empty-state__headline">No credentials yet</h2>

            <p className="empty-state__subtext">
              Get your first credential to start generating proofs.
            </p>

            <a href="/verify" className="empty-state__cta">
              Get a credential →
            </a>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main style={{ padding: '1rem' }}>
      <div
        style={{
          backgroundColor: 'var(--bg)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          padding: '1rem',
        }}
      >
        <h1 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text)', margin: '0 0 1rem' }}>
          My Credentials
        </h1>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {credentials.map((cred) => (
            <li
              key={cred.id}
              style={{
                padding: '0.75rem 1rem',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <strong style={{ color: 'var(--text)' }}>{cred.name}</strong>
              <span style={{ color: 'var(--text-secondary)', marginLeft: '0.5rem', fontSize: '0.8rem' }}>
                issued by {cred.issuer}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
