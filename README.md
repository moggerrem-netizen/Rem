# Rem Music Player (APK-Ready Vite + PWA Project)

## Option 1: Easiest Way (Vercel + PWABuilder -> APK)
1. Upload this folder to GitHub or drag it to https://vercel.com / https://app.netlify.com to deploy for free.
2. Copy your live HTTPS URL (e.g. `https://rem-music-player.vercel.app`).
3. Go to https://www.pwabuilder.com, paste your URL, and click **Package for stores -> Android** to download your `.apk` file.
4. Transfer the `.apk` to your Android phone and install it.

## Option 2: Build Locally with Capacitor (Android Studio)
```bash
npm install
npm run build
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "Rem Music Player" com.rem.musicplayer --web-dir=dist
npx cap add android
npx cap sync
npx cap open android
```
Inside Android Studio, click **Build -> Build Bundle(s) / APK(s) -> Build APK(s)**.
