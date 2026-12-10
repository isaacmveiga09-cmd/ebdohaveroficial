import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { getHierarchy } from "@/lib/hierarchy.functions";
import { groupRoles } from "@/lib/hierarchy";
import { PageHead } from "@/components/PageHead";

export const Route = createFileRoute("/hierarquia")({
  head: () => ({ meta: [
    { title: "Hierarquia — EB do Haver" }, { name: "description", content: "Patentes do EB do Haver, lidas direto do grupo Roblox." },
    { property: "og:title", content: "Hierarquia — EB do Haver" }, { property: "og:description", content: "Patentes oficiais do grupo Roblox." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: Hierarquia,
});
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
function Hierarquia() {
  const fetchRoles = useServerFn(getHierarchy);
  const { data, isLoading } = useQuery({ queryKey: ["hierarchy"], queryFn: () => fetchRoles(), staleTime: 5 * 60_000 });
  const [q, setQ] = useState("");
  const t = norm(q.trim());
  const groups = groupRoles(data?.roles ?? []).map((g) => ({ ...g, roles: g.roles.filter((r) => !t || norm(`${r.tag} ${r.title}`).includes(t)) })).filter((g) => g.roles.length);
  return <main className="page">
    <PageHead eyebrow="Consulta" title="Hierarquia" lead="Da maior patente para a menor, direto do grupo Roblox." />
    <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar patente ou sigla" aria-label="Buscar patente" className="w-full border border-border bg-card px-4 py-3.5 text-foreground placeholder:text-muted-foreground" />
    {isLoading && <p className="py-6 text-center text-muted-foreground">Carregando patentes…</p>}
    {data?.error && <p role="alert" className="py-6 text-center text-muted-foreground">Não foi possível consultar o grupo Roblox agora.</p>}
    <div className="flex flex-col gap-6">
      {groups.map((g) => <section key={g.name} className="flex flex-col gap-2.5">
        <h2 className="flex items-center gap-2.5 font-display text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground after:h-px after:flex-1 after:bg-border">{g.name}</h2>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-2">
          {g.roles.map((r) => <li key={r.id} className="flex min-w-0 items-center gap-3 bg-card px-3.5 py-3" style={{ ["--c" as string]: g.color }}>
            {r.tag && <span className="sig">{r.tag}</span>}<span className="min-w-0 break-words">{r.title}</span>
          </li>)}
        </ul>
      </section>)}
    </div>
    {data && !data.error && !groups.length && <p className="py-6 text-center text-muted-foreground">Nenhuma patente encontrada.</p>}
  </main>;
}
