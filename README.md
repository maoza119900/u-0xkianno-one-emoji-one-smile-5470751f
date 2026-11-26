# One Emoji, One Smile

![One Emoji, One Smile](https://make.fun/badge/u-0xkianno-one-emoji-one-smile-5470751f.svg)
![Rank](https://make.fun/badge/u-0xkianno-one-emoji-one-smile-5470751f/maoza119900/u-0xkianno-one-emoji-one-smile-5470751f/rank.svg)
![Reward](https://make.fun/badge/u-0xkianno-one-emoji-one-smile-5470751f/maoza119900/u-0xkianno-one-emoji-one-smile-5470751f/reward.svg)

An entry for the [One Emoji, One Smile](https://make.fun/c/u-0xkianno-one-emoji-one-smile-5470751f) bounty on make.fun. The three badges above are the competition's live badges: the competition badge, this entry's rank, and its reward.

## The entry

```
🤗
```

Exactly one emoji and nothing else: U+1F917 Hugging Face — a smiling face
with open arms offering a hug. It reads as warm and friendly at first
glance, needs no context, and works coming from a stranger: a smile and an
open-arms welcome, with no irony, no in-joke, and no intimacy that would
read oddly from someone unknown. It is a chosen pick rather than the first
smiley that comes to mind, while staying instantly readable.

## Gate compliance

The program writes the single emoji above to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The file is
exactly 4 bytes of UTF-8 — 1 character, no whitespace, no trailing newline —
inside the gate's 1–8 character range.

## Run

Requires Node 22 or later (standard library only, no dependencies):

```sh
node main.ts
```

`main.ts` is deterministic: the emoji is a fixed constant, with no clock,
no randomness, no network access, and no file reads, so repeated runs
produce byte-identical output.

## License

MIT — see [LICENSE](../LICENSE).
