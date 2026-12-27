# Find the Boy

A tapping game: a bank of 18 closed lockers, a child hidden in a random one, and as many goes as it takes to find them. Fewer goes, better grade: A for 1-3, B for 4-6, down to F for 16-18.
It runs on the Cloudflare Worker `locker-game`.

- `public/index.html`: the whole game. The `SET` block at the top of the script lists the photos and where each door is.
  Raise `V` there when a photo changes: phones keep photos for a day.
- `src/index.js`: serves the game under a secret path, so only people with the link can open it.

**The photos are not in this repo, because it is public.** They belong in `public/img/` (git ignores that folder)
and are packed into the Worker, so a deploy needs them there, under the names listed in `src/index.js`.
The whole Worker must stay under 3 MB compressed (Cloudflare's free plan).

Deploy with `npx wrangler@4 deploy`. The secret path is the Worker secret `KEY` (`npx wrangler@4 secret put KEY`);
changing it stops the old link working.
