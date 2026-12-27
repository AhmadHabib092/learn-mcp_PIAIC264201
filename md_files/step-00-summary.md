# Step 00 Summary — Are You Ready? Readiness Check

**Repo:** `learn-mcp_PIAIC264201` (fork of `panaversity/learn-mcp`)  
**Date:** December 27, 2026  
**Graded?** No (no screenshots, no deployment; prerequisite check before Step 01)  
**Target file created:** [`step-00-readiness-check/NOTES.md`](../step-00-readiness-check/NOTES.md)

---

## 1. Status at a Glance

- **Done locally (automated):** Checked tool versions, verified `.gitignore` secret rules, ran the Check 2 environment-variable test, ran the Check 4 `curl` HTTP/JSON test, verified **both** bootcamp skill self-tests (`work-checker` 38/38, `practice-questions` 29/29), and created `step-00-readiness-check/NOTES.md` without modifying `README.md` or committing.
- **Needs your action (blocked or outside repo):** Upgrade **Node.js from `v20.20.2` to Node 24 LTS (`24.22.1+`)**, finish setting up your Claude project and account skills, complete the self-check questions in your own words, fill in the **3 Reflection lines** (and `Route` / `Hours`), then **commit, tag `step-00-done`, and push in GitHub Desktop**.

---

## 2. Tool Versions & Skill Self-Tests

| Tool / Test | Required | Actual Result | Status |
| --- | --- | --- | --- |
| `node` | Node 24 LTS (`24.22.1+`) | `v20.20.2` (`/usr/local/bin/node`; `nvm` has `v22.23.5`) | **Action needed** |
| `npm` | Installed | `10.8.2` | Ready |
| `git` | Installed | `git version 2.43.0` | Ready |
| `npx cf` | Cloudflare CLI version | Not installed yet (`npm view cf` latest: `1.4.0`) | **Check in Step 00/01** |
| `python3` | Runs skill scripts | `Python 3.12.3` | Ready |
| `work-checker` selftest | 38/38 | **38 of 38 passed** | Ready |
| `practice-questions` selftest | 29/29 | **29 of 29 passed** | Ready |

> **Why Node 24 matters:** The MCP Inspector refuses to start on older Node releases, and Cloudflare CLI (`cf` 1.0+) expects Node 24 LTS. Do **not** install `cf` globally—each step from Step 01 installs its pinned version in `package.json`.

---

## 3. Seven Readiness Checks Summary

