# Contributing to G-paster

Issues and pull requests in English or Chinese are welcome. 欢迎使用中文或英文反馈。

## Reproduce a bug safely

Include the OS version, CPU, G-paster version or commit, and exact steps with expected and actual results. On Windows, specify portable or installed. For OCR, try a new image containing only “Sample 123” and report whether the image appears and whether searching for “123” finds it.

**Never attach your history, OCR index, preferences folder, private paths or real clipboard contents.** Use fabricated examples. For a security concern, use GitHub’s private reporting option if available. Otherwise request a private contact from the maintainer without posting sensitive details or reproduction steps publicly.

## Work on the correct source

This branch covers macOS. For Windows, start from [the Windows release branch](https://github.com/Gerahamu/G-paster/tree/release/windows-v1.1.0) and identify the target in the PR. Do not assume the macOS Vision helper is available on Windows.

On macOS with Node.js 24 and Xcode Command Line Tools, run:

```sh
npm ci
npm run typecheck
npm test
npm run build
mkdir -p work
swiftc -O native/ocr.swift -o work/gpaster-ocr
```

The unit tests use synthetic fixtures. CI skips install scripts because it does not launch Electron. For a manual check, quit other G-paster instances and use a disposable account with a synthetic clipboard. Run the following in the same shell:

```sh
profile="$(mktemp -d)" && GPASTER_DEV_USER_DATA="$profile" npm run desktop
```

This isolates app storage only. The system clipboard, shortcuts and screen permissions are still shared with the current account. Inspect the scripts before running desktop tests.

## macOS signing continuity

Keep the bundle ID `com.gpaster.desktop` and the same Developer ID team across releases. Set `GPASTER_MAC_TEAM_ID` to the expected ten-character team ID to catch a misconfigured signing identity. For an upgrade, set `GPASTER_MAC_PREVIOUS_APP` to an independently stored, trusted previous .app outside the output folder. The packager verifies its signature and checks the new app against the previous designated requirement. A mismatch fails the check. The check reads the apps, never the privacy database.

Ad-hoc signatures usually bind access to a single build. A new build or the first switch to Developer ID can require fresh consent. Use `npm run package:mac:adhoc` only for isolated QA. Do not test a second copy against a live profile or change a user's permissions during automated tests.

## Submit a change

Keep the change focused. Include a regression test for a fix, the commands you ran, and any untested platform or permission flow. Register new test files in both the compile and execution lists in `package.json`. For changes involving deletion, check the saved state after reopening. Use synthetic screenshots for interface changes.
