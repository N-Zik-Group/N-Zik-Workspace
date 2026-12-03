<div align="center">
  <img alt="N-Zik banner" src="https://raw.githubusercontent.com/N-Zik-Group/N-Zik/main/assets/design/ic_banner2.png" width="900" />
  <h1>N-Zik Workspace</h1>
  <p><a href="https://n-zik.vercel.app/">Official website</a> · <a href="https://github.com/N-Zik-Group/N-Zik">Mobile app</a> · <a href="https://github.com/orgs/N-Zik-Group/projects/1">N-Zik roadmap</a></p>
</div>

Shared AI agent rules and BMad configuration for the N-Zik projects. We use BMad to plan, build, review, and verify changes. The workspace also provides a place to document other tools as the team adopts them.

[![License: GPL v3](https://img.shields.io/badge/license-GPLv3-blue)](LICENSE)

## What this repository contains

- [AGENTS.md](AGENTS.md) defines the workspace rules, including how one BMad workflow can coordinate work across multiple repositories.
- [skills-lock.json](skills-lock.json) records the project's skill sources and revisions.
- [_bmad/config.toml](_bmad/config.toml) and [_bmad/custom/config.toml](_bmad/custom/config.toml) define the shared BMad configuration.
- [opencode.json](opencode.json) loads the workspace instructions and configures the optional Chrome DevTools integration for OpenCode on Windows.

The application repositories and local planning output are excluded. Each application repository owns its code, skills guidance, build commands, and contribution rules. N-Zik Mobile is the reference for Android integration.

## Set up a checkout

1. Clone this repository and open its root in your coding tool. Install Git, Node.js/npm and uv where required by your tools.
2. If the matching skills are not available in your tool, restore them from the workspace root with `npx --yes skills install --frozen-lockfile`. Choose the coding tool you use if prompted. Open a new tool session if needed for skill discovery.
3. Invoke `bmad setup` once from the newly cloned workspace to generate the runtime and verify the shared configuration. Review prompts for your tool-specific settings. A local move or rename keeps the existing runtime.
4. Clone the code repositories you need directly inside the workspace. Each is managed independently.

To get the workspace itself:

```sh
git clone --recurse-submodules https://github.com/N-Zik-Group/N-Zik-Workspace.git
cd N-Zik-Workspace
```

From that directory, clone the projects you want to work on:

```sh
git clone --recurse-submodules https://github.com/N-Zik-Group/N-Zik.git
git clone --recurse-submodules https://github.com/N-Zik-Group/N-Zik-Desktop-Compagnon.git
git clone --recurse-submodules https://github.com/N-Zik-Group/N-Zik-Theme-Store.git
git clone --recurse-submodules https://github.com/N-Zik-Group/N-Zik-Website.git
```

Read each repository's instructions before working there. For a Mobile task spanning multiple repositories, use one BMad workflow and run the relevant checks from each affected repository.

If a checkout was cloned without submodules, run `git submodule update --init --recursive` from that checkout.

## Optional reference projects

These are read-only references. Read the upstream files online or clone only the references you need under the Git-ignored `docs/` directory.

- [Cubic-Music README](https://github.com/cybruGhost/Cubic-Music/blob/main/README.md) · [Browse files](https://github.com/cybruGhost/Cubic-Music/tree/main)
- [DESKTOP-CUBIC-MUSIC README](https://github.com/cybruGhost/DESKTOP-CUBIC-MUSIC/blob/main/README.md) · [Browse files](https://github.com/cybruGhost/DESKTOP-CUBIC-MUSIC/tree/main)
- [Kreate README](https://github.com/knighthat/Kreate/blob/kreate3/README.md) · [Browse files](https://github.com/knighthat/Kreate/tree/kreate3)
- [Metrolist README](https://github.com/MetrolistGroup/Metrolist/blob/main/README.md) · [Browse files](https://github.com/MetrolistGroup/Metrolist/tree/main)

```sh
git clone --recurse-submodules https://github.com/cybruGhost/Cubic-Music.git docs/Cubic-Music
git clone --recurse-submodules https://github.com/cybruGhost/DESKTOP-CUBIC-MUSIC.git docs/DESKTOP-CUBIC-MUSIC
git clone --recurse-submodules https://github.com/knighthat/Kreate.git docs/Kreate
git clone --recurse-submodules https://github.com/MetrolistGroup/Metrolist.git docs/Metrolist
```

## Contributing

- Start with the [contribution guide](CONTRIBUTING.md) and [agent rules](AGENTS.md).
- Report a workspace problem or propose an improvement through the [issue forms](https://github.com/N-Zik-Group/N-Zik-Workspace/issues/new/choose).
- Link related issues in pull requests. The [PR template](.github/PULL_REQUEST_TEMPLATE.md) includes verification and before/after evidence.
- Follow the [N-Zik roadmap](https://github.com/orgs/N-Zik-Group/projects/1) and see [workspace contributors](https://github.com/N-Zik-Group/N-Zik-Workspace/graphs/contributors).
- Read the [code of conduct](CODE_OF_CONDUCT.md), [support guide](SUPPORT.md), and [security policy](SECURITY.md).

## Local files and optional tools

- Everyone starts with the workspace `AGENTS.md` and the shared BMad configuration. Repository instructions apply to files owned by that repository.
- Each contributor can set their models and tools in `_bmad/custom/config.user.toml` and their own workflow guidance in `_bmad/custom/rules.user.toml`. Git ignores these personal files.
- If a coding tool stops discovering skills at the nested repository's Git root, open the workspace root or install the needed skills in that tool's user-level skill directory.
- BMad writes plans and tickets to `_bmad-output/`. To share planning history, give that directory its own Git repository as described in BMad's polyrepo guidance.
- BMad Loop is optional. Run `bmad-loop-setup` in the workspace to install the local orchestrator and register hooks for your chosen CLI. Complete its preflight for an active initiative and an appropriate code checkout before running a loop.
- Add external tools only when they are useful to the project. Document supported platforms, prerequisites and any machine-specific setup alongside each integration.
