import { describe, expect, it } from "vitest";
import { verifiedRobloxId, selectGroupRank } from "@/lib/roblox-identity";
import { ROBLOX_GROUP_ID } from "@/lib/roblox";

describe("Roblox identity and authoritative rank", () => {
  it("reads only a verified custom OIDC subject", () => {
    expect(verifiedRobloxId([{ provider: "custom:app-oidc", identity_data: { sub: "12345" } }])).toBe(12345);
    expect(verifiedRobloxId([{ provider: "email", identity_data: { sub: "12345", roblox_user_id: 12345 } }])).toBeNull();
  });
  it("rejects invalid and unsafe account IDs", () => {
    for (const sub of ["0", "-1", "abc", "9007199254740993"]) expect(verifiedRobloxId([{ provider: "custom:app-oidc", identity_data: { sub } }])).toBeNull();
  });
  it("syncs rank only from group 583104645", () => {
    expect(ROBLOX_GROUP_ID).toBe(583104645);
    expect(selectGroupRank([{ group: { id: 123 }, role: { name: "Other", rank: 255 } }, { group: { id: 583104645 }, role: { name: "[REC] Recruta", rank: 224 } }])).toEqual({ name: "[REC] Recruta", rank: 224 });
  });
  it("does not invent a rank for a non-member", () => {
    expect(selectGroupRank([{ group: { id: 123 }, role: { name: "Other", rank: 255 } }])).toBeNull();
  });
});