| # | Check | Result | Key Note / If You Need to Study |
| --- | --- | --- | --- |
| 1 | Git and GitHub | Pending you | Fork is cloned (`AhmadHabib092/learn-mcp_PIAIC264201`). Commit `NOTES.md`, tag `step-00-done`, and push via **GitHub Desktop**. Study book 15.1–15.2 if stuck. |
| 2 | The terminal | Partial | `npm` & `git` ready. Env-var test passed (`STOCKROOM_ENV=dev` in same shell, empty in new shell because env vars aren't persisted across shells). Upgrade Node to `24.22.1+` and verify `npx cf --version`. Study book 12.2, 12.7, 13.1, 13.2, 14.7, F0 if stuck. |
| 3 | Reading TypeScript | Pending you | Predict the 3 answers for `checkStock()` in `step-00-readiness-check/README.md` before expanding `<details>`. Study book 13.1, 13.3, 13.6, 14.2, 14.4, 14.5, 14.8, 14.9 if needed (6–10 hrs). |
| 4 | HTTP, JSON & APIs | **Pass** | Verified live: `HTTP/2 200`, `content-type: application/json; charset=utf-8`, `"default_branch": "main"`. Missing repo returns `404`. |
| 5 | SQL basics | Pending you | Predict the `SELECT ... JOIN ... WHERE ... GROUP BY` output in `step-00-readiness-check/README.md` before checking `<details>`. Study book 19.2–19.3 if needed. |
| 6 | Keeping secrets safe | **Pass** | `.gitignore` lines 12–14 ignore `.dev.vars` and `.dev.vars.*`, keeping `!.dev.vars.example`. Local: `.dev.vars`; Prod: `cf workers secrets update NEON_URL`; Leaked key: **rotate first** (deleting a commit isn't enough). |
| 7 | Claude project & skills | Pending you | Set up Claude project + local folder + GitHub fork + "never commit or push" instructions + account skills, then run the setup check prompt. |

---

## 4. Outside-the-Repo Work You Must Do Yourself

1. **Upgrade Node.js to 24 LTS (`24.22.1` or later)** — Run in your terminal:
   ```bash
   # Option A: using nvm (already installed at ~/.nvm/nvm.sh)
   source ~/.nvm/nvm.sh
   nvm install 24 && nvm alias default 24 && node -v

   # Option B: system-wide using n (already at /usr/local/bin/n)
   sudo n 24 && node -v
   ```
   *(Optional one-time `cf` check without installing globally: `npx --yes cf@1.4.0 --version`.)*

2. **Set up your Claude account & Project** (external web/desktop UI):
   - Open Claude Desktop (Pro+ recommended, or use the zero-cost workflow in `docs/quratulain-zero-cost-ai-workflow.md`).
   - Create a **Claude Project**, add your local `learn-mcp_PIAIC264201` folder and your GitHub fork, and set instructions:  
     *"Work in my local clone of learn-mcp. Read AGENTS.md first. Never commit or push: I review, commit and push in GitHub Desktop."*
   - Turn on **Settings → Capabilities → Code execution / Create and edit files** (plus network access for `agentfactory.panaversity.org` so `practice-questions` can read book quizzes).
   - Install Anthropic's **`mcp-server-dev`** plugin under **Customize → Plugins** (gives `build-mcp-server`, `build-mcp-app`, `build-mcpb`).
   - Upload **`skills/work-checker-skill.zip`** and **`skills/practice-questions-skill.zip`** under **Customize → Skills**.
   - *(Tip)* Turn on **Settings → Desktop app → Keep computer awake** for longer local runs.

3. **Run the Step 00 prompt in a new thread of your Claude project** (and ask `build-mcp-server` which deployment model fits Claude + ChatGPT over the internet—answer: remote HTTP—plus ask Claude what permissions/folders/accounts it can reach):
   > *"I'm starting the CCDV-F Bootcamp. Before we change anything, check my setup: run node --version, npm --version, git --version and npx cf --version, and tell me if any of them is missing, or if Node.js is older than 24.22.1. Then tell me which of the bootcamp's skills (build-mcp-server, build-mcp-app, build-mcpb, work-checker, practice-questions) you can use here and what each one is for, in one sentence each, and run the self-tests of work-checker and practice-questions. Don't edit any files yet, and never commit or push."*

4. **Complete Checks 3 & 5 honestly & update `step-00-readiness-check/NOTES.md`**:
   - Keep only your actual **Route** (`Semester edition` / `On my own` / `FDE Hackathon`) and fill in **Hours**.
   - Replace the 3 `___` placeholders under **## Reflection** in your own words.
   - Update rows 1, 2, 3, 5, and 7 in the table once done (and read any book lessons for checks you missed).

5. **Commit, tag, and push manually in GitHub Desktop** *(never let AI commit/push)*:
   - Open the **Changes** tab, read the diff of `step-00-readiness-check/NOTES.md`.
   - Commit to `main` with summary: **`step-00: readiness check`**
   - In **History**, right-click that commit → **Create Tag…** → **`step-00-done`**
   - Click **Push origin**, then verify both the commit and the `step-00-done` tag appear on GitHub.

6. **Prepare free accounts for upcoming steps (not needed to finish Step 00, needed soon):**
   - **Cloudflare account** (free, no card) — needed in **Step 01**
   - **Neon account** (free) — needed in **Step 05**
   - **ChatGPT account** with custom MCP server support (ChatGPT Plugins) — needed for testing from **Step 01**

---

**Submission checklist reminder:** Step 00 needs **no screenshots** and **no live URL**. Once items 1–5 above are done, you are ready for **Step 01** (`step-01-hello-world/`).
