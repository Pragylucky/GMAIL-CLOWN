<div align="center">

<img src="icons/icon-192.png" width="96" alt="app icon">

# Gmail Clown

### A pocket-sized fake Gmail for harmless pranks.

Install it on a friend's phone, fill it with believable mail and your own surprise files,
then hand it over and watch their face.

`installable PWA` · `works offline` · `no backend` · `no tracking` · `zero dependencies`

</div>

<table>
  <tr>
    <td><img src="docs/inbox.png" width="220" alt="Inbox"></td>
    <td><img src="docs/drawer.png" width="220" alt="Drawer with categories"></td>
    <td><img src="docs/mail.png" width="220" alt="Opened mail with smart replies"></td>
    <td><img src="docs/promotions.png" width="220" alt="Promotions category"></td>
  </tr>
  <tr align="center">
    <td>Inbox</td><td>Drawer</td><td>Opened mail</td><td>Promotions</td>
  </tr>
</table>

---

## The idea

You build a fake mailbox on a phone. It looks and behaves like the Gmail app: categories,
swipe-to-archive, search operators, drafts, dark mode, quoted replies, smart replies,
attachments you can open. Tucked in between the ~190 ordinary mails are the one or two
**you** wrote, from whoever you pick, with the files you choose.

Then you say *"hey, check your mail."*

It is a single static web app. Nothing is uploaded, nothing is sent, there is no server.
Everything lives on the device it is installed on.

## What's inside

| | |
|---|---|
| **Inbox that feels real** | Primary, Promotions, Social, Updates and an *All inboxes* view, with unread counts and coloured "N new" chips |
| **~190 demo mails** | Friends, family, college, receipts, newsletters, CI alerts, travel tickets (with real PDFs), spam and trash. No sender and subject repeats |
| **Opened-mail details** | "to me" panel with from, date, mailed-by, signed-by and TLS line. Quoted replies hide behind the `···` button. Links turn blue |
| **Gmail behaviours** | Swipe to archive, tap an avatar to multi-select, pull to refresh, star, undo snackbar, drafts, spam, trash |
| **Search that works** | Type `from:`, `to:`, `subject:`, `filename:`, `has:attachment`, `is:unread`, `is:starred` or `in:anywhere` |
| **Compose, reply, forward** | Attach files, smart-reply chips, drafts autosave. Sent mail lands in *Sent* (it never leaves the phone) |
| **Attachments** | Cards with previews for images, PDF, video and audio, plus download |
| **Dark mode & settings** | Follows the phone, or pick Light / Dark in Settings |
| **Surprise delivery** | Schedule a mail to *arrive in N minutes*: a heads-up banner drops in and the phone vibrates |
| **Installable** | Standalone full-screen app with splash screen, home-screen icon and offline support |

## Get it running

### Try it on your computer

```bash
git clone https://github.com/Pragylucky/GMAIL-CLOWN.git
cd GMAIL-CLOWN
python3 -m http.server 8080
```

Open <http://localhost:8080> and switch your browser to a phone-size view (F12, then the device toolbar).

### Put it on a phone

A PWA must be served over **HTTPS** to install. GitHub Pages is the easy way:

1. Push the repo to GitHub.
2. **Settings → Pages →** deploy from branch `main`, folder `/ (root)`.
3. After a minute it is live at `https://<your-username>.github.io/GMAIL-CLOWN/`.
4. On the phone, open that link in **Chrome**, tap **⋮ → Install app**.
5. Launch it from the home screen. It opens full-screen with no address bar.

(Netlify Drop and Cloudflare Pages work too. Just drop the folder in.)

## Setting up the prank

The mailbox is stored **per device and per web address**, so do this on the phone that will be handed over.

1. **Open the builder.** Press and hold the round profile picture (top right) for about one second.
2. **Set the account.** Under *Account*, enter your friend's name and email, then **Save account**.
3. **Load the demo inbox.** Tap **Reset to demo mails**. Names like "Hi Aman" and the Sent folder pick up the account name automatically.
4. **Add your surprise.** Tap **New mail** and fill in:
   - *From name / From email*: who it appears to come from
   - *Category* and *Folder*
   - *Subject* and *Body*
   - *Date*: pick one, or tap **Random** to drop it somewhere in the past two months
   - **Attach file**: a photo, PDF, video, anything up to 25 MB
   - *Unread / Starred*, and optionally **Deliver in N minutes** for a delayed pop-in
5. **Save.** Go back, and it sits in the inbox among the rest.

> **Tip:** use *Deliver in 2 minutes*, hand over the phone, and let the notification banner do the work.

## Make it convincing

- Use the **installed** app, not a browser tab. No address bar means no giveaway.
- Set your friend's real name and email before anything else.
- Keep the surprise mail among normal ones. Give it a believable sender, subject and date.
- Open the app once on Wi-Fi beforehand so everything is cached, then test it in airplane mode.
- Stay near the phone. Plenty works, but Google sign-in, real sending and push notifications do not.

## Where your data lives

| What | Where |
|---|---|
| Mails and attached files | Browser **IndexedDB** (database `mailbox`) on that device |
| Account name, email, theme | `localStorage` |
| Anything on a server | Nothing. There is no backend |

It survives closing the app, restarting the phone and going offline. It is lost if you clear the site data, uninstall the app, or open a *different* web address (each address has its own storage). There is no sync or backup.

## Troubleshooting

| Problem | Fix |
|---|---|
| Changes don't show up | The browser kept an old copy. Open the site with `?v=` and a new number, or clear site data in Chrome (*Settings → Site settings → Storage*) and reinstall |
| Old home-screen icon | Remove the app, then install it again |
| Mails vanished | Site data was cleared. Open the builder and **Reset to demo mails** |
| New mail form won't open | Make sure you are on the latest version (see the first row) |

## Project layout

```
index.html              app shell
style.css               all styling (light + dark)
app.js                  UI, storage, builder, compose, search
seed.js                 demo mailbox generator (~190 unique mails)
sw.js                   service worker (network-first, works offline)
manifest.webmanifest    install metadata
make_icons.py           builds every icon from icons/ICON.jpeg  (needs Pillow)
icons/  docs/           icons and README screenshots
```

Vanilla JavaScript, no framework, no build step, no dependencies.

## Responsible use

This is a joke for friends, so keep it that way.

- **Unofficial.** It is not affiliated with or endorsed by Google. Gmail and its logo are trademarks of Google LLC.
- **No credentials, ever.** There is no login screen and the app makes no network calls. Please don't change that.
- **Prank, not proof.** Don't use it to pass fake emails off as real evidence, to deceive anyone about something that matters, or to impersonate real people or companies. The shops and apps in the demo mails are invented on purpose.
- Pull the plug on the joke when it stops being funny, and tell them it was you.

---

<div align="center">

Built for fun. Be kind, and reveal the prank before the panic sets in.

</div>
