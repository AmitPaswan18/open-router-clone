import Link from 'next/link';

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        background: 'radial-gradient(ellipse at top, #1a0a2e 0%, #0a0a0f 60%)',
      }}
    >
      {/* Badge */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.35rem 1rem',
          borderRadius: '9999px',
          border: '1px solid rgba(124, 58, 237, 0.3)',
          background: 'rgba(124, 58, 237, 0.1)',
          color: '#a78bfa',
          fontSize: '0.8rem',
          fontWeight: 600,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          marginBottom: '2rem',
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#7c3aed',
            boxShadow: '0 0 8px #7c3aed',
            animation: 'pulse 2s infinite',
          }}
        />
        Open Source AI Gateway
      </div>

      {/* Hero heading */}
      <h1
        style={{
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          fontWeight: 800,
          lineHeight: 1.1,
          textAlign: 'center',
          maxWidth: '12ch',
          background: 'linear-gradient(135deg, #fff 30%, #a78bfa 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '1.5rem',
        }}
      >
        The AI Model Gateway
      </h1>

      <p
        style={{
          fontSize: '1.15rem',
          color: '#9ca3af',
          maxWidth: '540px',
          textAlign: 'center',
          marginBottom: '3rem',
          lineHeight: 1.7,
        }}
      >
        Access 200+ AI models — GPT-4, Claude, Gemini, Llama — through a single, unified API.
        Route smarter. Pay less. Ship faster.
      </p>

      {/* CTA buttons */}
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link
          href="/models"
          style={{
            padding: '0.8rem 2rem',
            borderRadius: '0.6rem',
            background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
            color: '#fff',
            fontWeight: 600,
            fontSize: '1rem',
            boxShadow: '0 0 30px rgba(124, 58, 237, 0.4)',
            transition: 'all 0.2s',
          }}
        >
          Browse Models →
        </Link>
        <Link
          href="/docs"
          style={{
            padding: '0.8rem 2rem',
            borderRadius: '0.6rem',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#d1d5db',
            fontWeight: 600,
            fontSize: '1rem',
            background: 'rgba(255,255,255,0.04)',
            transition: 'all 0.2s',
          }}
        >
          Read Docs
        </Link>
      </div>

      {/* Stats row */}
      <div
        style={{
          display: 'flex',
          gap: '3rem',
          marginTop: '5rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {[
          { value: '200+', label: 'AI Models' },
          { value: '10ms', label: 'Avg. Latency' },
          { value: '99.9%', label: 'Uptime' },
        ].map(({ value, label }) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div
              style={{
                fontSize: '2rem',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #fff, #a78bfa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {value}
            </div>
            <div style={{ color: '#6b7280', fontSize: '0.9rem', marginTop: '0.25rem' }}>{label}</div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </main>
  );
}
