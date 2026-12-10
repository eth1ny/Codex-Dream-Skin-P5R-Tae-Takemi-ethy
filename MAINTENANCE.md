# Takemi v3 maintenance

## Canonical sources

- `runtime/takemi.css` and `runtime/takemi-renderer.js` own the shared Takemi visual behavior.
- `runtime/` and `tools/selectors.json` compile through `node tools/sync-runtime-assets.mjs`; verify with `--check`.
- `windows/` and `macos/` contain the independent managers and their build scripts.
- `theme-package/` is the exact 15-file ZIP input. Its `compat/` payload must match the generated Windows runtime, allowing only line-ending differences. Preserve its binary Git attributes: FILE-HASHES describes the actual released bytes.
- `takemi-release.json` owns the downstream release number separately from the six synchronized upstream engine-version sources. The current release and engine are both 1.5.26; v3 denotes the delivery batch. Keep release tags aligned with the installed update-check version.

## Validation

1. Run shared sync checks, both platform payload checks and `node tools/check-takemi-package.mjs`.
2. Run the Node suites in `macos/tests`, `windows/tests` and `tools`; native Windows PowerShell/.NET and macOS shell/Swift checks run on their respective hosts in CI.
3. Run `tools/takemi-browser.mjs` with Playwright 1.65.2. It covers both compiled platforms, Chinese/English, sidebar/window variants, Chat/Work, settings and Dot. Isolated rendering is not a substitute for native visual confirmation.
4. On both platforms, preview the exact final payload in Codex, including theme selection/restore, settings, Dot and native controls. Do not record or commit account/chat data.
5. Build clean ZIP with `python tools/package-takemi-theme.py --output dist`. Confirm its 15 entries, hashes and executable Mac launchers. Build Setup/DMG from the same release source.

## Publication

Use an independent release branch and bilingual version notes. CI builds all three distributions from the checked-out source. Review its checks and use artifacts from the exact commit selected for the downstream tag; never derive the tag from the fixed engine VERSION.

For v1.5.26, publish the three named assets from `takemi-release.json` and `SHA256SUMS.txt`. Before publishing, verify the release does not already exist publicly, tag/commit identity, file sizes, all digests and DMG mounted-signature/payload checks. After publishing, verify public asset metadata and download hashes. Do not overwrite a public release or tag. `release.yml` is a manual read-only verification workflow; publication is a maintainer action after CI and user acceptance.

Legacy v1 installers and patchers are no longer current entry points. Their prior source remains in Git history and old release tags. See README for current ZIP / EXE / DMG usage.

## Compatibility limits

Prefer semantic markers and centralized selectors over translated text or repeated source-string patches. Unknown ZIP manager versions must fail closed. Keep atomic backup/restore behavior and preserve the original manager's active theme. Independent managers avoid upstream manager replacement but do not guarantee compatibility with arbitrary future Codex changes. Never modify official app archives, signatures, ACLs or system security settings.
