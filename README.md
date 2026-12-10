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
    We use AI to assist development with the <a href="https://github.com/bmad-code-org/BMAD-METHOD">BMad Method</a>.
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
> <details open>
>   <summary>Review and test AI-assisted changes before merging.</summary>
>   <p>Follow the affected repository's rules. Check permissions before enabling external tools or running BMad Loop unattended.</p>
> </details>
>
> Keep tokens, personal settings and local planning output out of commits.

# 📲 Installation

<a name="set-up-a-checkout"></a>

## 1. Clone the workspace

You need Git, Node.js 22+ with npm, [uv](https://docs.astral.sh/uv/getting-started/installation/) and a coding tool that supports skills.

```sh
git clone https://github.com/N-Zik-Group/N-Zik-Workspace.git
cd N-Zik-Workspace
```

## 2. Install BMad

Run this in your terminal from the workspace root. It downloads the skills and module versions recorded in [`skills-lock.json`](skills-lock.json).

```sh
npx --yes skills install --frozen-lockfile
```

To explicitly target Codex, OpenCode and Antigravity, use:

```sh
npx --yes skills install --frozen-lockfile --agent codex opencode antigravity
```

Open `N-Zik-Workspace` in one of those tools and type `bmad setup` **in its chat**. Answer any setup questions and wait for the summary. This step generates the local runtime from the restored skills and the shared `_bmad/` configuration. Use `bmad status` in chat to check the installation later.

## 3. Clone the project repositories

From the workspace root, clone only the projects you plan to work on. Each has its own Git history.

```sh
git clone --recurse-submodules https://github.com/N-Zik-Group/N-Zik.git
git clone --recurse-submodules https://github.com/N-Zik-Group/N-Zik-Desktop-Compagnon.git
git clone --recurse-submodules https://github.com/N-Zik-Group/N-Zik-Theme-Store.git
git clone --recurse-submodules https://github.com/N-Zik-Group/N-Zik-Website.git
```

Read each repository's instructions before working there. For a Mobile task spanning multiple repositories, use one BMad workflow and run the relevant checks from each affected repository.

To work on N-Zik's Obtainium catalog entries, clone the optional fork from the workspace root. It has its own Git history.

```sh
git clone https://github.com/NEVARLeVrai/apps.obtainium.page.git
```

If a checkout was cloned without submodules, run `git submodule update --init --recursive` from that checkout.

When you open `N-Zik-Workspace`, these repositories use its shared BMad setup. For an independent clone outside the workspace, make BMad available in that clone before starting a BMad workflow.

## 🔄 Update BMad

Run `git pull --ff-only` from the workspace root to retrieve shared changes. If `skills-lock.json` changed, rerun the restore command in step 2 to install the newly recorded versions. `--frozen-lockfile` always uses the versions recorded in that file.

To check for newer upstream BMad releases, ask for `bmad setup` again in chat. You can also run `npx bmad-method update` from the workspace root, then run `bmad setup` in chat to refresh the runtime. Review and commit any `skills-lock.json` changes you want other contributors to receive. See the [BMad update guide](https://docs.bmad-method.org/start/install-bmad/#update-an-installation).

## 🔁 BMad Loop (optional)

1. Finish step 2. In your Codex chat, ask for `bmad-loop-setup` and select **Codex** when asked which hooks to register. This installs the Loop executable with `uv` and creates `.bmad-loop/policy.toml` locally.
2. In that policy, set `name = "codex"` under `[adapter]` and `source = "tickets"` under `[stories]` for BMad v7. Open the Codex CLI in the workspace and approve the workspace and Loop hooks when prompted.
3. Before an automated run, select an active BMad initiative with tickets, start from a clean Git checkout and run `bmad-loop validate` from the workspace root.

To update the executable and its bundled skills later, ask for `bmad-loop-setup upgrade` in chat. See the [BMad Loop setup guide](https://github.com/bmad-code-org/bmad-loop/blob/main/docs/setup-guide.md).

---

<div align="center">

## 📚 Wiki

[![Ask DeepWiki](https://img.shields.io/badge/Ask-DeepWiki-8d5cff?style=flat)](https://deepwiki.com/N-Zik-Group/N-Zik-Workspace)

<br>

## 🌍 Community

Join the N-Zik Discord:

<a href="https://discord.gg/bneHC7QRje">
  <img src="https://discord.com/api/guilds/1345079801324634193/widget.png?style=banner2" alt="N-Zik Discord server">
</a>

<br>

</div>

# 🎧 Features

- 🤖 **Shared BMad setup**: [workspace configuration](_bmad/config.toml), [team overrides](_bmad/custom/config.toml) and a [skills lockfile](skills-lock.json).
- 📋 **Agent and contributor rules**: [AGENTS.md](AGENTS.md) routes work to the owning repository and its checks.
- 🧩 **Coding tool profiles**: [OpenCode configuration](opencode.json) and separate BMad profiles for the tools each contributor uses.
- 🗂️ **Multi-repository workflow**: N-Zik Mobile leads its own tasks, including changes spanning its modules or sibling repositories.
- 🔁 **Optional automation**: BMad Loop and external tools can be configured locally.

## ⚙️ Local settings

Set your own models and capabilities in `_bmad/custom/config.user.toml`, and personal rules in `_bmad/custom/rules.user.toml`. Git ignores those files and `_bmad-output/`.

# 📖 Reference projects

Browse upstream files online or clone reference projects into the Git-ignored `docs/` directory. RiMusic is archived and excluded from automatic reference updates.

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

<details open>
<summary>Clone reference projects</summary>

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

</details>

---

# 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, verification and pull requests.

# 👀 Status

[![Refresh contributor grids](https://github.com/N-Zik-Group/N-Zik-Workspace/actions/workflows/readme-contributors.yml/badge.svg)](https://github.com/N-Zik-Group/N-Zik-Workspace/actions/workflows/readme-contributors.yml)

## 🛠️ Build & Deployment

[![Workspace checks](https://github.com/N-Zik-Group/N-Zik-Workspace/actions/workflows/workspace-checks.yml/badge.svg)](https://github.com/N-Zik-Group/N-Zik-Workspace/actions/workflows/workspace-checks.yml)

## 🔄 Automation & Maintenance

[![Dependabot Updates](https://github.com/N-Zik-Group/N-Zik-Workspace/actions/workflows/dependabot/dependabot-updates/badge.svg)](https://github.com/N-Zik-Group/N-Zik-Workspace/actions/workflows/dependabot/dependabot-updates)

[![Add labels](https://github.com/N-Zik-Group/N-Zik-Workspace/actions/workflows/add-labels.yaml/badge.svg)](https://github.com/N-Zik-Group/N-Zik-Workspace/actions/workflows/add-labels.yaml)

### Shared roadmap automation

Workspace hosts the reusable workflows and scripts for the [N-Zik roadmap](https://github.com/orgs/N-Zik-Group/projects/1). Each repository keeps its own event and scheduled workflows, which call Workspace on `main` with that repository's permissions and roadmap secret.

When migrating a caller, publish the reusable workflows to Workspace first. Switch each caller and verify both workflows on GitHub before removing the previous shared implementation.

Run `node --test .github/scripts/roadmap.test.mjs .github/scripts/roadmap-discovery.test.mjs` from the Workspace root to test event routing and reconciliation.

# 👥 Contributors

<!-- project-contributors:start -->
<p align="center">
<a href="https://github.com/NEVARLeVrai"><img src="https://avatars.githubusercontent.com/u/63956787?v=4" width="54" height="54" alt="NEVARLeVrai" title="NEVARLeVrai" /></a>
</p>
<!-- project-contributors:end -->

# 🎖️ Credits

Made with ❤️ by the [N-Zik Group](https://github.com/N-Zik-Group) community · GPLv3 [LICENSE](LICENSE)
