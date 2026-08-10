# Contributing

## Branch and scope

1. Branch from `develop`.
2. Keep each pull request focused on one coherent change.
3. Discuss large product or data-format changes in an issue before implementation.
4. Preserve local-first behavior, project data, autosave, and existing `.planer` exports.
5. Do not merge directly to `main`; it is the verified release source.

## Validation

Run before opening a pull request:

```bash
npm ci
npm run check:version
npm run lint
npm run build
```

When Rust or Tauri configuration changes, also run:

```bash
cargo check --manifest-path src-tauri/Cargo.toml
npm run tauri build
```

Include screenshots for visible UI changes. For persistence changes, describe the create, autosave, close, reopen, export, and recovery checks performed.

## Release boundary

Feature and fix pull requests target `develop`. A release is prepared separately, with synchronized npm, Cargo, and Tauri versions, an updated changelog, green CI, and verified Windows installers before promotion to `main`.
