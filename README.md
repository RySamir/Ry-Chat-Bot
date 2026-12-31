<p align="center"><img src="assets/ry-chat-bot-banner.svg" alt="Ry Chat Bot by Ry Samir" width="100%"></p>

# Ry Chat Bot

**Author: Ry Samir** · Version: `1.0.0`

Ry Chat Bot is Ry Samir's own Messenger bot fork, powered by
[ry-fca0.1](https://www.npmjs.com/package/ry-fca0.1) from npm.
Prefix: `.` (dot)

> Unofficial project. Not affiliated with Meta, Facebook or Messenger.
> Use a separate bot account, not your main account. No bot can promise
> no logout, no checkpoint and no ban.

## Install

```bash
npm i
```

## Setup

1. Put your bot account cookie/appState JSON **only** in your hosting
   variables (Railway: **Variables → New Variable**, name
   `ACCOUNT_COOKIE`). The bot reads `ACCOUNT_COOKIE` first, then a
   local `account.txt` file for private/local use only.
2. **Never put a cookie in this repo.** A cookie committed to GitHub
   stays in the commit history even if you delete the file later, and
   anyone who can see the repo can log in as the bot account. If a
   cookie was ever committed or exposed, change the account password /
   log out all sessions and use a fresh cookie in hosting variables
   only. Never share the cookie in chat.
3. Set your owner/admin UID in `config.json`.
4. Optional API keys and `PANEL_PASSWORD` go in hosting environment
   variables, never in code.
5. After setting `ACCOUNT_COOKIE`, redeploy on your hosting.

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
