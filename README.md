<div align="center">
  <img alt="N-Zik banner" src="https://raw.githubusercontent.com/N-Zik-Group/N-Zik/main/assets/design/ic_banner2.png" width="1080" />
  <h3>🌐 <a href="https://n-zik.vercel.app/">Official Website</a></h3>
  <p>
    <b>N-Zik Workspace</b> brings together the shared AI agent rules and development tools for the N-Zik projects.
  </p>
  <p>
    It coordinates <a href="https://github.com/N-Zik-Group/N-Zik">N-Zik Mobile</a>,
    <a href="https://github.com/N-Zik-Group/N-Zik-Desktop-Compagnon">Desktop Compagnon</a>,
    <a href="https://github.com/N-Zik-Group/N-Zik-Theme-Store">Theme Store</a> and
    <a href="https://github.com/N-Zik-Group/N-Zik-Website">N-Zik Website</a>.
  </p>
  <p>
    We use AI to assist development, structured with the
    <a href="https://github.com/bmad-code-org/BMAD-METHOD">BMad Method</a>.
    Contributors review and test changes before publishing them.
  </p>
</div>

<br>

<div align="center">

[![License: GPL v3](https://img.shields.io/badge/license-GPLv3-blue?style=flat)](LICENSE)
[![BMad Method](https://img.shields.io/badge/Method-BMad-8d5cff?style=flat)](https://github.com/bmad-code-org/BMAD-METHOD)
[![N-Zik Group](https://img.shields.io/badge/GitHub-N--Zik%20Group-181717?style=flat)](https://github.com/N-Zik-Group)

</div>

> [!WARNING]
> Review and test AI-assisted changes using the affected repository's rules before merging. Check permissions before enabling external tools or running an unattended BMad Loop. Keep tokens, personal profiles and local planning output out of commits.

# 📲 Installation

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

---

<div align="center">

## 📚 Wiki

[![Ask DeepWiki](https://img.shields.io/badge/Ask-DeepWiki-8d5cff?style=flat)](https://deepwiki.com/N-Zik-Group/N-Zik)

The badge opens the N-Zik Mobile wiki. The [workspace wiki configuration](.devin/wiki.json) describes this repository for Devin.

<br>

## 🌍 Community

Join the N-Zik Discord:

<a href="https://discord.gg/bneHC7QRje">
  <img src="https://discord.com/api/guilds/1345079801324634193/widget.png?style=banner2" alt="N-Zik Discord server">
</a>

<br>

</div>

# 🧰 Features

- 🤖 **Shared BMad setup** — [workspace configuration](_bmad/config.toml), [team overrides](_bmad/custom/config.toml) and a [skills lockfile](skills-lock.json).
- 📋 **Agent and contributor rules** — [AGENTS.md](AGENTS.md) routes work to the owning repository and its checks.
- 🧩 **Coding tool profiles** — [OpenCode configuration](opencode.json) and separate BMad profiles for the tools each contributor uses.
- 🗂️ **Multi-repository workflow** — N-Zik Mobile leads its own tasks, including changes spanning its modules or sibling repositories.
- 🔁 **Optional automation** — BMad Loop and external tools can be configured locally.

## Local files and optional tools

- Everyone starts with the workspace `AGENTS.md` and the shared BMad configuration. Repository instructions apply to files owned by that repository.
- Each contributor can set their models and tools in `_bmad/custom/config.user.toml` and their own workflow guidance in `_bmad/custom/rules.user.toml`. Git ignores these personal files.
- If a coding tool stops discovering skills at the nested repository's Git root, open the workspace root or install the needed skills in that tool's user-level skill directory.
- BMad writes plans and tickets to `_bmad-output/`. To share planning history, give that directory its own Git repository as described in BMad's polyrepo guidance.
- BMad Loop is optional. Run `bmad-loop-setup` in the workspace to install the local orchestrator and register hooks for your chosen CLI. Complete its preflight for an active initiative and an appropriate code checkout before running a loop.
- Add external tools only when they are useful to the project. Document supported platforms, prerequisites and any machine-specific setup alongside each integration.

# 📖 Reference projects

These are read-only references. Read the upstream files online or clone only the references you need under the Git-ignored `docs/` directory.

| Project | Stars | Downloads |
| --- | --- | --- |
| [Cubic-Music](https://github.com/cybruGhost/Cubic-Music) · [README](https://github.com/cybruGhost/Cubic-Music/blob/main/README.md) · [Files](https://github.com/cybruGhost/Cubic-Music/tree/main) | [![GitHub stars](https://img.shields.io/github/stars/cybruGhost/Cubic-Music)](https://github.com/cybruGhost/Cubic-Music/stargazers) | [![GitHub downloads](https://img.shields.io/github/downloads/cybruGhost/Cubic-Music/total)](https://github.com/cybruGhost/Cubic-Music/releases) |
| [DESKTOP-CUBIC-MUSIC](https://github.com/cybruGhost/DESKTOP-CUBIC-MUSIC) · [README](https://github.com/cybruGhost/DESKTOP-CUBIC-MUSIC/blob/main/README.md) · [Files](https://github.com/cybruGhost/DESKTOP-CUBIC-MUSIC/tree/main) | [![GitHub stars](https://img.shields.io/github/stars/cybruGhost/DESKTOP-CUBIC-MUSIC)](https://github.com/cybruGhost/DESKTOP-CUBIC-MUSIC/stargazers) | [![GitHub downloads](https://img.shields.io/github/downloads/cybruGhost/DESKTOP-CUBIC-MUSIC/total)](https://github.com/cybruGhost/DESKTOP-CUBIC-MUSIC/releases) |
| [Kreate](https://github.com/knighthat/Kreate) · [README](https://github.com/knighthat/Kreate/blob/kreate3/README.md) · [Files](https://github.com/knighthat/Kreate/tree/kreate3) | [![GitHub stars](https://img.shields.io/github/stars/knighthat/Kreate)](https://github.com/knighthat/Kreate/stargazers) | [![GitHub downloads](https://img.shields.io/github/downloads/knighthat/Kreate/total)](https://github.com/knighthat/Kreate/releases) |
| [Metrolist](https://github.com/MetrolistGroup/Metrolist) · [README](https://github.com/MetrolistGroup/Metrolist/blob/main/README.md) · [Files](https://github.com/MetrolistGroup/Metrolist/tree/main) | [![GitHub stars](https://img.shields.io/github/stars/MetrolistGroup/Metrolist)](https://github.com/MetrolistGroup/Metrolist/stargazers) | [![GitHub downloads](https://img.shields.io/github/downloads/MetrolistGroup/Metrolist/total)](https://github.com/MetrolistGroup/Metrolist/releases) |
| [PixelPlayer](https://github.com/PixelPlayerHQ/PixelPlayer) · [README](https://github.com/PixelPlayerHQ/PixelPlayer/blob/master/README.md) · [Files](https://github.com/PixelPlayerHQ/PixelPlayer/tree/master) | [![GitHub stars](https://img.shields.io/github/stars/PixelPlayerHQ/PixelPlayer)](https://github.com/PixelPlayerHQ/PixelPlayer/stargazers) | [![GitHub downloads](https://img.shields.io/github/downloads/PixelPlayerHQ/PixelPlayer/total)](https://github.com/PixelPlayerHQ/PixelPlayer/releases) |
| [RiMusic](https://github.com/fast4x/RiMusic) · Archived · [README](https://github.com/fast4x/RiMusic/blob/master/README.md) · [Files](https://github.com/fast4x/RiMusic/tree/master) | [![GitHub stars](https://img.shields.io/github/stars/fast4x/RiMusic)](https://github.com/fast4x/RiMusic/stargazers) | [![GitHub downloads](https://img.shields.io/github/downloads/fast4x/RiMusic/total)](https://github.com/fast4x/RiMusic/releases) |
| [RiPlay](https://github.com/fast4x/RiPlay) · [README](https://github.com/fast4x/RiPlay/blob/main/README.md) · [Files](https://github.com/fast4x/RiPlay/tree/main) | [![GitHub stars](https://img.shields.io/github/stars/fast4x/RiPlay)](https://github.com/fast4x/RiPlay/stargazers) | [![GitHub downloads](https://img.shields.io/github/downloads/fast4x/RiPlay/total)](https://github.com/fast4x/RiPlay/releases) |
| [Square](https://github.com/Lelonio/Square) · [README](https://github.com/Lelonio/Square/blob/master/README.md) · [Files](https://github.com/Lelonio/Square/tree/master) | [![GitHub stars](https://img.shields.io/github/stars/Lelonio/Square)](https://github.com/Lelonio/Square/stargazers) | [![GitHub downloads](https://img.shields.io/github/downloads/Lelonio/Square/total)](https://github.com/Lelonio/Square/releases) |
| [vivi-music](https://github.com/vivizzz007/vivi-music) · [README](https://github.com/vivizzz007/vivi-music/blob/main/README.md) · [Files](https://github.com/vivizzz007/vivi-music/tree/main) | [![GitHub stars](https://img.shields.io/github/stars/vivizzz007/vivi-music)](https://github.com/vivizzz007/vivi-music/stargazers) | [![GitHub downloads](https://img.shields.io/github/downloads/vivizzz007/vivi-music/total)](https://github.com/vivizzz007/vivi-music/releases) |
| [PixelMusic](https://github.com/ianshulyadav/PixelMusic) · [README](https://github.com/ianshulyadav/PixelMusic/blob/main/README.md) · [Files](https://github.com/ianshulyadav/PixelMusic/tree/main) | [![GitHub stars](https://img.shields.io/github/stars/ianshulyadav/PixelMusic)](https://github.com/ianshulyadav/PixelMusic/stargazers) | [![GitHub downloads](https://img.shields.io/github/downloads/ianshulyadav/PixelMusic/total)](https://github.com/ianshulyadav/PixelMusic/releases) |

```sh
git clone --recurse-submodules https://github.com/cybruGhost/Cubic-Music.git docs/Cubic-Music
git clone --recurse-submodules https://github.com/cybruGhost/DESKTOP-CUBIC-MUSIC.git docs/DESKTOP-CUBIC-MUSIC
git clone --recurse-submodules https://github.com/knighthat/Kreate.git docs/Kreate
git clone --recurse-submodules https://github.com/MetrolistGroup/Metrolist.git docs/Metrolist
git clone --recurse-submodules https://github.com/PixelPlayerHQ/PixelPlayer.git docs/PixelPlayer
git clone --recurse-submodules https://github.com/fast4x/RiMusic.git docs/RiMusic
git clone --recurse-submodules https://github.com/fast4x/RiPlay.git docs/RiPlay
git clone --recurse-submodules https://github.com/Lelonio/Square.git docs/Square
git clone --recurse-submodules https://github.com/vivizzz007/vivi-music.git docs/vivi-music
git clone --recurse-submodules https://github.com/ianshulyadav/PixelMusic.git docs/PixelMusic
```

---

# 🤝 Contributing

- Start with the [contribution guide](CONTRIBUTING.md) and [agent rules](AGENTS.md).
- Report a workspace problem or propose an improvement through the [issue forms](https://github.com/N-Zik-Group/N-Zik-Workspace/issues/new/choose).
- Link related issues in pull requests. The [PR template](.github/PULL_REQUEST_TEMPLATE.md) includes verification and before/after evidence.
- Follow the [N-Zik roadmap](https://github.com/orgs/N-Zik-Group/projects/1) and see [workspace contributors](https://github.com/N-Zik-Group/N-Zik-Workspace/graphs/contributors).
- Read the [code of conduct](CODE_OF_CONDUCT.md), [support guide](SUPPORT.md), and [security policy](SECURITY.md).

### Before you create an issue

See the [pinned contributor notice](https://github.com/N-Zik-Group/N-Zik-Workspace/issues/1).

1. [Search existing issues](https://github.com/N-Zik-Group/N-Zik-Workspace/issues?q=is%3Aissue) to avoid duplicates.
2. Check that the issue is about the shared workspace. Report app behavior in [N-Zik Mobile](https://github.com/N-Zik-Group/N-Zik/issues/new/choose) or the relevant code repository.
3. Use the matching form and pick the affected area. For sensitive reports, follow the [security policy](SECURITY.md).

# 👀 Status

## 🛠️ Workspace checks

[![Workspace checks](https://github.com/N-Zik-Group/N-Zik-Workspace/actions/workflows/workspace-checks.yml/badge.svg)](https://github.com/N-Zik-Group/N-Zik-Workspace/actions/workflows/workspace-checks.yml)

## 🔄 Automation & Maintenance

[![Refresh contributor grids](https://github.com/N-Zik-Group/N-Zik-Workspace/actions/workflows/readme-contributors.yml/badge.svg)](https://github.com/N-Zik-Group/N-Zik-Workspace/actions/workflows/readme-contributors.yml)
[![Add labels](https://github.com/N-Zik-Group/N-Zik-Workspace/actions/workflows/add-labels.yaml/badge.svg)](https://github.com/N-Zik-Group/N-Zik-Workspace/actions/workflows/add-labels.yaml)

[Dependabot](.github/dependabot.yml) checks GitHub Actions for version updates every Wednesday.

[Labels](https://github.com/N-Zik-Group/N-Zik-Workspace/labels) · [Shared views](https://github.com/N-Zik-Group/N-Zik-Workspace/issues/views) · [Issues](https://github.com/N-Zik-Group/N-Zik-Workspace/issues) · [Pull requests](https://github.com/N-Zik-Group/N-Zik-Workspace/pulls) · [N-Zik roadmap](https://github.com/orgs/N-Zik-Group/projects/1)

[![Needs triage](https://img.shields.io/badge/Needs%20triage-FBCA04)](https://github.com/N-Zik-Group/N-Zik-Workspace/issues?q=is%3Aissue+is%3Aopen+label%3A%22needs+triage%22)
[![Open Bugs](https://img.shields.io/badge/Open%20bugs-D73A4A)](https://github.com/N-Zik-Group/N-Zik-Workspace/issues?q=is%3Aissue+is%3Aopen+label%3Abug)
[![Open Enhancement](https://img.shields.io/badge/Open%20enhancements-A2EEEF)](https://github.com/N-Zik-Group/N-Zik-Workspace/issues?q=is%3Aissue+is%3Aopen+label%3Aenhancement)
[![Documentation](https://img.shields.io/badge/Documentation-0075CA)](https://github.com/N-Zik-Group/N-Zik-Workspace/issues?q=is%3Aissue+is%3Aopen+label%3Adocumentation)
[![Open Pull Request](https://img.shields.io/badge/Open%20PRs-238636)](https://github.com/N-Zik-Group/N-Zik-Workspace/issues?q=is%3Apr+state%3Aopen)
[![Closed Pull Request](https://img.shields.io/badge/Closed%20PRs-8957E5)](https://github.com/N-Zik-Group/N-Zik-Workspace/issues?q=is%3Apr+state%3Aclosed)

Issue forms set `bug`, `enhancement`, or `documentation`. The **Add labels** workflow keeps the area label in sync with the form. New issues enter [Needs triage](https://github.com/N-Zik-Group/N-Zik-Workspace/issues?q=is%3Aopen+is%3Aissue+label%3A%22needs+triage%22). Maintainers remove `needs triage` after confirming the scope and next action.

# 👥 Contributors

<!-- project-contributors:start -->
<p align="center">
<a href="https://github.com/NEVARLeVrai"><img src="https://avatars.githubusercontent.com/u/63956787?v=4" width="54" height="54" alt="NEVARLeVrai" title="NEVARLeVrai" /></a>
</p>
<!-- project-contributors:end -->

# 🎖️ Credits

Made by the [N-Zik Group](https://github.com/N-Zik-Group) community. Project license: GPLv3. See [LICENSE](LICENSE).

The workspace uses the [BMad Method](https://github.com/bmad-code-org/BMAD-METHOD) and follows the contributor setup of [N-Zik Mobile](https://github.com/N-Zik-Group/N-Zik).
