import { Logo } from '@/components/brand/Logo';
import { sanityFetch } from '@/sanity/lib/live';
import { homepageProbeQuery } from '@/sanity/queries';

export const revalidate = 60;

export default async function HomePage() {
  const { data } = await sanityFetch({ query: homepageProbeQuery });
  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--color-bg)',
        color: 'var(--color-fg)',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '128px 24px',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-inter), system-ui, sans-serif',
            fontSize: 'var(--text-eyebrow)',
            fontWeight: 600,
            letterSpacing: 'var(--tracking-brand)',
            textTransform: 'uppercase',
            color: 'var(--color-primary)',
            marginBottom: '16px',
          }}
        >
          ENTERPRISE TECHNOLOGY
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-satoshi), sans-serif',
            fontSize: 'clamp(2.75rem, 6vw, 4.75rem)',
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
            color: 'var(--color-fg)',
            marginBottom: '24px',
          }}
        >
          SYSTEMS BUILT TO
          <br />
          PRODUCTION STANDARDS
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-inter), system-ui, sans-serif',
            fontSize: 'var(--text-body-lg)',
            color: 'var(--color-fg-muted)',
            lineHeight: 1.7,
            maxWidth: '560px',
            marginBottom: '40px',
          }}
        >
          Enterprise software, AI/ML applications, and web platforms designed
          for the rigour a procurement audit expects.
        </p>
        <a
          href="/contact"
          style={{
            display: 'inline-block',
            backgroundColor: 'var(--color-primary)',
            color: 'var(--color-fg-inverse)',
            fontFamily: 'var(--font-satoshi), sans-serif',
            fontSize: 'var(--text-button)',
            fontWeight: 700,
            letterSpacing: 'var(--tracking-button)',
            textTransform: 'uppercase',
            textDecoration: 'none',
            padding: '16px 32px',
            borderRadius: '16px',
            minHeight: '44px',
          }}
        >
          START A PROJECT
        </a>
        <div style={{ marginTop: '96px' }}>
          <Logo variant="horizontal" height={32} />
        </div>
        {data && <></>}
      </div>
    </main>
  );
}
