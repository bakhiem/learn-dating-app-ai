---
name: upgrade-expo
description: Guides upgrading Expo SDK versions and fixing common dependency issues. Use when the user asks to upgrade Expo, migrate an Expo SDK version, or mentions `npx expo install`, `expo-doctor`, `expo prebuild`, or related upgrade/migration steps.
---

# Upgrade Expo

## When to use
Use this skill when the user asks how to upgrade Expo SDK / React Native dependencies, run `expo-doctor`, or complete Expo migration steps.

## Quick start
1. Upgrade Expo and dependencies:
   ```bash
   npx expo install expo@latest
   npx expo install --fix
   ```
2. Run diagnostics:
   ```bash
   npx expo-doctor
   ```
3. Clear caches and reinstall:
   ```bash
   npx expo export -p ios --clear
   rm -rf node_modules .expo
   watchman watch-del-all
   ```

## Breaking changes checklist
Review release notes for the target SDK and scan for breaking changes in:
- Removed APIs (and updated import paths)
- Native module changes requiring prebuild
- Navigation behavior after upgrade (especially if using Expo Router)
- Camera/audio/video features after upgrade

## Determine whether you need a native prebuild
First check if your project has `ios/` and/or `android/` directories:
- If neither exists, your project likely uses CNG (Continuous Native Generation) and native projects are generated at build time. In that case, you can skip the “prebuild” step below.
- If `ios/` and/or `android/` exists, run a clean prebuild if required by the upgrade.

If native changes are needed:
```bash
npx expo prebuild --clean
```

## Clear caches (bare workflow only)
These steps apply when `ios/` and/or `android/` directories exist.

- iOS cocoapods cache:
  ```bash
  cd ios && pod install --repo-update
  ```
- Xcode derived data:
  ```bash
  npx expo run:ios --no-build-cache
  ```
- Android Gradle cache:
  ```bash
  cd android && ./gradlew clean
  ```

## Cleanup / housekeeping
- If using Expo SDK +54+, ensure React Compiler is configured (via `experiments.reactCompiler` in `app.json`) if needed.
- Remove `sdkVersion` from `app.json` so Expo manages it automatically.
- Remove implicit packages from `package.json` if present: `@babel/core`, `babel-preset-expo`, `expo-constants`.
- If `babel.config.js` only contains `babel-preset-expo`, remove it.
- If `metro.config.js` only contains Expo defaults, remove it.

## Common deprecated packages to watch
- `expo-av` -> `expo-audio` and `expo-video`
- `expo-permissions` -> individual permission APIs
- `@expo/vector-icons` -> `expo-symbols` (SF Symbols)
- `AsyncStorage` -> `expo-sqlite/localStorage/install`
- `expo-app-loading` -> `expo-splash-screen`

## Post-upgrade validation
Run the app and key routes/features in dev mode, then confirm:
- Auth/navigation flows still work
- Any storage/data layer still loads correctly
- Media features (camera/audio/video) behave as expected

## References
- Source guide: [expo/skills upgrading-expo SKILL.md](https://github.com/expo/skills/blob/main/plugins/expo/skills/upgrading-expo/SKILL.md)

