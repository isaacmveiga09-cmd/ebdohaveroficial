import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { Brasao } from "@/components/Brasao";
import { RobloxLogin } from "@/components/RobloxLogin";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "EB do Haver — Exército Brasileiro" },
    { name: "description", content: "Portal militar do EB do Haver. Acesso com Roblox e patentes oficiais do grupo 583104645." },
    { property: "og:title", content: "EB do Haver — Exército Brasileiro" },
    { property: "og:description", content: "Portal militar com acesso Roblox e conexão Discord." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});
function Index() {
  return <main>
    <section className="relative overflow-hidden border-b border-border">
      <div className="mx-auto flex min-h-[calc(100svh-10rem)] max-w-6xl flex-col justify-center px-5 py-12 sm:px-8">
        <div className="relative z-10">
          <div className="mb-7 flex items-center gap-3"><span className="h-px w-10 bg-primary" /><p className="text-xs font-semibold uppercase text-primary">Exército Brasileiro</p></div>
          <h1 className="max-w-3xl font-display text-5xl font-bold uppercase leading-[1.05] sm:text-7xl lg:text-8xl">Exército Brasileiro<br /><span className="text-primary">do Haver</span></h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">Braço forte. Mão amiga.</p>
          <div className="mt-8"><RobloxLogin /></div>
          <Button asChild variant="link" className="mt-4 px-0 text-muted-foreground"><a href="https://www.roblox.com/communities/583104645" target="_blank" rel="noreferrer">Grupo oficial no Roblox <ExternalLink className="size-3" /></a></Button>
        </div>
        <Brasao className="pointer-events-none absolute right-5 top-16 h-80 w-auto opacity-[0.08] sm:right-16 sm:top-10 sm:h-[30rem] lg:opacity-20" />
      </div>
    </section>
    <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-muted-foreground sm:px-8"><span>EB DO HAVER · EXÉRCITO BRASILEIRO</span><span>HONRA · DISCIPLINA · LEALDADE</span></footer>
  </main>;
}
