export function PageHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return <div>
    <span className="font-display text-xs uppercase tracking-[0.16em] text-muted-foreground">{eyebrow}</span>
    <h1 className="font-display text-[clamp(1.9rem,7vw,2.6rem)] font-bold uppercase leading-tight">{title}</h1>
    <div className="rule-bar my-5" />
    <p className="max-w-[52ch] text-muted-foreground">{lead}</p>
  </div>;
}
