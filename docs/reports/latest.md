# Disk clean-up after the Mac froze — 2 Dec 2026

**Free space: 4.9 GB before, 14 GB after** (`df -h /`: 228 GB disk, 14 GB available,
53% used). Nothing you listed as "never delete" was touched. The project is ready to
restart once the website's packages are reinstalled (below).

## What filled the disk

**Leftover temporary copies of Chrome**, in macOS's temporary folder
(`/private/var/folders/…/X/com.google.Chrome.code_sign_clone`).

- **How they're made:** Chrome makes one each time it starts and removes it when it
  quits normally.
- **Why they stayed:** the test browser I started for checks on the dev website was
  stopped abruptly, so its copies stayed: 14 of them since 1 Nov.
- **How much space:** each one is listed as 2.1 GB, but they share most of their space
  with Chrome itself. Removing all 14 freed about 3.6 GB.
- **From now on:** I close the test browser properly and check that folder afterwards.
  This is saved in my notes and in README §13.

## Removed (all of it rebuilds itself)

| What | About | Comes back with |
| :--- | ---: | :--- |
| Chrome's leftover copies (none in use, Chrome not running) | 3.6 GB | Chrome, when needed |
| `~/Library/Caches`, apart from the running apps' caches (VS Code, Xcode, the Claude app, Claude Code) and Apple's own small ones | 2.3 GB | each app |
| npm cache (`~/.npm`) | 1.7 GB | `npm ci` |
| pub (Flutter) cache (`~/.pub-cache`) | 0.8 GB | `flutter pub get` |
| `web/node_modules` and `web/.next` | 0.5 GB | `npm ci`, then a build or `npm run dev` |
| Homebrew's cache, unavailable simulators, my scratchpads, the Bin, and the ChatGPT installer in Downloads | small | not needed |

**Nothing to remove:**

- **Already empty:** Xcode DerivedData, iOS DeviceSupport, Gradle and CocoaPods.
- **Kept:** `app/build` holds only the release folders.

A few npm cache files belong to the Mac's administrator account, so I couldn't remove
them. They're small and harmless.

## Kept, as you said

- `~/.secrets` and the env files;
- `app/config/*.json`;
- the release builds (`app/build/ios-release`, `android-release`) and Xcode's Archives
  (1.7 GB);
- `docs/`, `supabase/` and git;
- Documents, Desktop, Photos, Movies and Downloads.

`flutter clean` was not run.

## Waiting for your yes (over 1 GB, not on your list)

| What | Size | What it is | Backed up? |
| :--- | ---: | :--- | :--- |
| **Old VS Code extension copies** (`~/.vscode/extensions`) | **10.6 GB** | 31 older versions that VS Code has already marked obsolete, mostly 7 old ChatGPT extensions of about 1 GB each and 11 old Claude Code ones. **Simplest:** quit VS Code and open it again, and it removes them itself. Or I delete them with your yes. | Not needed: the current versions stay |
| **VS Code's downloaded extension installers** (`~/Library/Application Support/Code/CachedExtensionVSIXs`) | 4.8 GB | Copies of installers VS Code keeps. Safe to delete with VS Code quit. | Not needed |
| **Claude app's virtual machine** (`~/Library/Application Support/Claude/vm_bundles`) | 13 GB | The Claude desktop app's sandbox for running tasks. It downloads again if needed. The Claude app is running now. | Not needed (re-downloads) |
| **Codex** (`~/.codex/sessions` 1.5 GB, `~/.cache/codex-runtimes` 1.6 GB) | 3.1 GB | Codex's saved conversations, and its downloaded tools | Conversations: not backed up |
| **Android emulator** (`~/.android/avd`) and its system image (`~/Library/Android/sdk/system-images`) | 6.1 + 3.1 GB | The Pixel 8 test phone. Kept on purpose on 18 Nov. | Not needed (Android Studio rebuilds it) |
| **Chrome's own profile** (`~/Library/Application Support/Google/Chrome`) | 7.4 GB | Your Chrome: sign-ins, history, bookmarks. **I'd leave it.** | Chrome Sync, if it's on |
| **Claude Code history** (`~/.claude/projects`) | 2.7 GB | Past session records and my memory notes. **I'd leave it.** | No |

In Downloads (under 1 GB, so just for you to know): **"Unconfirmed 550049.crdownload"**
(516 MB, 30 Nov). It's a download that never finished, and I left it.

**My suggestion:** restarting VS Code alone should free about 10 GB. Restart it, and say
yes to the installers (4.8 GB) and the Claude virtual machine (13 GB), and you'd be
near 40 GB free.

## To pick the project up again

- **Website:** `cd web && npm ci`, then work as usual.
- **App:** `cd app && flutter pub get`, then `cd ios && pod install` before an iOS build.
- **Details:** all in README "Start here" and §22, "After a clean-up".

## Where things stand (live, read on 2 Dec)

- **Cynthia Abulafia:** approved as a claim. Her listing is claimed and her journey
  stopped ("claimed").
- **Asha Carolyn Young:** her course "Quantum-Touch Level 1" is live.
- **0058:** on dev and live.
- **The D14 reminder:** it went to alcircle@gmail.com at 09:00 today, its first send.
- **The sitemap:** an index of pieces, rebuilt hourly.
- **Next:** the first email 2s on 8 Dec, then app 1.0.3. Night sprints stay paused.

README "Start here", §13, §21 and §22 are updated.

**Later on 2 Dec, with your yes:** removed 30 of VS Code's 31 obsolete extension copies, its saved installers, Codex's sessions and runtimes, and the unfinished download, so free space went from 14 to **32 GB**. One obsolete copy (an old ChatGPT extension, 1 GB) was kept because a Codex process was still running from it, and every current extension stays, Claude Code's included. Then, with the Claude app quit, its virtual machine (`vm_bundles`, 13 GB) was removed too; the app downloads it again if it needs it. **Free space at the end: 45 GB.**
