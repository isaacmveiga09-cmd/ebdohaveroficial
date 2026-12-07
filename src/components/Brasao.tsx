export function Brasao({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 220" className={className} role="img" aria-label="Brasão do EB do Haver">
      <path d="M100 8 186 38v62c0 52-36 88-86 112C50 188 14 152 14 100V38z" fill="var(--olive)" stroke="var(--gold)" strokeWidth="6" />
      <path d="M100 26 170 50v50c0 42-29 72-70 92-41-20-70-50-70-92V50z" fill="none" stroke="var(--gold)" strokeWidth="2" opacity="0.6" />
      <path d="m100 52 11 25 27 2.4-20.5 17.8 6.2 26.6L100 110l-23.7 13.8 6.2-26.6L62 79.4l27-2.4z" fill="var(--gold)" />
      <path d="M58 150q42 22 84 0" stroke="var(--gold)" strokeWidth="4" fill="none" />
      <text x="100" y="176" textAnchor="middle" fill="var(--gold)" fontFamily="Oswald, sans-serif" fontSize="16" letterSpacing="3">EB DO HAVER</text>
    </svg>
  );
}
