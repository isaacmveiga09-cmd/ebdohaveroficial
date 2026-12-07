import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const startDiscordLink = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ origin: z.string().url() }).parse(d))
  .handler(async ({ data, context }) => {
    const clientId = process.env["DISCORD_CLIENT_ID"];
    if (!clientId || !process.env["DISCORD_CLIENT_SECRET"]) return { error: "Integração com Discord ainda não configurada" };
    const state = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin.from("discord_oauth_states").insert({ state, user_id: context.userId });
    const redirect = `${new URL(data.origin).origin}/api/public/discord/callback`;
    const url = `https://discord.com/oauth2/authorize?response_type=code&client_id=${clientId}&scope=identify&state=${state}&redirect_uri=${encodeURIComponent(redirect)}`;
    return { url };
  });
