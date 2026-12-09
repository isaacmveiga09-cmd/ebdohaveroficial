import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const startDiscordLink = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const clientId = process.env["DISCORD_CLIENT_ID"];
    if (!clientId || !process.env["DISCORD_CLIENT_SECRET"]) return { error: "Integração com Discord ainda não configurada" };
    const request = getRequest();
    const origin = new URL(request.url).origin;
    const state = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("discord_oauth_states").insert({ state, user_id: context.userId });
    if (error) throw new Error("Não foi possível iniciar a conexão Discord");
    const redirect = `${origin}/api/public/discord/callback`;
    const params = new URLSearchParams({ response_type: "code", client_id: clientId, scope: "identify", state, redirect_uri: redirect });
    return { url: `https://discord.com/oauth2/authorize?${params}` };
  });
