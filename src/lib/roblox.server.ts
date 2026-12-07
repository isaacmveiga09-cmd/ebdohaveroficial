import { ROBLOX_GROUP_ID } from "./roblox";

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
  const m = json.data.find((g) => g.group.id === ROBLOX_GROUP_ID);
  return m ? { name: m.role.name, rank: m.role.rank } : null;
}

export async function syncProfileRank(profileId: string, robloxId: number) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const r = await getGroupRank(robloxId);
  await supabaseAdmin
    .from("profiles")
    .update({ rank: r?.name ?? null, rank_number: r?.rank ?? null, rank_synced_at: new Date().toISOString() })
    .eq("id", profileId);
  return r;
}
