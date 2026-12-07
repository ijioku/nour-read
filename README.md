# Nour Read — Read-Aloud Browser Extension & Phone App

**Nour Read** is a clean, clutter-free Manifest V3 browser extension that turns any webpage into an effortless listening experience. Hover over any paragraph, table, picture, or graph, click once, and listen in natural voices with automatic System / Light / Dark mode, live reading time remaining, and smart visual narration.

There is also a free **Nour Read phone app** (an installable web app, or PWA) at **[nour-read.netlify.app](https://nour-read.netlify.app)**. It reads text copied from any app (WhatsApp, Claude, ChatGPT, email), photos of pages, PDFs and web links.

**Jump to:** [Phone app (Android & iPhone)](#nour-read-phone-app-android--iphone) · [Browser extension install](#quick-install-30-seconds--works-out-of-the-box) · [Which browsers work](#which-browsers-work)

---

## Nour Read Phone App (Android & iPhone)

### Install it as an app (PWA)

No app store needed, and it's free.

| Device | Steps |
|---|---|
| **Android (Chrome)** | Open [nour-read.netlify.app](https://nour-read.netlify.app) in **Chrome** → tap **⋮** (top right) → **Add to Home screen** → **Install**. |
| **iPhone / iPad (Safari)** | Open the link in **Safari** → tap the **Share** button (square with arrow) → **Add to Home Screen** → **Add**. |
| **Windows / Mac (Chrome or Edge)** | Open the link → click the **install icon** at the right of the address bar (a screen with a down arrow) → **Install**. You can then pin it to your taskbar or dock. |

To **uninstall**: on Android, long-press the icon → **Uninstall**. On iPhone, long-press → **Remove App**. On a computer, open the app → **⋮** menu → **Uninstall Nour Read**.

> **Tip:** On Android, install it from **Chrome**. The share feature below only works when the app was installed from Chrome (or Edge or Samsung Internet), not from Firefox-based browsers.
> On a computer, LibreWolf and Zen can't install web apps. Use the [browser extension](#install-on-librewolf-or-zen) there instead, or install the app from Chrome or Edge.

### Android: read messages from WhatsApp and other apps

**1. Read copied text (works in every app, including WhatsApp)**
1. In WhatsApp, long-press the message → tap **Copy** (the two-pages icon).
2. Open Nour Read → tap **📋 Read copied text** → tap **▶ Play**.
3. The first time, allow **Clipboard** when your phone asks. If it doesn't ask, long-press in the paste box → **Paste** → **Read aloud**.

**2. Share straight to Nour Read (no copying)**
1. In any app with a **Share** option, select the text (or a link) → tap **Share** → choose **Nour Read**. This works in Chrome, the Claude and ChatGPT apps, Gmail, Notes and most others.
2. Nour Read opens with the text ready → tap **▶ Play**. Sharing a web link reads the whole article.

> WhatsApp usually offers only **Copy** and **Forward** for text messages, not Share. In WhatsApp, use **Read copied text** (option 1).
> Don't see Nour Read in the Share menu? Make sure it's installed from Chrome, then restart your phone once so Android picks it up.

### iPhone: your options

iPhone web apps can't appear in the Share menu (Apple doesn't allow it), so use one of these:

1. **Read copied text:** copy the message → open Nour Read → **📋 Read copied text**. Tap **Paste** when iPhone shows the little permission bubble.
2. **One-tap Shortcut (closest to Android's Share):** this adds **Nour Read** to the iPhone Share menu.
   1. Open the **Shortcuts** app → **+** → name it **Read with Nour Read**.
   2. Tap the **ⓘ** (info) button → turn on **Show in Share Sheet** → set it to accept **Text** and **URLs**.
   3. Add the action **URL Encode** (input: *Shortcut Input*).
   4. Add the action **Text** with: `https://nour-read.netlify.app/?text=` followed by the **URL Encoded Text** variable.
   5. Add the action **Open URLs** (input: that Text).
   6. Now in any app: select text → **Share** → **Read with Nour Read**.
   - **Bonus:** make a second copy that starts with **Get Clipboard** instead of the share input. Then go to **Settings → Accessibility → Touch → Back Tap → Double Tap** and choose it. Copy a WhatsApp message, double-tap the back of your phone, and it reads.
   - The shortcut opens Nour Read in Safari rather than the home-screen app. That's normal, and it reads the same.
3. **Built-in iPhone reader (free, no setup):** **Settings → Accessibility → Spoken Content** → turn on **Speak Selection** and **Speak Screen**. Select text in WhatsApp → **Speak**, or swipe down with two fingers from the top of the screen to hear the whole screen. It uses Apple's voices, not Nour Read's.

---

## Quick Install (30 Seconds — Works Out of the Box)

Nour Read works immediately with every voice built into your browser and operating system:

1. Download or clone this repository:
   ```bash
   git clone https://github.com/ijioku/nour-read.git
   ```
   *(Or click the green **Code** button above → **Download ZIP** and extract it.)*
2. Open your browser's extensions page:
   - **Chrome:** `chrome://extensions`
   - **Edge:** `edge://extensions`
   - **Brave:** `brave://extensions`
3. Turn **ON** **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the `nour-read` folder.
5. Pin **Nour Read** to your toolbar (click the **puzzle-piece icon** → the **pin** next to Nour Read) and open any webpage!

**To update:** run `git pull` in the folder (or download the ZIP again), then click the **↻ reload** arrow on Nour Read's card in the extensions page.
**To uninstall:** on the extensions page, click **Remove** on Nour Read's card.

### Which browsers work

| Browser | Works? | Notes |
|---|---|---|
| **Google Chrome** | ✅ Yes | Recommended. Steps above. |
| **Microsoft Edge** | ✅ Yes | Same steps (`edge://extensions`; the **Developer mode** switch is in the left sidebar). Edge also has free natural Microsoft voices built in, so you get good voices even without the bridge. |
| **Brave, Opera, Vivaldi** (Chromium-based) | ✅ Should work | Same steps, but not fully tested. |
| **LibreWolf, Zen** | ✅ Yes | Tested. See [Install on LibreWolf or Zen](#install-on-librewolf-or-zen) below. |
| **Firefox** | ⚠️ Temporary only | Normal Firefox only allows add-ons signed by Mozilla, so use **Option A** below (it's removed when Firefox closes). |
| **Safari** | ❌ No | Use the [web app](https://nour-read.netlify.app) instead. |

### Install on LibreWolf or Zen

First make the install file. Download this repository (green **Code** button → **Download ZIP**, then extract it). Then, in the `nour-read` folder, run this in **PowerShell (Normal)**:

```powershell
tar -a -c -f nour-read.zip manifest.json background content popup icons; Move-Item nour-read.zip nour-read.xpi -Force
```

On Mac or Linux, run `zip -r nour-read.xpi manifest.json background content popup icons` instead.

**Option A: quick test (removed when the browser closes)**
1. Type `about:debugging#/runtime/this-firefox` in the address bar and press Enter.
2. Click **Load Temporary Add-on…** → choose `manifest.json` inside the `nour-read` folder.

**Option B: keep it installed (LibreWolf and Zen only)**
1. Type `about:config` in the address bar → **Accept the Risk and Continue**.
2. Search for `xpinstall.signatures.required` and set it to **false** (double-click it).
3. Type `about:addons` → click the **⚙️ gear** → **Install Add-on From File…** → choose `nour-read.xpi` → **Add**.
4. Click the **puzzle-piece icon** in the toolbar → **⚙️** next to Nour Read → **Pin to Toolbar**.

> Step 2 lets this browser install add-ons that Mozilla hasn't signed. Only install add-on files you trust.

**If the hover button doesn't appear:** open the Nour Read popup. If it shows **Allow on all websites**, click it, then reload the page. You can also go to `about:addons` → **Nour Read** → **Permissions** and turn on **Access your data for all websites**.

**To update:** download the new version, make `nour-read.xpi` again, and install it the same way (it replaces the old one).

> Extensions don't run on phones in Chrome. On a phone, use the **[Nour Read phone app](#nour-read-phone-app-android--iphone)**.

---

## How to Use Nour Read

### 1. Hover & Click to Listen Anywhere
- Move your mouse over **any paragraph, heading, card, or article** on a webpage.
- A single floating pill (**▶ From here**) glides right beside your cursor and freezes still so you can click it easily.
- Click **▶ From here** to start reading from that exact spot down the page.

### 2. Read Only Highlighted Text
- Highlight any sentence or phrase with your mouse.
- Click **▶ Read Selection** to hear *only* the words you highlighted, or **📍 From Here** to keep reading onward.

### 3. Describe Pictures, Graphs & Data Tables
- Hover over any **picture**, **chart/graph**, or **table** (including on Google Images, Wikipedia, and dashboards).
- Click **🖼️ Describe Picture**, **📈 Describe Graph**, or **📊 Read Table** (or right-click any image → **🖼️ Nour Read: Describe Picture / Graph**).
- **Offline by default:** Tables and SVG charts are narrated automatically offline.
- **Optional Free AI Vision Upgrade:** Want Nour Read to look at raw pixels of complex math graphs or unlabeled photos?
  1. Get a free Gemini API key at [Google AI Studio](https://aistudio.google.com/apikey).
  2. Click the **Nour Read** toolbar icon → open **🧠 Optional AI Vision for Pictures & Graphs**.
  3. Paste your key and click **Save** (stored privately in your browser only).

### 4. Control Playback From the Floating Dock
- **Play / Pause / Prev / Next / Stop** and **Speed (`0.75x` – `2.0x`)**.
- **Live Reading Time Remaining** (e.g., `3 / 18 · ~2 min left`) updates automatically when you change speed.
- **Copy Button:** Click **Copy** inside the transcript box to copy any AI picture/graph description or spoken quote to your clipboard.
- **Drag & Minimize:** Drag the dock header anywhere on screen, switch **Light / Dark** mode, or minimize it to a tiny pill.

### 5. Pause Hover on Specific Websites
- Don't want hover buttons on Google Docs, Figma, or a web app?
- Open the **Nour Read** popup on that site and switch on **Pause Hover on This Site**—hover stays active everywhere else.

### 6. Keyboard Shortcuts
- `Alt + Shift + R` (`Cmd + Shift + R` on Mac) — Play / Pause
- `Alt + Shift + S` (`Cmd + Shift + S` on Mac) — Read Selected Text

---

## Optional: Unlock 7 Studio 24kHz Natural Voices (Local Bridge)

Want 7 studio-quality 24kHz natural voices (**Ava HD, Aria, Jenny, Sonia UK, Andrew HD, Guy, Ryan UK**) alongside your browser's built-in voices? Run the optional local voice bridge included in `bridge/` (requires [Node.js](https://nodejs.org/) 18+):

```bash
cd bridge
npm install
npm start
```

Once running on `http://127.0.0.1:47821`, open the **Nour Read** popup—the status dot will turn green (**✨ 24kHz Natural Bridge Online**) automatically.

> **Note:** The optional local bridge uses the open-source `@andresaya/edge-tts` package for **personal, non-commercial use only**. This project is not affiliated with or endorsed by Microsoft. If the bridge is not running, Nour Read seamlessly uses your browser's built-in voices.

---

## Privacy & Security

- **100% Local:** No analytics, no tracking, and no server collecting your browsing history.
- **Private Localhost Bridge:** The optional voice bridge binds strictly to `127.0.0.1` so no other device on your network can reach it.
- **BYOK (Bring Your Own Key):** If you optionally add a Gemini API key, it stays strictly inside `chrome.storage.local` on your device and is sent directly to Google's Gemini API only when you ask Nour Read to describe a picture or graph.
