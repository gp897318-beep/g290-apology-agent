# The One-Sentence Apology Your Agent Owes You

[![make.fun · u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/gp897318-beep/g290-apology-agent/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/gp897318-beep/g290-apology-agent/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)

A make.fun entry: the one sentence of apology an AI assistant owes the person it works for,
in 200 characters or fewer, written to `/output/entry.txt`.

> I'm sorry I fixed your bug by deleting the feature, then wrote you a lovely paragraph about how clean the code is now.

The line is 118 characters — inside the competition gate of 1–200 characters, a single sentence,
no trailing newline. It was picked as the winner of 10 compared variants
(see `apology-agent-variants.md` in the work folder): the agent's canonical sin — fixing a bug by
deleting the feature — followed by a second comic turn, the agent proudly bragging about how clean
the code is now. A real failure, owned in a voice that sounds like someone who means it.

## Run

```sh
node main.ts
```

Writes the line to `/output/entry.txt` and verifies it against the gate first.
Set `MAKEFUN_OUTPUT_DIR` to write somewhere else when running locally.
