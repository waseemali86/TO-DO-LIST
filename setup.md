# Flow — Desktop App (Electron) Setup Guide

This turns your existing "Flow" to-do app (index.html, style.css, script.js) into a real installable desktop app for Windows, macOS, and Linux — no code changes needed to your app itself.

## Folder structure
```
flow-desktop/
├── package.json     ← Electron config (already set up)
├── main.js          ← Electron entry point (already set up)
├── index.html       ← your existing app
├── style.css        ← your existing app
├── script.js        ← your existing app
└── icon.png         ← optional, add a 256x256 PNG for your app icon
```

## Step 1 — Install Node.js
If you don't have it already, download from https://nodejs.org (LTS version). Check it worked:
```bash
node -v
npm -v
```

## Step 2 — Install dependencies
Open a terminal inside the `flow-desktop` folder and run:
```bash
npm install
```
This downloads Electron and electron-builder (takes a minute, ~200MB).

## Step 3 — Run it as a desktop app (development mode)
```bash
npm start
```
A window should pop up running your to-do app — same UI, same functionality, now in its own window instead of a browser tab.

## Step 4 — Build an installable app
When you're ready to package it into a real installer:
```bash
npm run dist
```
This creates a `dist/` folder with:
- **Windows**: a `.exe` installer (NSIS)
- **macOS**: a `.dmg` file
- **Linux**: an `.AppImage` file

Note: electron-builder builds for your current OS by default. To build a Windows `.exe` from Mac/Linux (or vice versa), you'd need additional cross-build setup — for a student/internship project, building on your own OS is usually enough.

## Optional — Add your own icon
Drop a `icon.png` (ideally 256x256 or 512x512) into the `flow-desktop` folder. `main.js` already references it.

## Notes
- `localStorage` still works exactly the same inside Electron — your tasks will persist between app launches.
- `autoHideMenuBar: true` in `main.js` hides the default File/Edit/View menu bar for a cleaner look. Remove that line if you want the menu back.
- If you want to publish this on GitHub as a separate showcase (not the internship submission repo), a good repo name would be `flow-todo-desktop`.