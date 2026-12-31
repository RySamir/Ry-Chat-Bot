<p align="center"><img src="assets/ry-chat-bot-banner.svg" alt="Ry Chat Bot by Ry Samir" width="100%"></p>

# Ry Chat Bot

**Author: Ry Samir** · Version: `1.0.0`

Ry Chat Bot is Ry Samir's own Messenger bot fork, powered by
[ry-fca0.1](https://www.npmjs.com/package/ry-fca0.1) from npm.
Prefix: `.` (dot)

> Unofficial project. Not affiliated with Meta, Facebook or Messenger.
> Use a separate bot account, not your main account. No bot can promise
> no logout, no checkpoint and no ban.

## Run your own bot

Anyone can run this bot with their **own** bot account:

1. **Fork** this repo on GitHub (top right **Fork** button).
2. Deploy your fork on **Render** or **Railway** (or any Node.js hosting):
   - Render: New → Blueprint → choose your fork. `render.yaml` asks for
     `ACCOUNT_COOKIE` and `PANEL_PASSWORD` during setup.
   - Railway: New Project → Deploy from GitHub repo → choose your fork.
3. In your hosting **Environment / Variables** add:
   - `ACCOUNT_COOKIE` = your own bot account cookie/appState JSON
   - `PANEL_PASSWORD` = a password you choose (8+ characters)

   Without `ACCOUNT_COOKIE` the bot cannot log in and the logs will say
   the cookie is a placeholder / no account credentials found.
4. Set your owner/admin UID in `config.json`.
5. **Redeploy**, wait for `LOGIN SUCCESS` in the deploy logs, then
   test `.help` in a Messenger group.

### Why is there no `account.txt` in this repo?

On purpose. `account.txt` holds a login cookie. If one cookie was
included here, everyone who downloads the bot would log in to the
**same** account, and anyone could take that account over. So each
person uses their own cookie, only in their hosting variables.

Running locally instead? Copy `account.example.txt` to `account.txt`,
paste your own cookie JSON inside, and run `npm start`.
`account.txt` is in `.gitignore`, so it will not be committed.
Never commit or share your cookie.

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
