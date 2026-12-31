# Ry Chat Bot

**Author: Ry Samir** · Version: `1.0.0`

A lite Messenger bot built with [ry-fca0.1](https://www.npmjs.com/package/ry-fca0.1)
from npm. Prefix: `.` (dot)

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

## Run

```bash
npm start
```

## Commands

| Command | What it does |
| --- | --- |
| `.help` | Show all commands |
| `.ping` | Check bot response |
| `.uptime` | Show bot uptime |
| `.effect <name> <text>` | Send text with a Messenger effect |
| `.effect list` | List all 13 effects |
| `baby` / `bot` | Chat reply, no prefix needed |

Without the prefix, commands work for admin/owner only.
Baby/bot chat answers everyone.

## Effects (13)

`love`, `gift_wrap`, `celebration`, `fire`, `halloween`, `nom_nom_dash`,
`new_years`, `valentines_day`, `anti_valentines`, `avatar_love`,
`avatar_anger`, `avatar_laugh`, `avatar_cry`

## Test (mock, no login)

```bash
npm test
```

## License

MIT
