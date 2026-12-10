import { createFileRoute, Link } from "@tanstack/react-router";
import { RobloxLogin } from "@/components/RobloxLogin";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "EB do Haver — Exército Brasileiro no Roblox" },
    { name: "description", content: "Hierarquia, divisões, CDP e sua patente no grupo Roblox do EB do Haver." },
    { property: "og:title", content: "EB do Haver — Exército Brasileiro no Roblox" },
    { property: "og:description", content: "Portal militar com acesso Roblox." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});
const TILES = [
  { to: "/hierarquia", t: "Hierarquia", d: "Todas as patentes do grupo, de Recruta a Fundador." },
  { to: "/divisoes", t: "Divisões", d: "CIE, BPE, BFE e BAC." },
  { to: "/cdp", t: "CDP e treinos", d: "Espera padrão de 30 minutos entre promoções." },
] as const;
function Index() {
  return <main className="page">
    <div className="flex flex-col gap-3 pt-2">
      <span className="font-display text-xs uppercase tracking-[0.16em] text-muted-foreground">Exército Brasileiro no Roblox</span>
      <h1 className="font-display text-[clamp(2.6rem,13vw,4.4rem)] font-bold uppercase leading-[0.95] tracking-wide">EB DO<br />HAVER</h1>
      <div className="font-display text-lg tracking-wider text-primary">Braço forte, mão amiga.</div>
      <p className="max-w-[52ch] text-muted-foreground">Consulte a hierarquia e as divisões, entenda o CDP e acompanhe sua patente no grupo.</p>
    </div>
    <section className="chamfer flex flex-col gap-3.5 bg-card p-5">
      <div><h2 className="font-display text-xl font-bold uppercase">Entrar no portal</h2><p className="text-muted-foreground">Conecte sua conta Roblox. Sem e-mail e sem senha.</p></div>
      <RobloxLogin />
    </section>
    <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3">
      {TILES.map((x) => <Link key={x.to} to={x.to} className="chamfer flex flex-col gap-1.5 bg-card px-5 py-4 hover:bg-muted">
        <b className="font-display text-lg uppercase tracking-wide">{x.t}</b><span className="text-sm text-muted-foreground">{x.d}</span>
      </Link>)}
    </div>
  </main>;
}
