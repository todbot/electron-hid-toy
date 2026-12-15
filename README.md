# electron-hid-toy

A simple Electron app to experiment with `node-hid`.

Also see
[electron-hid-test-erb](https://github.com/todbot/electron-hid-test-erb)
for a test using
[electron-react-boilerplate](https://github.com/electron-react-boilerplate/electron-react-boilerplate/)

![screenshot](./screenshot.png)

Tested on Electron v45. Originally tested on Electron v1.2.6.

To use:
```
npm install
npm run dev
```

To build the application:
```
npm install
npm run dist
```

How it works:
- `src/main` -- main process. The only place `node-hid` is loaded.
  Exposes the device list over IPC.
- `src/preload` -- exposes `window.hidToy` to the renderer
  via `contextBridge`
- `src/renderer` -- React UI. Sandboxed, no Node.js access.

Notes:
- On MacOS, running `npm run dist` will attempt to sign and notarize
  the app. This takes several minutes and requires setting the
  environment variables:
   - `APPLE_ID` -- developer Apple ID
   - `APPLE_APP_SPECIFIC_PASSWORD` -- app-specific password for
     above Apple ID
   - `APPLE_TEAM_ID` -- team ID, as shown at
     https://developer.apple.com/account under "Membership details"

- To build an unsigned app for local testing, use `npm run dist:dir`

- This project is built with https://electron-vite.org/
  and https://www.electron.build/
- This project originally leaned heavily on
  https://github.com/electron-userland/electron-webpack-quick-start,
  https://github.com/b52/electron-es6-react
  and http://electron.rocks/electron-builder-explained/
