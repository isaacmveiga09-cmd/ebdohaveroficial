import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect } from "react";
import { RefreshCw, ExternalLink, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { syncMyRank } from "@/lib/roblox.functions";
import { startDiscordLink } from "@/lib/discord.functions";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/perfil")({
  head: () => ({ meta: [
    { title: "Meu perfil militar — EB do Haver" }, { name: "description", content: "Ficha individual e contas verificadas do militar do EB do Haver." },
    { property: "og:title", content: "Meu perfil militar — EB do Haver" }, { property: "og:description", content: "Ficha militar individual do EB do Haver." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }),
  component: Perfil,
});
function Field({ label, value }: { label: string; value: string | number | null | undefined }) {
  return <div className="border-b border-border py-5"><p className="text-xs uppercase text-muted-foreground">{label}</p><p className="mt-2 break-words font-display text-2xl">{value ?? "—"}</p></div>;
}
function Perfil() {
  const { userId } = Route.useRouteContext();
  const qc = useQueryClient();
  const { data: p, isError } = useQuery({ queryKey: ["profile", userId], queryFn: async () => {
    const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).single();
    if (error) throw error;
    return data;
  } });
  const sync = useServerFn(syncMyRank), startD = useServerFn(startDiscordLink);
  const refresh = () => qc.invalidateQueries({ queryKey: ["profile", userId] });
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("discord");
    if (s === "ok") { toast.success("Discord vinculado"); void qc.invalidateQueries({ queryKey: ["profile", userId] }); }
    else if (s === "duplicado") toast.error("Esta conta Discord já está vinculada a outro militar");
    else if (s) toast.error("Não foi possível vincular o Discord");
    if (s) window.history.replaceState({}, "", "/perfil");
  }, [qc, userId]);
  const mSync = useMutation({ mutationFn: () => sync(), onSuccess: (r) => { if ("error" in r) toast.error(r.error); else { toast.success("Patente atualizada"); void refresh(); } }, onError: () => toast.error("Não foi possível sincronizar a patente") });
  const mDiscord = useMutation({ mutationFn: () => startD(), onSuccess: (r) => ("url" in r && r.url ? (window.location.href = r.url) : toast.error("error" in r ? r.error : "Erro")), onError: () => toast.error("Não foi possível conectar o Discord") });
  if (isError) return <main className="p-8 text-center"><p role="alert">Não foi possível carregar seu perfil.</p><Button className="mt-4" onClick={() => refresh()}>Tentar novamente</Button></main>;
  if (!p) return <main className="p-8 text-center text-muted-foreground">Carregando…</main>;
  return <main className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
    <p className="text-xs uppercase text-primary">Ficha militar</p>
    <h1 className="mt-3 break-words font-display text-4xl font-bold uppercase sm:text-6xl">{p.war_name || p.roblox_username || "Perfil militar"}</h1>
    <div className="mt-8 grid gap-x-8 sm:grid-cols-2"><Field label="Nome" value={p.war_name || p.roblox_username} /><Field label="Patente" value={p.rank} /><Field label="Rank no grupo" value={p.rank_number} /><Field label="Divisão" value={p.division} /><Field label="Cargo" value={p.position} /><Field label="Última sincronização" value={p.rank_synced_at ? new Date(p.rank_synced_at).toLocaleString("pt-BR") : null} /></div>
    <section className="mt-10 grid gap-8 md:grid-cols-2">
      <div className="border-t border-primary pt-5"><h2 className="font-display text-2xl uppercase">Roblox</h2><p className="mt-3 break-words text-muted-foreground">{p.roblox_username ?? "Conta ainda não conectada"}</p>
        <div className="mt-5 flex flex-wrap gap-3"><Button onClick={() => mSync.mutate()} disabled={mSync.isPending || !p.roblox_user_id}><RefreshCw className="size-4" />Sincronizar patente</Button>{p.roblox_user_id && <Button asChild variant="outline"><a href={`https://www.roblox.com/users/${p.roblox_user_id}/profile`} target="_blank" rel="noreferrer">Perfil Roblox<ExternalLink className="size-4" /></a></Button>}</div>
      </div>
      <div className="border-t border-border pt-5"><h2 className="font-display text-2xl uppercase">Discord</h2><p className="mt-3 break-words text-muted-foreground">{p.discord_username ?? "Não conectado"}</p><Button className="mt-5" variant="outline" onClick={() => mDiscord.mutate()} disabled={mDiscord.isPending}><MessageCircle className="size-4" />{p.discord_id ? "Reconectar Discord" : "Conectar Discord"}</Button></div>
    </section>
  </main>;
}
