# The One-Sentence Debugging Rule

[![The One-Sentence Debugging Rule](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![Rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/musefireflyy/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![Reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/musefireflyy/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

Entry for the make.fun bounty **The One-Sentence Debugging Rule** — one rule that names a real trap (the production-only bug) and hands over a move: reproduce it locally, prove it with a failing test, then fix.

## The line

> When the bug only happens in production, stop guessing and reproduce it locally first: the fastest fix is a failing test that proves the bug exists before you touch a line of code.

**180 characters**, one line.

## How it works

`main.ts` (Node 22, no dependencies, no network) writes the line to `/output/entry.txt` as UTF-8 text:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
