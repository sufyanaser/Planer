<div align="center">

# Planer

**A focused, local-first visual planning workspace for Windows.**

Open → Draw → Connect → Organize → Explain → Export

![Version](https://img.shields.io/badge/version-0.1.0-2563eb)
![Platform](https://img.shields.io/badge/platform-Windows-0f172a)
![Tauri](https://img.shields.io/badge/Tauri-v2-24c8db)
![Development](https://img.shields.io/badge/status-active%20development-f59e0b)

</div>

> [!IMPORTANT]
> Planer is currently an early `0.1.0` baseline. The core workspace is functional, but the application is not yet a stable public release. Active development happens on `develop`; verified releases are promoted to `main`.

## What is Planer?

Planer is a lightweight desktop application for visual thinking, diagramming, and workflow planning. It combines the Excalidraw canvas engine with a dedicated project and multi-board workspace while keeping data on the user's device.

It is designed for work such as:

- flowcharts, mind maps, and concept maps;
- system, API, database, and user-flow diagrams;
- broadcast, studio, and production workflows;
- project architecture and feature planning;
- visual notes and technical explanations.

Planer is inspired by the speed and directness of modern infinite-canvas tools, but it is being developed as an independent product rather than an Excalidraw fork or a draw.io derivative.

## Available in `0.1.0`

### Workspace

- Infinite canvas powered by `@excalidraw/excalidraw`.
- Standard drawing, text, connector, selection, grouping, alignment, zoom, and editing tools provided by the canvas engine.
- Focused desktop shell with light and dark appearance modes.
- Project and active-board identity in the workspace header.

### Projects and boards

- Local project launcher with recent projects.
- Create, open, rename, and delete projects.
- Multiple boards inside each project.
- Create, switch, rename, duplicate, and delete boards.
- Independent scene data for every board.

### Local data and export

- Automatic local persistence through IndexedDB.
- Debounced autosave while editing.
- Export an entire project as `.planer` JSON.
- Export the active board as `.excalidraw` JSON.
- No account, login, cloud service, or network dependency for normal workspace use.

## Product model

A Planer project is a portable visual workspace containing its metadata, settings, and boards:

```text
NAS APP.planer
├── Overview
├── Architecture
├── User Flow
├── Database
└── Notes
```

The current `.planer` export is JSON-based. Import, packaged assets, migration guarantees, and a finalized public file specification remain future work; do not treat the `0.1.0` structure as a stable interchange contract yet.

## Privacy and offline behavior

Planer follows a local-first model:

- project state is stored in the application's local IndexedDB database;
- canvas changes are saved automatically on the device;
- no telemetry, analytics, account system, or cloud synchronization is implemented;
- deleting application data or browser/WebView storage may remove locally saved projects.

Until native file import and backup workflows are completed, export important projects regularly as `.planer` files.

## Installation

Planer targets Windows through Tauri v2. The repository includes CI configuration for NSIS and MSI installers, but `0.1.0` should be considered development software until a verified installer is published under [Releases](../../releases).

For development builds, follow the setup below.

## Development setup

### Requirements

- Node.js 20 or newer
- npm 10 or newer
- Rust stable toolchain
- Tauri v2 Windows prerequisites, including Microsoft C++ Build Tools and WebView2

See the official [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for platform-specific setup.

### Run the web workspace

```bash
git clone https://github.com/sufyanaser/Planer.git
cd Planer
git switch develop
npm ci
npm run dev
```

Vite serves the application at `http://localhost:1420` by default.

### Run the desktop application

```bash
npm run tauri dev
```

### Quality gates

Every meaningful change must pass both checks before it is committed or pushed:

```bash
npm run lint
npm run build
```

### Build Windows installers

On a configured Windows development machine:

```bash
npm run tauri build
```

Tauri produces the configured NSIS and MSI bundles under `src-tauri/target/release/bundle/`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build the production web bundle |
| `npm run lint` | Run ESLint with zero warnings allowed |
| `npm run preview` | Preview the production web build |
| `npm run tauri dev` | Run Planer in the Tauri desktop shell |
| `npm run tauri build` | Build native desktop installers |

## Architecture

```mermaid
flowchart TD
    A[Planer AppShell] --> B[Project Launcher]
    A --> C[Workspace]
    C --> D[Board Management]
    C --> E[Excalidraw Canvas]
    D --> F[Zustand Store]
    E --> F
    F --> G[IndexedDB Persistence]
    F --> H[Planer / Excalidraw Export]
```

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Desktop shell | Tauri v2 | Native Windows window and installer packaging |
| Interface | React 18 + TypeScript | Launcher, workspace, board bar, and contextual actions |
| Build system | Vite 7 | Development server and production frontend bundle |
| Canvas | Excalidraw 0.18 | Drawing and scene interaction engine |
| State | Zustand 5 | Project, board, theme, and active-view state |
| Persistence | IndexedDB | Local project storage and autosave |
| Icons | Lucide React | Application interface icons |

## Repository structure

```text
Planer/
├── .github/workflows/       # Quality checks and Windows packaging
├── docs/                    # Product and architecture documents
├── src/
│   ├── components/          # Launcher, workspace, canvas, and board UI
│   ├── services/            # Project creation and local persistence
│   ├── store/               # Zustand application state
│   ├── styles/              # Application styles
│   └── types.ts             # Project and board data contracts
├── src-tauri/               # Tauri configuration, Rust shell, and icons
├── CHANGELOG.md
└── package.json
```

## Development workflow

| Branch | Role |
| --- | --- |
| `develop` | Source of truth for active development |
| `main` | Verified stable versions only |

The project is developed in small operational phases:

1. make a focused change on `develop`;
2. run `npm run lint`;
3. run `npm run build`;
4. inspect Git status and the final diff;
5. bump the version when the change produces a new installed build;
6. update `CHANGELOG.md`;
7. commit and push only after all gates pass;
8. build and verify the Windows installer before promoting a release.

## Roadmap

### Foundation

- [x] Tauri, React, TypeScript, and Vite baseline
- [x] Project launcher and workspace shell
- [x] Excalidraw canvas integration
- [x] Project and multi-board state model
- [x] IndexedDB autosave baseline
- [x] `.planer` and `.excalidraw` export
- [ ] Verified Windows installer release
- [ ] Native project open/import and backup workflow

### Core product layer

- [ ] Stable `.planer` file specification and migrations
- [ ] Native filesystem persistence through Tauri
- [ ] Board reordering and project-level search
- [ ] PNG, SVG, PDF, and clipboard export workflows
- [ ] Grid and snap controls integrated into the Planer shell
- [ ] Automated tests and end-to-end desktop verification

### Structured planning

- [ ] Smart planning nodes
- [ ] Quick Connect
- [ ] Auto Layout
- [ ] Templates
- [ ] Search across boards

The complete product definition is documented in [`docs/PLANER_PRODUCT_BLUEPRINT_V1.md`](docs/PLANER_PRODUCT_BLUEPRINT_V1.md).

## Deliberate V1 boundaries

To protect speed and stability, V1 does not include accounts, cloud sync, team workspaces, real-time collaboration, chat, video, AI, a plugin marketplace, Kanban management, 3D, animation, or a presentation engine.

## Contributing

Planer is in active foundational development. Before proposing a large feature, open an issue to confirm that it fits the product scope and current phase. Keep pull requests focused and include the validation commands used.

Security issues must not be reported through a public issue. Use [GitHub's private vulnerability reporting](https://github.com/sufyanaser/Planer/security/advisories/new) instead.

## Changelog

Release history and notable changes are recorded in [`CHANGELOG.md`](CHANGELOG.md).

## License

No open-source license has been selected yet. Until a license is added, the repository is **not** implicitly open source and no permission is granted to copy, modify, or redistribute the code beyond rights provided by applicable law.

Legacy draw.io files and licensing metadata were removed when the current Planer architecture replaced the previous scaffold.

---

<div align="center">
  <strong>Planer</strong><br />
  Visual planning that stays focused and stays local.
</div>
