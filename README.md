# Camera-expo

A learning project that explores the [`expo-camera`](https://docs.expo.dev/versions/v55.0.0/sdk/camera/) API in an Expo Router app. Each feature is built as a small, self-contained demo on its own git branch.

Built with Expo SDK 55, React Native 0.83, React 19, Expo Router (native tabs), and TypeScript.

## Branches

The branches are stacked: each one starts from the previous one. Each branch **replaces** the Camera screen ([src/app/camera.tsx](src/app/camera.tsx)) with a new demo, so check out a branch to see that feature.

| Branch | Feature | What the Camera tab does |
| --- | --- | --- |
| [`main`](https://github.com/MithuBitz/camera-expo/tree/main) | Photo, video, barcode | Scans barcodes and QR codes (QR, EAN, UPC, Code 128 and more), shows the result, and offers an **Open link** button for URLs. The photo and video code from earlier commits is still in the file but commented out. |
| [`flash-torch`](https://github.com/MithuBitz/camera-expo/tree/flash-torch) | Flash and torch | Switches the flash between off, on and auto, turns the torch on and off, and takes a photo so you can see the flash fire. |
| [`zoom-flip`](https://github.com/MithuBitz/camera-expo/tree/zoom-flip) | Zoom and flip | Switches between the front and back cameras (the front preview is mirrored) and zooms in or out in 10% steps. |
| [`save-to-gal`](https://github.com/MithuBitz/camera-expo/tree/save-to-gal) | Save to gallery | Takes a photo, shows a preview, and saves it to the device gallery with `expo-media-library`. Handles denied permissions by linking to Settings. |

History on `main`, oldest first: take picture → record video → barcode scanning.

```bash
git checkout <branch-name>
```

## Project structure

```
src/
  app/                 # Expo Router routes (each file is a screen)
    _layout.tsx        # root layout, renders the tab navigator
    index.tsx          # Home tab
    explore.tsx        # Explore tab
    camera.tsx         # Camera tab (the demo for the current branch)
  components/          # app-tabs (native tabs), themed-text, themed-view
  hooks/               # use-camera, use-color-scheme, use-theme
  constants/           # theme colors and fonts
```

Camera and microphone permissions are set up through the `expo-camera` config plugin in [app.json](app.json).

## Getting started

This project uses [Bun](https://bun.sh) (`bun.lock`).

1. Install dependencies:

   ```bash
   bun install
   ```

2. Start the dev server:

   ```bash
   bunx expo start
   ```

3. Open the app on a physical device. Simulators and emulators have no real camera, so most features will not work there.

The project includes `expo-dev-client`, so use a [development build](https://docs.expo.dev/develop/development-builds/introduction/):

```bash
bunx expo run:android        # or: bunx expo run:ios
# or build in the cloud with EAS
bunx eas-cli build --profile development
```

EAS build profiles (`development`, `preview`, `production`) are defined in [eas.json](eas.json).

## Scripts

```bash
bunx expo lint        # lint
bunx tsc --noEmit     # type-check
bunx expo-doctor      # check dependencies and config
```

## Notes

- On `zoom-flip`, the screen only shows the camera if camera permission was already granted. Grant it on another branch first, or in the device settings.
- Photos are saved to the app cache until you save them to the gallery on `save-to-gal`.

## Learn more

- [Expo Camera docs (SDK 55)](https://docs.expo.dev/versions/v55.0.0/sdk/camera/)
- [Expo Media Library docs (SDK 55)](https://docs.expo.dev/versions/v55.0.0/sdk/media-library/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
