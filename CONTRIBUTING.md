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

## Submit a change

Keep the change focused. Include a regression test for a fix, the commands you ran, and any untested platform or permission flow. Register new test files in both the compile and execution lists in `package.json`. For changes involving deletion, check the saved state after reopening. Use synthetic screenshots for interface changes.
