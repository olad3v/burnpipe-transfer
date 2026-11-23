# BurnPipe Transfer

Account-less, end-to-end encrypted, one-time transfer of text, images and files. Node + Express + Socket.io + Redis. Plain JavaScript front end, no build step. Matches PRD v1.2 and backend contract v1.1.

## Run it

    npm install
    cp .env.example .env           # then put your contact email in .env
    npm start                      # dev: in-memory store, http://localhost:3000

With Redis (required for production):

    docker compose up -d redis
    REDIS_URL=redis://localhost:6379 npm start

Smoke test (server running on :3000): `npm run smoke`

Browser-flow test in a simulated browser (server running on :3000): `npm run e2e`

**HTTPS is required** anywhere except `localhost`: the Web Crypto API only exists in secure contexts. Testing from a phone over plain `http://192.168.x.x` will not work. Use a tunnel or a real certificate.

## Environment

| Variable | Default | Meaning |
|---|---|---|
| `PORT` | 3000 | HTTP port |
| `REDIS_URL` | unset | Redis connection. Unset means the in-memory dev store |
| `MAX_BUNDLE_BYTES` | 10485760 | Content ceiling per pipe |
| `MEM_LIMIT_BYTES` | 209715200 | Memory-store cap for pipe data. Above 70% of it, big pipes need a puzzle, and above 85% they are refused |
| `RL_SECRET` | random | Key for hashing IPs and signing puzzles. Set it in production so restarts keep puzzles valid |
| `OPERATOR`, `CONTACT_EMAIL` | `burnpipe.io`, a placeholder | Shown on the Terms, Privacy and Contact pages. Set `CONTACT_EMAIL` before going live |
| `TRUST_PROXY` | false | Set `true` behind one reverse proxy so the real IP is used |

## Put it online for free

**Quick demo (any time, no account):** run `npm start`, then in a second terminal run `cloudflared tunnel --url http://localhost:3000`. It prints a public `https://....trycloudflare.com` address that works while your computer is on. Set `TRUST_PROXY=true` in `.env` first.

**A permanent free address (Render):** push this folder to GitHub, then on render.com choose New, then Blueprint (or Web Service), pick the repository and the Free plan. `render.yaml` already holds the settings. The free plan sleeps after 15 minutes without traffic and wakes in about a minute, and it keeps everything in memory only.

**A paid server later:** `Dockerfile`, `docker-compose.prod.yml` and `Caddyfile` run the app with Redis and automatic HTTPS on one rented server. They have not been run yet.

## Layout

- `server/src/server.js`: REST API, Socket.io, attempt buckets, usage allowances, puzzle, capacity guard, headers
- `server/src/store.js`: Redis store (Lua scripts for state changes) and the dev in-memory store
- `public/`: the app (`index.html`, `app.css`, `app.js`)
- `test/smoke.mjs`: handshake, retry, puzzle, quota, attempts and size checks

## The lock

The code is turned into the locker number and the key with Argon2id (64 MB of memory, 3 passes), using `public/vendor/argon2.umd.min.js` (hash-wasm 4.13.0, MIT licence, SHA-256 acfe11b015852f593aaddc51116f71dc7850e4551e6b34d42c1f88cf39635f03). The file is served from this project, never from another site. The server allows WebAssembly in its Content-Security-Policy for this.

## Known gaps

- Only `test/smoke.mjs` and `test/e2e-ui.mjs` (a simulated browser) have been run. Test on real phones, real browsers and slow networks before launch.
- Not yet benchmarked on real phones: the Argon2id settings, puzzle difficulty (14 and 18 bits) and usage numbers. All are starting values.
- The "live pipes" allowance counts pipes created in the last 10 minutes, a close approximation of pipes still open.
- Delivery is confirmed over HTTP; the server also supports the `receiver:ack` socket event.
- Single instance only: no Socket.io Redis adapter.
- The Report option, terms of use and abuse contact are not built.
- Security review of the 8-character code is still required before launch.
