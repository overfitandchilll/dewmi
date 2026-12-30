# Dewmi 🌱

A cozy iPhone app for celebrating little wins.

Most to-do apps show you what you haven't done. Dewmi is a "done" list: every small win drops a sparkle into a glass jar, and a little dewdrop called Tilly grows with it.

![Four Dewmi screens: the daily hello, the jar, the garden and the weekly recap](docs/screens.png)


https://github.com/user-attachments/assets/35fdcf1e-c422-460c-b2a9-f31800cc4e7b


## What it does

- **My jar:** add a win, with a photo if you like, and watch Tilly grow, bounce and smile.
- **Daily hello:** a new affirmation each day, plus a win from your past.
- **Garden:** every week grows its own Tilly, and a new one starts each Monday.
- **Weekly recap:** your week becomes a set of slides, with collages, hearts, flowers and instant photos, ready to save or share.
- **Little sounds:** soft chimes, and an opening lullaby made from my own voice.
- **Save my garden:** pack every win and photo into one file, and bring them back anytime.

## Private by design

There is no account, no server, no ads and no tracking. Wins and photos stay on your phone unless you share them, save a garden file or back up your phone.

## How it's built

- **React Native** and **Expo SDK 58**, in plain JavaScript
- **react-native-svg** for Tilly, who is drawn with math instead of images, so she can grow with every win
- **AsyncStorage** for wins and **expo-file-system** for photos
- **react-native-view-shot** to turn recap slides into 1080 x 1350 pictures
- A small file format for garden backups that copies one photo at a time, so large gardens don't fill up the phone's memory

| File | What's inside |
| --- | --- |
| `App.js` | Holds the wins and decides which screen to show |
| `src/wins.js` | Saving, loading and working out weeks |
| `src/shapes.js`, `src/TillyJar.js` | The math and drawing behind Tilly and her jar |
| `src/Slides.js`, `src/PhotoShapes.js` | The recap slide designs |
| `src/backup.js` | Saving and restoring a garden |

## Run it yourself

You need [Node.js](https://nodejs.org) and the Expo Go app on your phone, signed in to the same free Expo account as your computer.

```bash
npm install
npx expo login
npx expo start
```

Then scan the code with your phone.

## Status

Dewmi works on my iPhone and is still a personal project. It isn't on the App Store.

## About

Designed and built by Manasa Prakash. This was my first mobile app, and I used Claude, Anthropic's AI Assistant, to help with debugging and connectors.

The app started from Expo's blank template. Its license is in `docs/expo-template-license.txt`. Everything else, including Tilly, the icon and the sounds, is © 2026 Manasa Prakash.
