# Step 01 notes: Hello World: A Minimal Remote MCP Server on Cloudflare

Live server: https://learn-mcp-step-01.<your-subdomain>.workers.dev/mcp   (replace after running npx cf deploy)
Route: Semester edition / On my own / FDE Hackathon   (keep one)
Hours: in class ___ · at home ___ · total ___

## What I built and how to run it

A minimal, stateless remote MCP server on Cloudflare Workers (`learn-mcp-step-01`), exposed over Streamable HTTP at `/mcp` using `createMcpHandler` (`agents/mcp/server`) and MCP SDK v2 (`@modelcontextprotocol/server`), with Zod 4 input schemas.

The handler is created once at module level; its factory (`createServer()`) builds a fresh `McpServer` and registers both tools on every request so no request state is shared in module scope:
- `greet` — takes required `name` (`z.string().trim().min(1).max(100)`) and returns a friendly greeting (`readOnlyHint: true`).
- `get_time` — takes optional IANA `timezone` (defaults to `"UTC"`), formats the current time via `Intl.DateTimeFormat`, and returns a recoverable `isError: true` message for unknown timezones.

### Files
- `cloudflare.config.ts` — Worker config (`learn-mcp-step-01`, `compatibilityDate: "2026-12-27"` in UTC, no `nodejs_compat` flag).
- `vite.config.ts` — Vite config using `@cloudflare/vite-plugin`.
- `vitest.config.ts` — Vitest config using `@cloudflare/vitest-plugin` (`config: true`) so tests run inside `workerd`.
- `tsconfig.json` — TypeScript 7 strict type-checking only (`noEmit: true`, `moduleResolution: "bundler"`, `isolatedModules: true`, includes `.cloudflare/types`).
- `src/index.ts` — Stateless MCP server (`createMcpHandler` + `greet` and `get_time` tools) and Worker `fetch` router (`/mcp` + health JSON on `/`).
- `test/stateless.test.ts` — Vitest Workers-runtime test suite (tool listing, 20 concurrent `greet` calls verifying isolation, `get_time` valid + invalid timezone).
- `.dev.vars.example` — Placeholder only; Step 01 needs no secrets.

### Commands (run inside `step-01-hello-world/` with Node 22.19+ or Node 24 LTS)
- `npm run typecheck` — runs `cf workers types && tsc` (PASS)
- `npm test` — runs `vitest run` in the Workers runtime (PASS: 3/3 tests, including 20 concurrent `greet` calls)
- `npm run build` — runs `cf build` (PASS: `805.27 kB` bundle, gzip `192.51 kB`)
- `npm run dev` — starts the local Worker server with `cf dev`
- `npx cf auth login && npm run deploy` — signs in to Cloudflare (in browser) and deploys `learn-mcp-step-01`

### Why creating `McpServer` once at module scope would break
One Cloudflare Worker isolate handles many concurrent requests. If a single `McpServer` instance lived at module scope instead of being constructed inside the `createMcpHandler` factory, concurrent calls would share its internal state/transport context and risk mixing responses or leaking one user's data into another's reply.

## My decisions

- Used Node `v22.23.5` from `nvm` for building/testing because `cf@1.4.0` requires `>=22.19.0` (upgrade to Node 24 LTS `24.22.1+` before running the MCP Inspector).
- Added `"allowImportingTsExtensions": true` to `tsconfig.json` (valid with `noEmit: true`) for `cf/config`'s `import * as entrypoint from "./src/index.ts" with { type: "cf-worker" }`.
- Validated `get_time`'s timezone with `Intl.DateTimeFormat` and returned a recoverable `isError: true` response instead of throwing an unhandled error.

## Practice

Practice: ___   (answer the 15 questions in README.md on your own first)

## Reflection

- What I learned: ___ (write in your own words before committing)
- What was hard, and how I got past it: ___ (write in your own words before committing)
- What I will learn next on my own: ___ (write in your own words before committing)
