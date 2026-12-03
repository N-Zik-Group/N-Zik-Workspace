# N-Zik Workspace

Shared AI agent rules and BMad configuration for the N-Zik projects. We use BMad to plan, build, review, and verify changes. The workspace also provides a place to document other tools as the team adopts them.

## What this repository contains

- [AGENTS.md](AGENTS.md) defines the workspace rules, including how one BMad workflow can coordinate work across multiple repositories.
- [skills-lock.json](skills-lock.json) records the project's skill sources and revisions.
- [_bmad/config.toml](_bmad/config.toml) and [_bmad/custom/config.toml](_bmad/custom/config.toml) define the shared BMad configuration.
- [opencode.json](opencode.json) loads the workspace instructions and configures the optional Chrome DevTools integration for OpenCode on Windows.

The application repositories and local planning output are excluded. Each application repository owns its code, skills guidance, build commands, and contribution rules. N-Zik Mobile is the reference for Android integration.

## Set up a checkout

1. Clone this repository and open its root in your coding tool. Install Git, Node.js/npm and uv where required by your tools.
2. If the matching skills are not available in your tool, restore them from the workspace root with `npx --yes skills install --frozen-lockfile`. Choose the coding tool you use if prompted. Open a new tool session if needed for skill discovery.
3. Invoke `bmad setup` from the workspace root to generate the runtime and verify the configuration. Review prompts for any tool-specific settings.
4. Clone the code repositories you need directly inside the workspace. Each is managed independently.

```sh
git clone --recurse-submodules https://github.com/N-Zik-Group/N-Zik.git
git clone https://github.com/N-Zik-Group/N-Zik-Desktop-Compagnon.git
git clone https://github.com/N-Zik-Group/N-Zik-Theme-Store.git
git clone https://github.com/N-Zik-Group/N-Zik-Website.git
```

Read each repository's instructions before working there. For a Mobile task spanning multiple repositories, use one BMad workflow and run the relevant checks from each affected repository.

## Local files and optional tools

- Everyone starts with the workspace `AGENTS.md` and the shared BMad configuration. Repository instructions apply to files owned by that repository.
- Each contributor can set their models and tools in `_bmad/custom/config.user.toml` and their own workflow guidance in `_bmad/custom/rules.user.toml`. Git ignores these personal files.
- If a coding tool stops discovering skills at the nested repository's Git root, open the workspace root or install the needed skills in that tool's user-level skill directory.
- BMad writes plans and tickets to `_bmad-output/`. To share planning history, give that directory its own Git repository as described in BMad's polyrepo guidance.
- BMad Loop is optional. Run `bmad-loop-setup` in the workspace to install the local orchestrator and register hooks for your chosen CLI. Complete its preflight for an active initiative and an appropriate code checkout before running a loop.
- Add external tools only when they are useful to the project. Document supported platforms, prerequisites and any machine-specific setup alongside each integration.
