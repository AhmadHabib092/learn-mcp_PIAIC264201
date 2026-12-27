# Step 00 notes: Are You Ready? Readiness Check

Route: Semester edition / On my own / FDE Hackathon   (keep one)
Hours: in class ___ · at home ___ · total ___

## Tool Versions (checked 2026-12-27)

| Tool | Required | Found | Status |
| --- | --- | --- | --- |
| `node` | Node 24 LTS (`24.22.1` or later) | `v20.20.2` (`/usr/local/bin/node`; `nvm` also has `v22.23.5`) | Needs upgrade to Node 24 LTS (`24.22.1+`) |
| `npm` | Installed | `10.8.2` | Ready |
| `git` | Installed | `git version 2.43.0` | Ready |
| `npx cf` | Prints a version (Cloudflare CLI) | Not installed locally or globally yet (`npm view cf` latest is `1.4.0`) | Check with `npx cf@1.4.0 --version` (each step from Step 01 installs `cf` in `package.json`) |
| `python3` | Needed for bootcamp skill scripts | `Python 3.12.3` | Ready |

> **Remote check:** `origin` is `https://github.com/AhmadHabib092/learn-mcp_PIAIC264201.git` (fork cloned locally).

## Bootcamp Skill Self-Tests (local repo copies)

- `skills/work-checker/scripts/check.py selftest`: **38 of 38 tests passed**
- `skills/practice-questions/scripts/practice.py selftest`: **29 of 29 tests passed**

> Note: You still need to upload `skills/work-checker-skill.zip` and `skills/practice-questions-skill.zip` to your **Claude account** under **Customize → Skills** (and install Anthropic's `mcp-server-dev` plugin under **Customize → Plugins**).

## The Seven Checks

| Check | Passed? | What I read / Status |
| --- | --- | --- |
| 1. Git and GitHub | Pending manual commit/tag/push | Fork cloned locally. Review diff of this `NOTES.md`, commit as `step-00: readiness check`, create tag `step-00-done`, and push in GitHub Desktop. |
| 2. The terminal | Partial (needs Node 24 + `cf` check) | `npm` (`10.8.2`) and `git` (`2.43.0`) pass. Env-var test passed (`STOCKROOM_ENV=dev` printed in same shell, empty in new shell). Upgrade Node from `v20.20.2` to `24.22.1+`, then confirm `npx cf --version`. |
| 3. Reading TypeScript | Pending your self-check | Answer the 3 questions in `step-00-readiness-check/README.md` (check #3) before checking the `<details>` answers. If any miss, study book sections 13.1, 13.3, 13.6, 14.2, 14.4, 14.5, 14.8, 14.9. |
| 4. HTTP, JSON and APIs | Pass (verified via `curl`) | `curl -i https://api.github.com/repos/panaversity/learn-mcp` returned `HTTP/2 200`, `content-type: application/json; charset=utf-8`, `"default_branch": "main"`. Missing repo returns `404`. |
| 5. SQL basics | Pending your self-check | Predict the query result in `step-00-readiness-check/README.md` (check #5) before checking the answer. If you miss it, study book sections 19.2 and 19.3. |
| 6. Keeping secrets safe | Pass (`.gitignore` verified) | Verified `.gitignore` lines 12–14 ignore `.dev.vars` and `.dev.vars.*` while keeping `!.dev.vars.example`. Local: `.dev.vars`. Prod: `cf workers secrets update NEON_URL`. Leak response: **rotate first** (revoke old key, make new key). |
| 7. Working with Claude in a Claude project | Pending your manual setup | Create a Claude project with your local folder + GitHub fork, add the "never commit or push" instruction, install the skills, start a thread, and run the Step 00 setup prompt. |

## What I built and how to run it

Recorded the Step 00 readiness check environment results and local skill self-test results in `step-00-readiness-check/NOTES.md`, without touching `README.md` or committing/pushing.

Commands verified locally:
- `node -v`, `npm -v`, `git --version`, `python3 --version`
- `python3 -B skills/work-checker/scripts/check.py selftest` (38/38 passed)
- `python3 -B skills/practice-questions/scripts/practice.py selftest` (29/29 passed)
- `curl -sI https://api.github.com/repos/panaversity/learn-mcp` (`HTTP/2 200`, `application/json; charset=utf-8`, `"default_branch": "main"`)

## Reflection

- What I learned: ___ (write in your own words before committing)
- What was hard, and how I got past it: ___ (write in your own words before committing)
- What I will learn next on my own: ___ (write in your own words before committing)
