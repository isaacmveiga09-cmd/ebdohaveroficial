import { Link } from "@tanstack/react-router";
import { Home, ChevronsUp, Shield, Timer } from "lucide-react";

const tabs = [
  { to: "/", label: "Início", icon: Home },
  { to: "/hierarquia", label: "Hierarquia", icon: ChevronsUp },
  { to: "/divisoes", label: "Divisões", icon: Shield },
  { to: "/cdp", label: "CDP", icon: Timer },
] as const;

export function BottomTabs() {
  return <nav aria-label="Navegação" className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card pb-[env(safe-area-inset-bottom)]">
    <div className="mx-auto grid max-w-3xl grid-cols-4 gap-1 px-2 py-1.5">
      {tabs.map(({ to, label, icon: I }) => (
        <Link key={to} to={to} activeOptions={{ exact: true }} className="flex flex-col items-center gap-0.5 py-2 text-xs font-medium text-muted-foreground data-[status=active]:text-primary">
          <I className="size-6" aria-hidden />{label}
        </Link>
      ))}
    </div>
  </nav>;
}
