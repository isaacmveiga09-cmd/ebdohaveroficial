import { z } from "zod";
import { ROBLOX_GROUP_ID } from "./roblox";

const identitySchema = z.object({ sub: z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().positive().safe()) });

export function verifiedRobloxId(identities: { provider: string; identity_data?: Record<string, unknown> | undefined }[]) {
  const identity = identities.find((item) => item.provider === "custom:app-oidc" || item.provider === "app-oidc");
  const parsed = identitySchema.safeParse(identity?.identity_data);
  return parsed.success ? parsed.data.sub : null;
}

export function selectGroupRank(groups: { group: { id: number }; role: { name: string; rank: number } }[]) {
  const membership = groups.find((entry) => entry.group.id === ROBLOX_GROUP_ID);
  return membership ? { name: membership.role.name, rank: membership.role.rank } : null;
}