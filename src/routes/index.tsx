import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield, Users, Link2 } from "lucide-react";
import { Brasao } from "@/components/Brasao";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EB do Haver — Exército Brasileiro" },
      { name: "description", content: "Portal oficial do EB do Haver: cadastro, perfil militar e patentes sincronizadas com o Roblox." },
      { property: "og:title", content: "EB do Haver — Exército Brasileiro" },
      { property: "og:description", content: "Portal oficial do EB do Haver." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const items = [
  { icon: Shield, t: "Perfil militar", d: "Nome de guerra, patente, divisão e cargo em um só lugar." },
  { icon: Link2, t: "Roblox e Discord", d: "Vincule suas contas com verificação segura." },
  { icon: Users, t: "Patentes oficiais", d: "Sincronizadas diretamente com o grupo Roblox do EB." },
];

function Index() {
  return (
    <main>
      <section className="bg-hero border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center md:py-28">
          <Brasao className="h-44 w-auto drop-shadow-2xl md:h-60 md:w-auto" />
          <p className="mt-8 text-xs uppercase tracking-[0.4em] text-muted-foreground">Exército Brasileiro</p>
          <h1 className="mt-2 font-display text-5xl font-bold tracking-widest text-gold md:text-7xl">EB DO HAVER</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">Braço forte, mão amiga. Portal institucional para registro e gestão dos militares.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg"><Link to="/auth">Alistar-se / Entrar</Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/perfil">Meu perfil</Link></Button>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-14 md:grid-cols-3">
        {items.map(({ icon: I, t, d }) => (
          <div key={t} className="rounded-md border border-border bg-card p-6">
            <I className="h-6 w-6 text-gold" />
            <h2 className="mt-3 font-display text-xl tracking-wide">{t}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
