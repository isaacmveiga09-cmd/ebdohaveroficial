import { useState } from "react";
import { LogIn, LoaderCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

export function RobloxLogin() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function login() {
    setBusy(true);
    setError(null);
    try {
      const result = await supabase.auth.signInWithOAuth({
        provider: "custom:app-oidc",
        options: { redirectTo: `${window.location.origin}/auth/callback`, scopes: "openid profile" },
      });
      if (result.error) throw result.error;
    } catch {
      setError("Não foi possível abrir o acesso Roblox. Tente novamente ou aguarde a configuração do acesso.");
      setBusy(false);
    }
  }
  return <div className="w-full max-w-sm">
    <Button size="lg" className="h-12 w-full font-semibold" onClick={login} disabled={busy}>
      {busy ? <LoaderCircle className="size-4 animate-spin" /> : <LogIn className="size-4" />}
      {busy ? "Conectando…" : "Entrar com o Roblox"}
    </Button>
    {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
  </div>;
}