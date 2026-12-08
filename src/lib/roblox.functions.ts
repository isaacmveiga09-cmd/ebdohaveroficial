import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { verifiedRobloxId } from "./roblox-identity";

export const syncRobloxIdentity = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.auth.getUser();
    if (error || !data.user) throw new Error("Acesso inválido");
    const robloxId = verifiedRobloxId(data.user.identities ?? []);
    if (!robloxId) throw new Error("Entre com a sua conta Roblox para sincronizar o perfil");
    const { getRobloxAccount, syncProfileRank } = await import("./roblox.server");
    const account = await getRobloxAccount(robloxId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error: saveError } = await supabaseAdmin.from("profiles").update({
      roblox_user_id: robloxId, roblox_username: account.name,
      war_name: account.displayName || account.name, roblox_verify_code: null,
    }).eq("id", context.userId);
    if (saveError) throw new Error("Não foi possível vincular esta conta Roblox; ela pode já estar vinculada a outro perfil");
    const rank = await syncProfileRank(context.userId, robloxId);
    return { ok: true, rank: rank?.name ?? null };
  });

export const syncMyRank = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: p } = await context.supabase.from("profiles").select("roblox_user_id").eq("id", context.userId).single();
    if (!p?.roblox_user_id) return { error: "Entre com o Roblox para vincular sua conta" };
    const { syncProfileRank } = await import("./roblox.server");
    const r = await syncProfileRank(context.userId, p.roblox_user_id);
    return { ok: true, rank: r?.name ?? null };
  });

export const adminSyncAll = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (!isAdmin) throw new Error("Acesso negado");
    const { data: rows, error } = await context.supabase.from("profiles").select("id, roblox_user_id").not("roblox_user_id", "is", null);
    if (error) throw new Error("Não foi possível consultar os militares");
    const { syncProfileRank } = await import("./roblox.server");
    let n = 0;
    for (const r of rows ?? []) {
      if (r.roblox_user_id) { await syncProfileRank(r.id, r.roblox_user_id); n++; }
    }
    return { synced: n };
  });
