import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { findRobloxUser, getRobloxDescription, syncProfileRank } from "./roblox.server";

export const startRobloxLink = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ username: z.string().trim().min(3).max(20).regex(/^\w+$/) }).parse(d))
  .handler(async ({ data, context }) => {
    const u = await findRobloxUser(data.username);
    if (!u) return { error: "Usuário Roblox não encontrado" };
    const code = `EBH-${Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin
      .from("profiles")
      .update({ roblox_verify_code: `${u.id}:${u.name}:${code}` })
      .eq("id", context.userId);
    return { code, username: u.name };
  });

export const verifyRobloxLink = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: p } = await supabaseAdmin.from("profiles").select("roblox_verify_code").eq("id", context.userId).single();
    const [idStr, name, code] = (p?.roblox_verify_code ?? "").split(":");
    if (!idStr || !name || !code) return { error: "Inicie a vinculação primeiro" };
    const id = Number(idStr);
    const desc = await getRobloxDescription(id);
    if (!desc.includes(code)) return { error: "Código não encontrado na descrição do seu perfil Roblox" };
    const { error } = await supabaseAdmin
      .from("profiles")
      .update({ roblox_user_id: id, roblox_username: name, roblox_verify_code: null })
      .eq("id", context.userId);
    if (error) return { error: "Esta conta Roblox já está vinculada a outro militar" };
    const rank = await syncProfileRank(context.userId, id);
    return { ok: true, rank: rank?.name ?? null };
  });

export const syncMyRank = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: p } = await context.supabase.from("profiles").select("roblox_user_id").eq("id", context.userId).single();
    if (!p?.roblox_user_id) return { error: "Conta Roblox não vinculada" };
    const r = await syncProfileRank(context.userId, p.roblox_user_id);
    return { ok: true, rank: r?.name ?? null };
  });

export const adminSyncAll = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (!isAdmin) throw new Error("Acesso negado");
    const { data: rows } = await context.supabase.from("profiles").select("id, roblox_user_id").not("roblox_user_id", "is", null);
    let n = 0;
    for (const r of rows ?? []) {
      if (r.roblox_user_id) { await syncProfileRank(r.id, r.roblox_user_id); n++; }
    }
    return { synced: n };
  });
