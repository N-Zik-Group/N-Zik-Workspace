# N-Zik workspace

**Version:** 1.5.0 | **Last updated:** 2026-12-03

This workspace coordinates four independent code repositories. Before a task, identify the affected repositories and read their complete `AGENTS.md`, their required `rules/*.md`, and any more specific instructions. Keep each repository's technical rules, workflow checkpoints and approval requirements. Do not apply Android-only rules to the website, desktop app or catalog.

| Repository | Responsibility | Start here |
| --- | --- | --- |
| `N-Zik/` | Android player; phone-side Bridge server; portable appearance exporter/importer | `N-Zik/AGENTS.md` |
| `N-Zik-Desktop-Compagnon/` | Compose Desktop companion; client of the phone's Bridge | `N-Zik-Desktop-Compagnon/AGENTS.md` |
| `N-Zik-Theme-Store/` | Public theme catalog, portable schemas, publication automation and demo assets | `N-Zik-Theme-Store/AGENTS.md` |
| `N-Zik-Website/` | Static multilingual product website | `N-Zik-Website/AGENTS.md` |

The optional `apps.obtainium.page/` checkout is an independent fork used for N-Zik's Obtainium catalog submissions. Follow its `CONTRIBUTING.md` and `APP_CRITERIA.md`. Run `node --test tests/app-data.test.mjs` from that checkout for app configuration changes.

## Shared BMad setup

- `_bmad/` and `.agents/skills/` are shared at this workspace root. Resolve them from the active checkout; do not assume the current working directory is the workspace or create a separate installation in every repository. Linked worktrees may need the main checkout's Git common directory or a configured `bmad.workspace` link.
- Read the installed skill's complete `SKILL.md` and execute its documented entrypoint. Skill names, scripts and configuration formats come from the installed version, not an old workflow copied into project rules. Use `bmad` for setup/status and routing.
- Shared configuration is `_bmad/config.toml` plus `_bmad/custom/config.toml`; personal settings belong in `_bmad/custom/config.user.toml`. Use supported setup/configuration scripts; do not edit generated runtime scripts.
- Model and capability profiles may be specific to Codex, OpenCode or Antigravity. Never assume a model or tool available in one is available in another. No fixed model tiers are required for this workspace.
- Planning output is `_bmad-output/`, excluded from the workspace Git repository. Record each affected repository and its verification commands in cross-repository plans. Run code Git, build and test commands from the owning repository. Use the workspace's Git history for shared configuration and coordination documents.
- Select tests from the affected repository's existing harness. Android/Compose Desktop use their Gradle/Kotlin workflows; catalog and website use their documented Python/Node validation. Do not introduce Playwright or Pact.js packages merely because a generic template offers them.

## Building from the workspace

You can open this workspace as one folder in your coding tool. Before starting a BMad build, explicitly identify the owning repository or module. Load its `AGENTS.md` and `rules/`, then run its build or validation from the directory below.

| Target | Working directory and validation |
| --- | --- |
| Android app | `N-Zik/`. Use the Mobile Gradle wrapper and Android app tasks. The app build includes its three declared Gradle subprojects. |
| Integrated Better-Lyrics, DiscordRPC or Next-Visualizer | `N-Zik/`. Use the Mobile wrapper and the matching `:betterlyrics`, `:discordrpc` or `:nextvisualizer` Gradle project. Read the module's own rules as well. |
| Desktop Compagnon | `N-Zik-Desktop-Compagnon/`. Use its desktop Gradle wrapper and platform-specific rules. |
| Theme Store | `N-Zik-Theme-Store/`. Run catalog validation and the relevant Python and Node checks. |
| Website | `N-Zik-Website/`. Run the site's Python and Node checks. |

For a task spanning repositories, use one BMad workflow owned by the repository named at the start of the task. For a Mobile task, Mobile owns planning, progress and acceptance even if the change also touches a module or another N-Zik repository. Read each affected repository's local instructions and apply its code, security, verification, release and approval rules. Run checks in each owning directory and report them in the same workflow. Start a separate BMad workflow only for a separately scoped task.

A repository opened independently owns its own task and follows its local BMad workflow when BMad is available there. Use the same development sequence as Mobile and the local build and approval rules. A standalone module clone uses its own wrapper and contribution rules.

Mobile follows the same rule. In this workspace it uses the shared BMad setup. In a separate clone it uses its own `AGENTS.md`, `rules/`, `opencode.json` and Gradle wrapper. Initialize the Git submodules declared by Mobile before building it, and use a BMad installation accessible to that clone if running a BMad workflow there.

## Source file size

Review handwritten source files at 500 physical lines. Split cohesive responsibilities when it improves readability, and keep tightly coupled state together. The threshold is a review prompt. Repository-specific rules still apply.

## Cross-repository boundaries

- Use Mobile's `N-Zik/AGENTS.md` and `N-Zik/rules/` as the reference for shared agent conventions and Android integration. Keep rules proportional to the repository and use the owning repository's rules for implementation.
- When working in a Git submodule under `N-Zik/modules/`, read both the Mobile rules and that submodule's own `AGENTS.md` and `rules/`. Locate the owner via `N-Zik/.gitmodules` and preserve its separate Git history. Follow Mobile's approval process before updating a gitlink.

- Bridge changes require checking both phone and desktop readers/writers and the shared contract when present. If a referenced specification is missing, report that gap rather than inventing the contract or claiming verification.
- Portable appearance changes require checking the Theme Store schema, Android's typed exporter/importer, preview reader and compatibility tests together. Preserve older compatible formats.
- Keep website localization, Android localization and release metadata in their respective sources and workflows. A change in one repository does not authorize publishing another.
- Match the user's language in conversation; use English for repository documentation and commits. Preserve uncommitted work. Commit, push, release and publication approval follow the owning repository's rules.

## Reference checkouts

- Refresh a reference checkout under `docs/` before relying on it, unless the user opts out or it is listed below. Read its applicable instructions, check for local changes and update from its configured upstream with a fast-forward only. If the checkout has local changes, a detached HEAD, or a diverged branch, preserve it and report that the refresh was skipped.
- Keep reference checkouts read-only apart from upstream refreshes. Existing product code and approved contracts remain authoritative for N-Zik behavior.
- Do not refresh `docs/RiMusic` automatically. Its upstream repository is archived. Keep the existing snapshot unless the user explicitly requests a refresh.
