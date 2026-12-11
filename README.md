# Gmail-style PWA (prank build)

Plain HTML/CSS/JS, no build step. Mails and attached files live in the device's IndexedDB.

## Run locally
    python3 -m http.server 8080      # open http://localhost:8080

## Install on a phone
A PWA must be served over HTTPS to install. Easiest: push this folder to GitHub Pages
(or drag the folder into Netlify Drop / Cloudflare Pages), open the URL on the phone,
then Share -> Add to Home Screen (iOS Safari) or menu -> Install app (Android Chrome).

## Setting up the prank
Mails are stored per device, so do the setup on the phone where it is installed.
Long-press (1 s) the round profile picture, top right, to open the hidden Mail builder:
- set the account name and email (use your friend's)
- add fake mails: sender, subject, body, date, unread/starred, folder
- attach 1-2 files (shown as attachment chips and cards; tap to preview or download)
- "Deliver in N minutes" makes a mail pop in later with a heads-up banner and vibration
Everything else (compose, reply, forward, star, archive, swipe, search, drafts, trash,
dark mode) works for real.
