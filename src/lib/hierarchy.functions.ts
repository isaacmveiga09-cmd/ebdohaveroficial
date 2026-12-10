import { createServerFn } from "@tanstack/react-start";
import { getGroupRoles } from "./roblox.server";

export const getHierarchy = createServerFn({ method: "GET" }).handler(async () => {
  try { return { roles: await getGroupRoles(), error: null }; }
  catch (e) { console.error(e); return { roles: [], error: "Grupo Roblox indisponível" }; }
});
