import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { startRobloxLink, verifyRobloxLink, syncMyRank } from "@/lib/roblox.functions";
import { startDiscordLink } from "@/lib/discord.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/_authenticated/perfil")({
  head: () => ({ meta: [{ title: "Meu perfil — EB do Haver" }, { name: "robots", content: "noindex" }] }),
  component: Perfil,
});

function Field({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div className="rounded-md border border-border bg-muted/40 p-4">
      <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-lg">{value || "—"}</p>
    </div>
  );
}

function Perfil() {
  const { userId } = Route.useRouteContext();
  const qc = useQueryClient();
  const { data: p } = useQuery({
    queryKey: ["profile", userId],
    queryFn: async () => (await supabase.from("profiles").select("*").eq("id", userId).single()).data,
  });
  const [username, setUsername] = useState("");
  const [code, setCode] = useState<string | null>(null);
  const startR = useServerFn(startRobloxLink), verifyR = useServerFn(verifyRobloxLink), sync = useServerFn(syncMyRank), startD = useServerFn(startDiscordLink);
  const refresh = () => qc.invalidateQueries({ queryKey: ["profile", userId] });

  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("discord");
    if (s === "ok") toast.success("Discord vinculado");
    else if (s === "duplicado") toast.error("Esta conta Discord já está vinculada a outro militar");
    else if (s) toast.error("Não foi possível vincular o Discord");
  }, []);

  const mStart = useMutation({ mutationFn: () => startR({ data: { username } }), onSuccess: (r) => ("error" in r ? toast.error(r.error) : setCode(r.code ?? null)) });
  const mVerify = useMutation({ mutationFn: () => verifyR(), onSuccess: (r) => { if ("error" in r) toast.error(r.error); else { toast.success("Roblox vinculado"); setCode(null); refresh(); } } });
  const mSync = useMutation({ mutationFn: () => sync(), onSuccess: (r) => { if ("error" in r) toast.error(r.error); else { toast.success("Patente atualizada"); refresh(); } } });
  const mDiscord = useMutation({ mutationFn: () => startD({ data: { origin: window.location.origin } }), onSuccess: (r) => ("url" in r && r.url ? (window.location.href = r.url) : toast.error("error" in r ? r.error : "Erro")) });

  if (!p) return <main className="p-8 text-center text-muted-foreground">Carregando…</main>;
  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-10">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Ficha militar</p>
        <h1 className="font-display text-4xl tracking-wide text-gold">{p.war_name || "Militar"}</h1>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Nome" value={p.war_name} />
        <Field label="Patente" value={p.rank} />
        <Field label="Divisão" value={p.division} />
        <Field label="Cargo" value={p.position} />
      </div>
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-md border border-border bg-card p-5">
          <h2 className="font-display text-xl">Roblox</h2>
          {p.roblox_user_id ? (
            <div className="mt-2 space-y-3 text-sm">
              <p>Vinculado: <strong>{p.roblox_username}</strong></p>
              <p className="text-muted-foreground">Última sincronização: {p.rank_synced_at ? new Date(p.rank_synced_at).toLocaleString("pt-BR") : "—"}</p>
              <Button size="sm" onClick={() => mSync.mutate()} disabled={mSync.isPending}>Sincronizar patente</Button>
            </div>
          ) : code ? (
            <div className="mt-2 space-y-3 text-sm">
              <p>Cole este código na descrição (About) do seu perfil Roblox e clique em verificar:</p>
              <p className="rounded bg-muted p-2 text-center font-mono text-lg text-gold">{code}</p>
              <Button size="sm" onClick={() => mVerify.mutate()} disabled={mVerify.isPending}>Verificar</Button>
            </div>
          ) : (
            <div className="mt-2 flex gap-2">
              <Input placeholder="Seu usuário Roblox" value={username} onChange={(e) => setUsername(e.target.value)} />
              <Button onClick={() => mStart.mutate()} disabled={mStart.isPending || username.length < 3}>Vincular</Button>
            </div>
          )}
        </div>
        <div className="rounded-md border border-border bg-card p-5">
          <h2 className="font-display text-xl">Discord</h2>
          {p.discord_id ? (
            <p className="mt-2 text-sm">Vinculado: <strong>{p.discord_username}</strong></p>
          ) : (
            <Button className="mt-2" size="sm" onClick={() => mDiscord.mutate()} disabled={mDiscord.isPending}>Conectar Discord</Button>
          )}
        </div>
      </section>
    </main>
  );
}
