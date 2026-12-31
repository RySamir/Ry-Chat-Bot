<p align="center"><img src="assets/ry-chat-bot-banner.svg" alt="Ry Chat Bot by Ry Samir" width="100%"></p>

# Ry Chat Bot

**Author: Ry Samir** · Version: `1.0.0`

Ry Chat Bot is Ry Samir's own Messenger bot fork, powered by
[ry-fca0.1](https://www.npmjs.com/package/ry-fca0.1) from npm.
Prefix: `.` (dot)

> **Fork users:** make your fork **private**, paste your cookie in `Account.txt`, then deploy. That is all.

> Unofficial project. Not affiliated with Meta, Facebook or Messenger.
> Use a separate bot account, not your main account. No bot can promise
> no logout, no checkpoint and no ban.

## Run your own bot

Same simple system as other forks — cookie in `Account.txt`, deploy, run:

1. **Fork** this repo on GitHub (top right **Fork** button).
2. Make your fork **private** (your fork → Settings → Danger Zone →
   Change visibility → Make private), so nobody can see your cookie.
3. Open **`Account.txt`** in your fork, delete the instruction lines
   and paste your own bot account cookie/appState JSON there. Commit.
4. Set your owner/admin UID in `config.json`.
5. Deploy your fork on **Render** or **Railway** (or any Node.js hosting):
   - Render: New → Blueprint → choose your fork.
   - Railway: New Project → Deploy from GitHub repo → choose your fork.
6. Wait for `LOGIN SUCCESS` in the deploy logs, then test `.help`
   in a Messenger group.

That is all. No Environment variable setup is needed — the bot reads
the cookie from `Account.txt` first.

> ⚠️ Never put a real cookie in a **public** repo. Anyone who can see
> it can log in as the bot account, and the cookie stays in commit
> history even if you delete it later. Fork private first, then paste.
> If a cookie was ever exposed, change the account password / log out
> all sessions and use a fresh cookie.

Optional: instead of the file, you may set `ACCOUNT_COOKIE` in your
hosting Environment/Variables — it is used only as a fallback when
`Account.txt` has no real cookie. `PANEL_PASSWORD` (8+ characters) is
also optional, for the dashboard file editor.

## Install

```bash
npm i
```

## Run

```bash
npm start
```

## Commands

152 commands are in the keep/load list (`keepCommands.json`), including
help, ping, uptime, effect, baby, slot, song, bet, shell, wl, avatar and
ffinfo. Run `.help` in Messenger for the full category-wise list.
Without the prefix, commands work for admin/owner only.
Baby/bot chat answers everyone with a plain reply.

## Effects

`love`, `gift_wrap`, `celebration`, `fire`, `halloween`, `nom_nom_dash`,
`new_years`, `valentines_day`, `anti_valentines`

## License

MIT
