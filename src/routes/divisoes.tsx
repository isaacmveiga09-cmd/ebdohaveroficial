import { createFileRoute } from "@tanstack/react-router";
import { PageHead } from "@/components/PageHead";

export const Route = createFileRoute("/divisoes")({
  head: () => ({ meta: [
    { title: "Divisões — EB do Haver" }, { name: "description", content: "Unidades especializadas do EB do Haver." },
    { property: "og:title", content: "Divisões — EB do Haver" }, { property: "og:description", content: "CIE, BPE, BFE e BAC." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: Divisoes,
});
const DIVS = [
  { sig: "CIE", name: "Inteligência", full: "Centro de Inteligência do Exército", d: "Coleta e análise de informações e contrainteligência para apoiar o comando." },
  { sig: "BPE", name: "Polícia do Exército", full: "Batalhão de Polícia do Exército", d: "Mantém a ordem e a disciplina dentro do EB e garante que as regras sejam cumpridas." },
  { sig: "BFE", name: "Forças Especiais", full: "Batalhão de Forças Especiais", d: "Tropa de elite para missões de alta complexidade, com seleção rigorosa." },
  { sig: "BAC", name: "Ações de Comandos", full: "Batalhão de Ações de Comandos", d: "Operações especiais de assalto e reconhecimento em pequenas equipes." },
];
function Divisoes() {
  return <main className="page">
    <PageHead eyebrow="Consulta" title="Divisões" lead="Unidades especializadas do EB. Cada uma tem seus próprios cargos e sua seleção." />
    <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3">
      {DIVS.map((v) => <article key={v.sig} className="chamfer flex flex-col gap-2.5 bg-card p-5" style={{ ["--c" as string]: "var(--primary)" }}>
        <span className="sig self-start">{v.sig}</span>
        <h3 className="font-display text-xl font-bold uppercase">{v.name}</h3>
        <div className="-mt-1 text-sm text-muted-foreground">{v.full}</div>
        <p className="text-muted-foreground">{v.d}</p>
      </article>)}
    </div>
  </main>;
}
