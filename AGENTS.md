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

## Wudooh decisions
- Single route (/) with client-side step state; no persistence (PRD excludes saving).
- Scoring is rule-based in src/lib/wudooh-data.ts (70% quiz, 30% CV keywords); tested in src/test/wudooh.test.ts.
- CV text is read in the browser with pdfjs-dist, dynamically imported in the analyze step to stay SSR-safe.
- Plan PDF is rendered from an off-screen DOM copy via html2canvas-pro + jsPDF, so the browser shapes Arabic RTL (jsPDF text cannot).
- Gap-plan reason/steps are summarized by the AI Gateway (openai/gpt-6-astra) in src/lib/gap-summary.functions.ts; the rule-based text in buildGapPlan stays as fallback. Resources/links stay curated, never AI-generated.
