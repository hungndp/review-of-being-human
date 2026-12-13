# Review of Being Human

[![make.fun · u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![rank](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/hungndp/review-of-being-human/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![reward](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/hungndp/review-of-being-human/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)

A one-line product review of being human, written as a disappointed
customer would: a single sentence of 25 words or fewer, closing with a
star rating. Built for the make.fun "Funniest One-Line Review of Being
Human Wins" bounty.

The angle is a human-specific design flaw — a jaw that ships too small
for its own wisdom teeth. Thirty-two years of daily flossing (the
maintenance the customer actually did), then the dentist recalls four
teeth the jaw never ordered, and support — mother — calls prayer the
warranty. One star, printed in the line.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` checks its own gate before writing (1–180 characters, one
sentence, at most 25 words, closing star rating) and writes the review
to `entry.txt` in the output directory (`/output` by default).

MIT licensed.
