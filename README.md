# Planer

Planer is a fast, local-first visual planning workspace for Windows. It combines a focused desktop shell with the Excalidraw canvas engine and a project model that supports multiple boards.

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
