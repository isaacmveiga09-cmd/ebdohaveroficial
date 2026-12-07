import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brasao } from "@/components/Brasao";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Entrar — EB do Haver" },
      { name: "description", content: "Acesse ou crie sua conta militar do EB do Haver." },
      { property: "og:title", content: "Entrar — EB do Haver" },
      { property: "og:description", content: "Acesse ou crie sua conta militar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) });
    setBusy(false);
    if (error) { toast.error("E-mail ou senha inválidos"); return; }
    navigate({ to: "/perfil" });
  }
  async function signup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    const { error } = await supabase.auth.signUp({
      email: String(f.get("email")),
      password: String(f.get("password")),
      options: { emailRedirectTo: window.location.origin, data: { war_name: String(f.get("war_name")) } },
    });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Cadastro feito! Confirme pelo link enviado ao seu e-mail.");
  }

  return (
    <main className="bg-hero flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm rounded-md border border-border bg-card p-6">
        <Brasao className="mx-auto h-24 w-auto" />
        <h1 className="mt-3 text-center font-display text-2xl tracking-widest text-gold">ACESSO MILITAR</h1>
        <Tabs defaultValue="login" className="mt-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Entrar</TabsTrigger>
            <TabsTrigger value="signup">Cadastrar</TabsTrigger>
          </TabsList>
          <TabsContent value="login">
            <form onSubmit={login} className="space-y-3 pt-3">
              <div><Label htmlFor="le">E-mail</Label><Input id="le" name="email" type="email" required /></div>
              <div><Label htmlFor="lp">Senha</Label><Input id="lp" name="password" type="password" required /></div>
              <Button className="w-full" disabled={busy}>Entrar</Button>
            </form>
          </TabsContent>
          <TabsContent value="signup">
            <form onSubmit={signup} className="space-y-3 pt-3">
              <div><Label htmlFor="sw">Nome de guerra</Label><Input id="sw" name="war_name" required maxLength={40} /></div>
              <div><Label htmlFor="se">E-mail</Label><Input id="se" name="email" type="email" required /></div>
              <div><Label htmlFor="sp">Senha</Label><Input id="sp" name="password" type="password" minLength={8} required /></div>
              <Button className="w-full" disabled={busy}>Criar conta</Button>
            </form>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
