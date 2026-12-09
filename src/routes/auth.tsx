import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { Brasao } from "@/components/Brasao";
import { RobloxLogin } from "@/components/RobloxLogin";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { title: "Entrar com Roblox — EB do Haver" },
    { name: "description", content: "Acesso ao perfil militar do EB do Haver com sua conta Roblox." },
    { property: "og:title", content: "Entrar com Roblox — EB do Haver" },
    { property: "og:description", content: "Acesso militar com sua conta Roblox." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: AuthPage,
});

function AuthPage() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  if (pathname !== "/auth") return <Outlet />;
  return <main className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-5xl flex-col items-center justify-center px-5 py-12 text-center">
    <Brasao className="h-40 w-auto" />
    <p className="mt-6 text-xs uppercase text-primary">Exército Brasileiro</p>
    <h1 className="mt-3 font-display text-4xl font-bold uppercase sm:text-6xl">Acesso militar</h1>
    <p className="mb-8 mt-4 text-muted-foreground">EB DO HAVER</p>
    <RobloxLogin />
  </main>;
}
