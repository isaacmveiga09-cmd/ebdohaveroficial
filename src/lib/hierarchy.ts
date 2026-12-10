export type GroupRole = { id: number; name: string; rank: number };
type Ranked = GroupRole & { tag: string; title: string };
export const CATEGORIES: { name: string; color: string; tags: string[] }[] = [
  { name: "Fundadores", color: "var(--c-fund)", tags: ["FD", "FND", "2° FD", "2º FD", "SUB-FD"] },
  { name: "Administradores", color: "var(--c-adm)", tags: ["ADM", "ADM-G", "MOD", "SUP", "SGEX", "ASS-CR", "SC"] },
  { name: "Supremacia", color: "var(--c-mar)", tags: ["MR", "MAR"] },
  { name: "Governo Geral", color: "var(--c-gov)", tags: ["PRES", "V-PRE", "V PRES"] },
  { name: "Alto Comando", color: "var(--c-alto)", tags: ["CMT", "SUB-CMT", "SCMT"] },
  { name: "Elites", color: "var(--c-elite)", tags: ["ER", "ES", "EM"] },
  { name: "Generais", color: "var(--c-gen)", tags: ["GEN-EX", "GEN-DV", "GEN-BDA"] },
  { name: "Oficiais", color: "var(--c-ofi)", tags: ["CEL", "TEN-CEL", "MAJ", "CAP", "1°TEN", "2°TEN", "ASP", "AAO"] },
  { name: "Praças Especiais", color: "var(--c-esp)", tags: ["CT", "CDT"] },
  { name: "Graduados", color: "var(--c-grad)", tags: ["ST", "1°SGT", "2°SGT", "3°SGT"] },
  { name: "Praças", color: "var(--c-praca)", tags: ["CB", "SLD", "REC"] },
];
export function splitRole(name: string) {
  const m = name.trim().match(/^\[([^\]]+)\]\s*(.*)$/);
  return m ? { tag: m[1]!.trim(), title: m[2]!.trim() } : { tag: "", title: name.trim() };
}
export function groupRoles(roles: GroupRole[]) {
  const sorted = [...roles].sort((a, b) => b.rank - a.rank);
  const out = CATEGORIES.map((c) => ({ ...c, roles: [] as Ranked[] }));
  const other = { name: "Outros", color: "var(--c-adm)", tags: [] as string[], roles: [] as Ranked[] };
  for (const r of sorted) {
    const s = splitRole(r.name);
    const cat = out.find((c) => c.tags.some((t) => t.toUpperCase() === s.tag.toUpperCase()));
    (cat ?? other).roles.push({ ...r, ...s });
  }
  return [...out, other].filter((c) => c.roles.length);
}
