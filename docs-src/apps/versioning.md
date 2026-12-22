# App versioning

Bump `version` in your App's `__EXTENSION_META__` (its `extension.json`, if you build from one) whenever you change it. ScriptoHub, Studio and the board use it to decide whether an update is available.

## Format

A version is an array of three numbers, `[major, minor, patch]`:

```json
"version": [1, 2, 0]
```

## Before you publish

- [ ] Bump `version` in `extension.json`.
- [ ] Test the App with the change.
- [ ] Commit the code and the version bump together.

Use a patch bump for a fix and a minor bump for a feature.

## Why it matters

- As Studio starts, it replaces an App kept in the browser when ScriptoHub has a newer version. One published while Studio is open shows **Update** in **Browse** once Studio fetches the list again: when it is reloaded, or with **Check again** in **Software update**.
- The board records the installed version in `/lib/ext/registry.json`. Browse offers **Update the board** only when the browser's version is newer than the board's, and an install leaves a board that already has the version alone.
- Without a bump, browsers keep running the code they've already stored, and boards keep their files.
