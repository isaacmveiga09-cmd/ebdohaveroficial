import { ROBLOX_GROUP_ID } from "./roblox";
import { selectGroupRank } from "./roblox-identity";

export async function findRobloxUser(username: string) {
  const res = await fetch("https://users.roblox.com/v1/usernames/users", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ usernames: [username], excludeBannedUsers: true }),
  });
  if (!res.ok) throw new Error("Roblox indisponível");
  const json = (await res.json()) as { data: { id: number; name: string }[] };
  return json.data[0] ?? null;
}

export async function getRobloxDescription(userId: number) {
  const res = await fetch(`https://users.roblox.com/v1/users/${userId}`);
  if (!res.ok) throw new Error("Roblox indisponível");
  const json = (await res.json()) as { description?: string };
  return json.description ?? "";
}

export async function getGroupRank(userId: number) {
  const res = await fetch(`https://groups.roblox.com/v2/users/${userId}/groups/roles`);
  if (!res.ok) throw new Error("Roblox indisponível");
  const json = (await res.json()) as { data: { group: { id: number }; role: { name: string; rank: number } }[] };
  return selectGroupRank(json.data);
}

export async function syncProfileRank(profileId: string, robloxId: number) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const r = await getGroupRank(robloxId);
  const { error } = await supabaseAdmin
    .from("profiles")
    .update({ rank: r?.name ?? null, rank_number: r?.rank ?? null, rank_synced_at: new Date().toISOString() })
    .eq("id", profileId);
  if (error) throw new Error("Não foi possível salvar a patente");
  return r;
}

export async function getRobloxAccount(userId: number) {
  const response = await fetch(`https://users.roblox.com/v1/users/${userId}`);
  if (!response.ok) throw new Error("Não foi possível consultar a conta Roblox");
  const account = await response.json() as { id: number; name: string; displayName: string };
  if (account.id !== userId || !account.name) throw new Error("Conta Roblox inválida");
  return account;
}

export async function getGroupRoles() {
  const response = await fetch(`https://groups.roblox.com/v1/groups/${ROBLOX_GROUP_ID}/roles`);
  if (!response.ok) throw new Error("Não foi possível consultar as patentes do grupo");
  const result = await response.json() as { roles: { id: number; name: string; rank: number }[] };
  return result.roles.filter((role) => role.rank > 0 && role.rank < 255);
}
