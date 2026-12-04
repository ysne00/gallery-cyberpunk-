# NEON//VAULT

Cyberpunk 2077-themed photo gallery app. React Native + Expo + TypeScript.

## Screens
Gallery · Viewer (HUD metadata) · Filters (Glitch/Scanlines/Chroma/Neon) · Vault (PIN) · AI Search · Albums · Braindance (slideshow) · System Scan · Share (QR)

## Run
```bash
npm install
npx expo install --fix   # align package versions with your Expo SDK
npx expo start
```
Scan the QR with Expo Go.

## Theme
Colors and fonts live in `src/theme.ts` (yellow `#FCEE0A`, cyan `#00F0FF`, magenta `#FF2A6D`, Orbitron + Rajdhani).

## Roadmap (marked `TODO` in code)
- [ ] Load real photos (`expo-media-library`)
- [ ] Real filters (`@shopify/react-native-skia`)
- [ ] Secure PIN + biometrics (`expo-secure-store`, `expo-local-authentication`)
- [ ] AI search (on-device embeddings or vision API)
- [ ] Duplicate/blur detection
- [ ] Glitch screen transitions + sound
- [ ] Real share links + QR

## Push to GitHub
```bash
git init && git add . && git commit -m "feat: initial NEON//VAULT scaffold"
git branch -M main
git remote add origin https://github.com/<you>/neon-vault.git
git push -u origin main
```
