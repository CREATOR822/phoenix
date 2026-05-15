import { Logo } from '@/components/brand/Logo';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header
        className="fixed top-0 z-50 w-full border-b"
        style={{
          borderColor: 'var(--color-border)',
          backgroundColor: 'var(--color-bg-elevated)',
          padding: '16px 24px',
        }}
      >
        <Logo variant="horizontal" height={28} />
      </header>
      <div style={{ paddingTop: '64px' }}>{children}</div>
      <footer
        style={{
          borderTop: '1px solid var(--color-border)',
          padding: '48px 24px',
          color: 'var(--color-fg-subtle)',
          fontSize: 'var(--text-body-sm)',
        }}
      >
        <p>Phoenix Tech IT Solutions</p>
      </footer>
    </>
  );
}
