# Planer

Planer is a fast, local-first visual planning workspace for Windows. Open, draw, connect, organize, explain, and export without an account or cloud dependency.

> **Status:** `0.1.0` baseline. Active development happens on `develop`; stable desktop releases are promoted to `main` after verification.

## Highlights

- Infinite canvas powered by the Excalidraw engine.
- Multiple boards inside one visual-planning project.
- Local IndexedDB persistence with automatic saving.
- `.planer` and `.excalidraw` exports.
- Light and dark appearance modes.
- Native Windows packaging through Tauri v2.

## Stack

- Tauri v2
- React + TypeScript + Vite
- `@excalidraw/excalidraw`
- Zustand
- Lucide

## Development

```bash
npm install
npm run dev
```

Quality gates:

```bash
npm run lint
npm run build
```

Desktop development requires the Rust and Tauri system prerequisites:

```bash
npm run tauri dev
```

## Branches

- `develop` is the source of truth for active development.
- `main` contains stable releases only.

## Product scope

See [`docs/PLANER_PRODUCT_BLUEPRINT_V1.md`](docs/PLANER_PRODUCT_BLUEPRINT_V1.md).

## License

Planer licensing is pending a project-owner decision. Legacy draw.io licensing and citation files were removed with the legacy scaffold.

## Security and conduct

- Report vulnerabilities privately using [GitHub Security Advisories](../../security/advisories/new).
- Participation is governed by the [Code of Conduct](CODE_OF_CONDUCT.md).
