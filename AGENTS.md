<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## ZETA.UZ project rules

Before touching any code, read [`docs/AI-HAMKOR-PROMPT.md`](docs/AI-HAMKOR-PROMPT.md).
It defines the project context, the hard publication invariants (no unverified
price, currency, stock, delivery, warranty or image rights — fail closed), the
mandatory verification gate (`npm run lint`, `npm run typecheck`, `npm run build`
plus the relevant `*:test` scripts) and how to report back to the project owner.
