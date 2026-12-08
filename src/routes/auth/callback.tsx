import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { LoaderCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { syncRobloxIdentity } from "@/lib/roblox.functions";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/auth/callback")({
  head: () => ({ meta: [
    { title: "Conectando Roblox — EB do Haver" }, { name: "description", content: "Confirmação do acesso Roblox ao EB do Haver." },
    { property: "og:title", content: "Conectando Roblox — EB do Haver" }, { property: "og:description", content: "Confirmação do acesso militar." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }),
  component: Callback,
});
function Callback() {
  const navigate = useNavigate();
  const sync = useServerFn(syncRobloxIdentity);
  const started = useRef(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    async function finish() {
      try {
        const params = new URLSearchParams(window.location.search);
        if (params.has("error") || new URLSearchParams(window.location.hash.slice(1)).has("error")) throw new Error("Acesso recusado");
        const code = params.get("code");
        if (code) {
          const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
          if (exchangeError) throw exchangeError;
        }
        const { data, error: authError } = await supabase.auth.getUser();
        if (authError || !data.user) throw new Error("Sessão inválida");
        await sync();
        window.history.replaceState({}, "", "/auth/callback");
        await navigate({ to: "/perfil", replace: true });
      } catch { setError(true); }
    }
    void finish();
  }, [navigate, sync]);
  return <main className="mx-auto flex min-h-[70svh] max-w-lg flex-col items-center justify-center px-5 text-center">
    {error ? <><h1 className="font-display text-3xl uppercase">Conexão não concluída</h1><p role="alert" className="my-5 text-muted-foreground">Não foi possível confirmar o acesso ou sincronizar sua conta Roblox.</p><Button onClick={() => { started.current = false; window.location.reload(); }}>Tentar novamente</Button><Button variant="link" onClick={() => navigate({ to: "/auth" })}>Voltar ao acesso</Button></> : <><LoaderCircle className="size-8 animate-spin text-primary" /><h1 className="mt-5 font-display text-3xl uppercase">Conectando Roblox</h1></>}
  </main>;
}
