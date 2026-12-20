<div align="center">

<img src="assets/G-paster-icon.png" width="88" alt="G-paster" />

# G-paster

**Find something you copied earlier. Save the things you use every day.**

A local-first clipboard manager for macOS and Windows with searchable screenshots and reusable text and image snippets.

[简体中文](README.md) · [Download for macOS](https://github.com/Gerahamu/G-paster/releases/tag/v1.10) · [Download for Windows](https://github.com/Gerahamu/G-paster/releases/tag/v1.1.0-windows)

<img src="docs/readme/search-and-save.gif" width="400" alt="Searching clipboard history for feedback, opening the bookmark action and saving the matching reply under Replies" />

<sub>Recorded in G-paster on macOS with sample clipboard data.</sub>

</div>

## Try it in a minute

1. Copy a line you often reuse, such as “Thanks for the feedback! I’ll send a revised draft today.” Copy another item.
2. Open the clipboard panel and search for **feedback**. Select the matching row to copy it again, or click its bookmark to keep it.
3. Enter **Replies** in the category field and select **Save**. Open **Phrases** to find the reply by category.

History includes text, links, images and file references. Drag an image or file into another app to use it. Files are referenced by default. You can opt into keeping local copies in settings.

## Install and capture

| Platform | Download | Capture shortcut | Text recognition |
| --- | --- | --- | --- |
| macOS on Apple Silicon | [v1.10 ZIP](https://github.com/Gerahamu/G-paster/releases/download/v1.10/G-paster-v1.10-macos-arm64.zip) | Control + V | Apple Vision |
| Windows x64 | [v1.1.0 installer or portable EXE](https://github.com/Gerahamu/G-paster/releases/tag/v1.1.0-windows) | Ctrl + Shift + F9 | Windows OCR, using installed recognition languages |

**macOS.** Unzip the archive, move G-paster to Applications and launch it. Press **Control + C** to show or hide the panel. To capture a region, grant G-paster access under System Settings → Privacy & Security → Screen & System Audio Recording. Reopen the app if prompted. This build is ad-hoc signed and has not been notarized by Apple. Gatekeeper may block first launch. Intel Macs are unverified.

**Windows.** Run the installer or open the portable executable. Both builds lack Authenticode signatures. See the [Windows validation notes](https://github.com/Gerahamu/G-paster/blob/v1.1.0-windows/docs/release-validation-windows-v1.1.0.md) for tested configurations.

Use the capture shortcut to select a window or drag a rectangle. Adjust the selection, then save the image or copy the recognized text. Background recognition makes text inside clipboard images, screenshots and image phrases searchable. Shortcuts are configurable.

### Upgrading on macOS

Quit G-paster from the menu bar, replace the app in its existing Applications location, then open that copy. Keep the Application Support folder. For a backup, copy that folder to a private location while the app is closed.

If screen recording is enabled but capture is denied after an update, quit and reopen the app first. Ad-hoc signatures can change between builds. Under **Privacy & Security → Screen & System Audio Recording**, remove only G-paster, add the current copy with **+**, allow access and reopen when prompted. Contact your administrator if a policy restricts capture.

In the **unreleased v1.10.1 build**, right-click the menu bar icon and choose **Check screen recording access…** to see the version, app path and available signing details. **Show in Finder** identifies the running copy. This check does not capture the screen. If access is allowed, try **Capture region** from the menu to rule out a shortcut conflict and check connected displays.

### Verify a download

On macOS, place the ZIP and `SHA256SUMS.txt` from the same release in one folder. Run `shasum -a 256 -c SHA256SUMS.txt` there and look for `OK` next to the ZIP. On Windows, run `Get-FileHash .\Gpaster-Setup-1.1.0-win-x64.exe -Algorithm SHA256` in PowerShell and compare the result with the matching line in `SHA256SUMS-Windows-1.1.0.txt`. Substitute the portable filename if needed. Matching hashes verify file integrity, not publisher identity.

## Local data

G-paster stores history, saved images and recognized text locally. On macOS the data folder is `~/Library/Application Support/G-paster/`. Treat it as sensitive. Clearing history removes the corresponding app-managed records and images. It leaves original files referenced by those records in place. OCR entries are removed with their records. Settings include history limits, launch at login, window behavior and light, dark or system appearance.

## Build from source

The default development line builds on [macOS v1.10](https://github.com/Gerahamu/G-paster/tree/v1.10) and includes unreleased changes. For Windows, use the [Windows v1.1.0 source](https://github.com/Gerahamu/G-paster/tree/v1.1.0-windows) and its platform-specific packaging scripts.

On macOS, install Node.js 24 and Xcode Command Line Tools. Compile the Swift helper for OCR and window selection.

```sh
git clone https://github.com/Gerahamu/G-paster.git
cd G-paster
npm ci
npm run typecheck
npm test
npm run build
mkdir -p work
swiftc -O native/ocr.swift -o work/gpaster-ocr
```

Quit any running G-paster instance and use sample clipboard contents. A temporary profile isolates app files but still reads the system clipboard.

```sh
profile="$(mktemp -d)" && GPASTER_DEV_USER_DATA="$profile" npm run desktop
```

For an ad-hoc signed Apple Silicon test build, run `npm run package:mac:adhoc`. See the [macOS packaging script](scripts/package-macos.mjs) for signing requirements.

## Contribute

Read the [contribution guide](CONTRIBUTING.md) or [report a bug](https://github.com/Gerahamu/G-paster/issues/new) in English or Chinese. Reproduce problems with synthetic data. Keep personal screenshots, history files and OCR indexes out of public reports.

[Changelog](CHANGELOG.md) · [Releases](https://github.com/Gerahamu/G-paster/releases) · [MIT license](LICENSE)
