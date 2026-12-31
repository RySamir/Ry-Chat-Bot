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

1. Put your bot account appState JSON in `account.txt` **on your hosting only**.
2. Never commit `account.txt` to GitHub and never share it in chat.
   It is already listed in `.gitignore`.
3. Set your owner/admin UID in `config.json`.
4. Optional API keys go in hosting environment variables, never in code.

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
