<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Rank (rank, rank_number) is written only by server code from the Roblox groups API; users have no UPDATE grant on it. Why: rank must reflect the real group.
- Roblox login uses Cloud custom OIDC; server profile synchronization reads the verified Auth identity subject and fetches the Roblox account, never client-provided IDs or editable user metadata. Why: account ownership must be verified by the provider.
- Rank assignment must update the real Roblox group through authorized Open Cloud before reading back and saving rank; never implement local rank overrides. Why: the group remains authoritative.
- Shared Roblox identity validation and group selection live in a browser-safe helper tested independently of server wrappers. Why: security rules stay testable without RPC transforms.
- Discord linking uses OAuth via /api/public/discord/callback with DISCORD_CLIENT_ID/DISCORD_CLIENT_SECRET secrets and one-time states in discord_oauth_states. Why: verified identity.
- First registered account becomes admin (handle_new_user trigger); roles live in user_roles. Why: bootstrap without hardcoded credentials.
- Hierarchy page lists ranks fetched live from the Roblox group, grouped by tag into categories (src/lib/hierarchy.ts). Why: no hand-typed ranks.
