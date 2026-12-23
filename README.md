# BurnPipe Transfer

BurnPipe Transfer is a lightweight, account-free service for sending text, images, and files securely between devices. Content is encrypted in the browser before upload, shared with a single-use 8-character code, and erased after delivery or five minutes.

<div align="center">

**No account · End-to-end encrypted · One-time delivery · No build step**

</div>

## Features

- **Secure sharing** — Text, images, and files are encrypted in the browser with AES-GCM.
- **Simple access** — The receiver needs only an 8-character pipe code.
- **One-time delivery** — Pipes move to a pending-burn state when opened and are erased after acknowledgement.
- **Automatic expiry** — A pipe expires after five minutes if it is not opened.
- **No account required** — Senders and receivers do not create or sign in to an account.
- **Vanilla frontend** — Plain HTML, CSS, and JavaScript with no frontend build step.
- **Redis support** — A Redis-backed store provides production state management and atomic pipe operations.
- **Deployment ready** — Docker, Docker Compose, Caddy, Render, and Cloudflare Tunnel configurations are included.

## How it works

1. The sender enters text or selects up to 10 MB of payload data.
2. The browser derives a key from the pipe code with Argon2id and encrypts the payload using AES-GCM.
3. Only the encrypted payload, initialization vector, and optional context note are sent to the server.
4. The sender shares the 8-character code through a separate channel.
5. The receiver enters the code and decrypts the payload locally.
6. The pipe is acknowledged and its encrypted contents are removed from the server.

The context note is **not encrypted** and is intended only for non-sensitive labels. Do not include secrets or private information in it.

## Requirements

- Node.js 18 or newer
- npm
- Redis 7 or newer for production
- HTTPS in deployed environments

Web Crypto and the application require a secure context. `localhost` works over HTTP for local development; use HTTPS for LAN, tunnel, or public deployments.

## Quick start

```bash
npm install
cp .env.example .env
npm start
```

The application is available at `http://localhost:3000`.

By default, the application uses an in-memory store. It is suitable for local demos only: data is lost on restart and is not shared across processes.

## Run with Redis

Start Redis locally:

```bash
docker compose up -d redis
REDIS_URL=redis://localhost:6379 npm start
```

Redis-backed production configuration does not persist pipe data to disk. The Redis container in `docker-compose.yml` has persistence disabled and uses `noeviction` for live pipes.

## Testing

With the server running on port 3000:

```bash
npm run smoke
```

The smoke suite checks creation, collisions, opening, acknowledgement, cancellation-related behavior, proof-of-work challenges, quotas, and rate limits.

Run the browser-flow test with:

```bash
npm run e2e
```

Development commands:

```bash
npm run dev       # Start Node.js with file watching
npm run review
```

## Configuration

Copy `.env.example` to `.env`, then configure the deployment:

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3000` | HTTP listening port |
| `REDIS_URL` | unset | Redis connection string; unset enables the in-memory development store |
| `MAX_BUNDLE_BYTES` | `10485760` | Maximum encrypted payload size |
| `MEM_LIMIT_BYTES` | `209715200` | In-memory usage threshold used for proof-of-work and capacity protection |
| `RL_SECRET` | random | Secret used to sign proofs and hash IP/device identifiers |
| `OPERATOR` | `BurnPipe Transfer` | Operator name shown in Terms, Privacy, and Contact pages |
| `CONTACT_EMAIL` | `burnpipetransfer@proton.me` | Public contact address |
| `TRUST_PROXY` | `false` | Set to `true` behind exactly one trusted reverse proxy |

Set `RL_SECRET` to a stable long random value in production. Generate one with:

```bash
openssl rand -hex 32
```

## Deployment

### Render

`render.yaml` defines a Render web service. The repository can be deployed as a Blueprint, or as a Node.js web service using:

- Build: `npm install --omit=dev`
- Start: `npm start`
- Health check: `/healthz`

The included free-tier setup uses ephemeral memory and should not be treated as persistent or horizontally scalable.

### Docker with Redis and automatic HTTPS

The production Compose configuration runs the application, Redis, and Caddy:

```bash
export DOMAIN=transfer.example.com
export RL_SECRET="$(openssl rand -hex 32)"
export OPERATOR="Your Organization"
export CONTACT_EMAIL="support@example.com"

docker compose -f docker-compose.prod.yml up -d --build
```

Make sure the domain's DNS records point to the server and ports 80 and 443 are reachable. Caddy provisions and renews TLS certificates automatically.

### Cloudflare Tunnel

For a temporary public HTTPS demo:

```bash
npm start
cloudflared tunnel --url http://localhost:3000
```

Set `TRUST_PROXY=true` when the application is behind a trusted tunnel or reverse proxy.

## Project structure

```text
public/
  index.html         Application shell
  app.js             Encryption, transfer, and UI logic
  app.css            Application styles
  sw.js              Service worker
  vendor/            Locally hosted Argon2 implementation

server/
  src/server.js      Express API, Socket.IO, security headers, and limits
  src/store.js       Redis and in-memory state implementations
  pages/             Terms, Privacy, Contact, and 404 pages

test/
  smoke.mjs          API smoke tests
  e2e-ui.mjs         Browser-flow test
  review.mjs         Project review checks
```

## Security model

- Payloads are encrypted locally before network transfer.
- AES-GCM is used for authenticated encryption.
- Pipe codes are processed locally; the server stores a derived lookup identifier rather than the original code.
- Argon2id derives the lookup identifier and encryption key with 64 MB memory and three iterations.
- Redis pipe records expire after five minutes.
- Acknowledged pipe data is removed immediately and retained only briefly as tombstone state.
- The application sets CSP, frame, MIME-sniffing, referrer, and HSTS headers where applicable.
- Receiver attempts and API requests are subject to rate limits, quotas, and proof-of-work challenges.

This project is functional, but production deployment still requires an independent security review and real-device testing. The 8-character pipe code is a starting security model, not a replacement for a password designed with a much higher entropy target.

## Operational limitations

- Redis is not bundled with `npm start`; the fallback store is memory-only and single-process.
- Render's included free configuration is ephemeral and is not suitable for reliable production use.
- Socket.IO runs on a single application instance; Redis-backed Socket.IO clustering is not currently configured.
- Delivery acknowledgement is also sent over HTTP.
- The reporting workflow and abuse-report feature are not implemented.
- Argon2 and proof-of-work settings should be benchmarked on the target devices and network before launch.

## License

No license file is currently included. All rights are reserved unless a license is added to the repository.
