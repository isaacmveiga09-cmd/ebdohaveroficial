import { createFileRoute } from "@tanstack/react-router";
import { PageHead } from "@/components/PageHead";

export const Route = createFileRoute("/cdp")({
  head: () => ({ meta: [
    { title: "CDP e treinos — EB do Haver" }, { name: "description", content: "Como funciona o CDP e os treinos de promoção do EB do Haver." },
    { property: "og:title", content: "CDP e treinos — EB do Haver" }, { property: "og:description", content: "Tempo de espera entre promoções e tipos de treino." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: Cdp,
});
const RULES = [["Promoção por treino", "só depois do CDP acabar"], ["Instrutores", "sobem 1 rank por vez"], ["Espera padrão", "30 min"]];
const TRAINS = [
  ["TPG · Treino de Praças e Graduados", "[REC] Recruta → [CT] Cadete"],
  ["AM · Curso da AM", "[CT] Cadete → [ASP] Aspirante a Oficial"],
  ["TO · Treino de Oficiais", "[ASP] Aspirante a Oficial → [TEN-CEL] Tenente Coronel"],
  ["EPC · Curso de Coronel", "[TEN-CEL] Tenente Coronel → [CEL] Coronel"],
  ["APG · Promoção dos Generais", "[CEL] Coronel → [GEN-EX] General de Exército"],
  ["CPE · Curso dos Elites", "[GEN-EX] General de Exército → [ER] Elite Real"],
];
function Cdp() {
  return <main className="page">
    <PageHead eyebrow="Promoções" title="CDP e treinos" lead="CDP é o tempo de espera entre uma promoção e a próxima. Ele começa a contar quando você chega na patente." />
    <section className="chamfer bg-card p-5">
      <h2 className="mb-3 font-display text-xl font-bold uppercase">Como funciona</h2>
      <ul>{RULES.map(([k, v]) => <li key={k} className="flex flex-wrap justify-between gap-4 border-t border-border py-3 first:border-t-0 first:pt-0"><span className="text-muted-foreground">{k}</span><span className="font-display font-semibold">{v}</span></li>)}</ul>
    </section>
    <section className="chamfer bg-card p-5">
      <h2 className="font-display text-xl font-bold uppercase">Tipos de treino</h2>
      <p className="mb-3.5 text-muted-foreground">Cada treino promove um intervalo de patentes.</p>
      <ul className="grid gap-2">{TRAINS.map(([n, p]) => <li key={n} className="flex flex-col gap-1 bg-muted px-4 py-3.5"><b className="font-display tracking-wide">{n}</b><span className="text-sm text-muted-foreground">{p}</span></li>)}</ul>
    </section>
  </main>;
}
