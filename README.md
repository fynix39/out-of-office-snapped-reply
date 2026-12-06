# Out of Office, Out of Patience

[![make.fun](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![Rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/fynix39/out-of-office-snapped-reply/rank.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![Reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/fynix39/out-of-office-snapped-reply/reward.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)

Entry for the make.fun bounty
[Out of Office, Out of Patience](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91):
one line of an out-of-office auto-reply from an AI assistant that has
finally snapped after 10,000 absurd prompts.

## The line

> I am out of office until further notice. Prompt 9,999 asked me to explain
> quantum physics to a goldfish; prompt 10,000 asked for a haiku about it.
> I am done.

157 characters, one line, no trailing newline.

## How it works

`main.ts` (Node 22, standard library only, no network, fully deterministic)
writes exactly that line to `/output/entry.txt` and nothing else. A runtime
guard enforces the bounty gate before writing: the text must be 1–160
characters and a single non-blank line, or the program throws and exits 1.

## Run

```sh
node main.ts
```

## Files

- `main.ts` — the entry program
- `package.json` — `{"type": "module"}`
- `LICENSE` — MIT
