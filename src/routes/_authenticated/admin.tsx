import { createFileRoute, redirect } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { adminSyncAll } from "@/lib/roblox.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Painel administrativo — EB do Haver" }, { name: "description", content: "Gerenciamento autorizado dos militares do EB do Haver." }, { property: "og:title", content: "Painel administrativo — EB do Haver" }, { property: "og:description", content: "Gerenciamento autorizado dos militares." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  beforeLoad: async ({ context }) => {
    const { data } = await supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (!data) throw redirect({ to: "/perfil" });
  },
  component: Admin,
});

type Row = { id: string; war_name: string; email: string | null; rank: string | null; division: string | null; position: string | null; roblox_username: string | null; discord_username: string | null };

function AdminRow({ r }: { r: Row }) {
  const qc = useQueryClient();
  const [division, setDivision] = useState(r.division ?? "");
  const [position, setPosition] = useState(r.position ?? "");
  const save = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("profiles").update({ division: division || null, position: position || null }).eq("id", r.id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Salvo"); qc.invalidateQueries({ queryKey: ["admin-profiles"] }); },
    onError: () => toast.error("Erro ao salvar"),
  });
  return (
    <div className="grid gap-3 rounded-md border border-border bg-card p-4 md:grid-cols-[1.3fr_1fr_1fr_1fr_auto] md:items-center">
      <div className="min-w-0">
        <p className="truncate font-display text-lg">{r.war_name || "—"}</p>
        <p className="truncate text-xs text-muted-foreground">{r.email} · Roblox: {r.roblox_username ?? "—"} · Discord: {r.discord_username ?? "—"}</p>
      </div>
      <p className="text-sm"><span className="text-muted-foreground md:hidden">Patente: </span>{r.rank ?? "—"}</p>
      <Input aria-label="Divisão" placeholder="Divisão" value={division} onChange={(e) => setDivision(e.target.value)} />
      <Input aria-label="Cargo" placeholder="Cargo" value={position} onChange={(e) => setPosition(e.target.value)} />
      <Button size="sm" onClick={() => save.mutate()} disabled={save.isPending}>Salvar</Button>
    </div>
  );
}

function Admin() {
  const qc = useQueryClient();
  const [q, setQ] = useState("");
  const { data } = useQuery({
    queryKey: ["admin-profiles"],
    queryFn: async () => (await supabase.from("profiles").select("id,war_name,email,rank,division,position,roblox_username,discord_username").order("rank_number", { ascending: false, nullsFirst: false })).data ?? [],
  });
  const syncAll = useServerFn(adminSyncAll);
  const mSync = useMutation({ mutationFn: () => syncAll(), onSuccess: (r) => { toast.success(`${r.synced} patentes sincronizadas`); qc.invalidateQueries({ queryKey: ["admin-profiles"] }); }, onError: () => toast.error("Falha na sincronização") });
  const rows = (data ?? []).filter((r) => `${r.war_name} ${r.email} ${r.roblox_username}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Comando</p>
          <h1 className="font-display text-4xl text-gold">Painel administrativo</h1>
        </div>
        <Button onClick={() => mSync.mutate()} disabled={mSync.isPending}>Sincronizar patentes do Roblox</Button>
      </div>
      <Input placeholder="Buscar militar…" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="space-y-2">
        {rows.map((r) => <AdminRow key={r.id} r={r} />)}
        {rows.length === 0 && <p className="text-center text-muted-foreground">Nenhum militar cadastrado.</p>}
      </div>
    </main>
  );
}
