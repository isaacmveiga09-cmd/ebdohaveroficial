import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

export const Route = createFileRoute("/api/public/discord/callback")({
  server: { handlers: { GET: async ({ request }) => {
    const url = new URL(request.url);
    const back = (msg: string) => new Response(null, { status: 302, headers: { location: `${url.origin}/perfil?discord=${msg}`, "cache-control": "no-store" } });
    const params = z.object({ code: z.string().min(1).max(2048), state: z.string().uuid() }).safeParse(Object.fromEntries(url.searchParams));
    if (!params.success) return back("erro");
    const clientId = process.env["DISCORD_CLIENT_ID"], clientSecret = process.env["DISCORD_CLIENT_SECRET"];
    if (!clientId || !clientSecret) return back("erro");
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      // Delete and return atomically: a state cannot be replayed by concurrent callbacks.
      const { data: st, error: stateError } = await supabaseAdmin.from("discord_oauth_states").delete().eq("state", params.data.state).select("user_id,created_at").maybeSingle();
      if (stateError || !st) return back("erro");
      if (Date.now() - new Date(st.created_at).getTime() > 10 * 60 * 1000) return back("expirado");
      const tok = await fetch("https://discord.com/api/oauth2/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: clientId, client_secret: clientSecret, grant_type: "authorization_code", code: params.data.code, redirect_uri: `${url.origin}/api/public/discord/callback` }) });
      if (!tok.ok) return back("erro");
      const token = z.object({ access_token: z.string().min(1) }).safeParse(await tok.json());
      if (!token.success) return back("erro");
      const me = await fetch("https://discord.com/api/users/@me", { headers: { authorization: `Bearer ${token.data.access_token}` } });
      if (!me.ok) return back("erro");
      const account = z.object({ id: z.string().regex(/^\d+$/), username: z.string().min(1) }).safeParse(await me.json());
      if (!account.success) return back("erro");
      const { error } = await supabaseAdmin.from("profiles").update({ discord_id: account.data.id, discord_username: account.data.username }).eq("id", st.user_id);
      return back(error?.code === "23505" ? "duplicado" : error ? "erro" : "ok");
    } catch { return back("erro"); }
  } } },
});
