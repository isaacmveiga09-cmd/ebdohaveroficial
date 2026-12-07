import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/discord/callback")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const back = (msg: string) => Response.redirect(`${url.origin}/perfil?discord=${msg}`, 302);
        const code = url.searchParams.get("code");
        const state = url.searchParams.get("state");
        if (!code || !state) return back("erro");
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data: st } = await supabaseAdmin.from("discord_oauth_states").select("*").eq("state", state).maybeSingle();
        if (!st) return back("erro");
        await supabaseAdmin.from("discord_oauth_states").delete().eq("state", state);
        if (Date.now() - new Date(st.created_at).getTime() > 10 * 60 * 1000) return back("expirado");
        const tok = await fetch("https://discord.com/api/oauth2/token", {
          method: "POST",
          headers: { "content-type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            client_id: process.env["DISCORD_CLIENT_ID"] ?? "",
            client_secret: process.env["DISCORD_CLIENT_SECRET"] ?? "",
            grant_type: "authorization_code",
            code,
            redirect_uri: `${url.origin}/api/public/discord/callback`,
          }),
        });
        if (!tok.ok) return back("erro");
        const { access_token } = (await tok.json()) as { access_token: string };
        const me = await fetch("https://discord.com/api/users/@me", { headers: { authorization: `Bearer ${access_token}` } });
        if (!me.ok) return back("erro");
        const u = (await me.json()) as { id: string; username: string };
        const { error } = await supabaseAdmin.from("profiles").update({ discord_id: u.id, discord_username: u.username }).eq("id", st.user_id);
        return back(error ? "duplicado" : "ok");
      },
    },
  },
});
