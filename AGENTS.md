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

- Portfolio copy and personal details live in `src/content/portfolio.ts`; pages read from it. Why: one place to keep facts accurate and uninvented.
- One route file per nav section (no hash-anchor sections). Why: the owner wants separate pages, each with its own hero mascot.
- Hero mascots are inline SVG components in `src/components/site/heroes.tsx`, coloured only with `--hero-*` tokens. Why: they must stay animatable, lightweight and on-palette.
- Single dark theme: `:root` in `src/styles.css` is the only palette; there is no light mode. Why: the comic look is dark by design.
- Continuous effects use the `anim-*` CSS utilities; scroll and page-turn effects use `motion/react`. The reduced-motion block in `src/styles.css` and `MotionConfig reducedMotion="user"` must stay. Why: live animation without ignoring accessibility.
- The contact form only opens a `mailto:` link built by `src/lib/contact.ts`; it must never show a "sent" state it cannot guarantee. Why: owner's rule against fake forms.
