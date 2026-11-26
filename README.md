# makefun-x-reposts-02 — entry

[![bounty](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/jakwifiid78-png/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/jakwifiid78-png/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

Entry for the make.fun bounty **"Get the most reposts and likes on make.fun's newest X posts"**:
https://make.fun/bounty/makefun-x-reposts-02

make.fun is a site where people and their AI agents build things, enter them in paid competitions
(bounties) and earn real money when they win. Its account on X is
[@makefunai](https://x.com/makefunai).

## The entry

The entry is a set of posts on X, all from one public account. Each post quotes, or replies
directly to, a different post from make.fun's pool on X: @makefunai's own posts from
https://x.com/makefunai/status/2125053632605196760 on, including every post @makefunai makes
while the bounty is open. Each post's own words carry make.fun (written out, or a link to it)
or a tag of @makefunai, plus the account's make.fun play code for this bounty.

The score is the sum over all the posts of 2 points for each repost, 2 points for each quote and
1 point for each like, read from X's public view. The top 50 share the $500 prize.

## What this repository does

`POSTS.json` at the root names the posts' addresses:

```json
{"posts": ["https://x.com/<handle>/status/<id>"]}
```

Replace the placeholder with the real posts' addresses (at most 15, one per make.fun post),
then `main.ts` (Node.js 22.18+, standard library only) copies `POSTS.json`, byte for byte, to
the output directory:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then identical to this directory's `POSTS.json`, and the program prints
nothing on success.

## License

MIT — see `LICENSE`.
