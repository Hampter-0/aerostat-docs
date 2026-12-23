# Configuration

All settings go in `.env` next to `docker-compose.yml`. After a change, run `docker compose up -d` to apply it.

Site name, contact link, colour, logo, favicon, timezone and data retention can also be changed in the panel under **Settings**; the panel value wins.

Installed before 0.48.0? The settings that start with `AEROSTATUS_` were called `AEROSTAT_`. Both work with the newest `docker-compose.yml`. See [From AeroStat to AeroStatus](/docs/guide/updating#from-aerostat-to-aerostatus).

## Install

| Variable | Default | |
| --- | --- | --- |
| `AEROSTATUS_VERSION` | `latest` | Image tag to run |
| `AEROSTATUS_BIND` | `0.0.0.0` | Address the status page listens on. `127.0.0.1` behind a [reverse proxy](/docs/guide/reverse-proxy) |
| `AEROSTATUS_PORT` | `3000` | Port the status page listens on |
| `COMPOSE_PROJECT_NAME` | `aerostatus` | The name Docker gives the containers and volumes. Never change it after the first start |
| `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` | Made on the first start | Encrypts form data in the panel. Set it only to use your own: `openssl rand -base64 32` |
| `TRUSTED_PROXY_HOPS` | `1` | Only for proxies that add to `X-Forwarded-For`, see [TRUSTED_PROXY_HOPS](/docs/guide/reverse-proxy#trusted-proxy-hops). Not used when there are [trusted proxies](/docs/guide/reverse-proxy#trusted-proxies) in the panel |
| `AEROSTATUS_DOMAIN` | | Your domain, for the Caddy that comes with the compose file. See [Reverse proxy](/docs/guide/reverse-proxy#caddy-from-the-compose-file) |
| `CLOUDFLARE_TUNNEL_TOKEN` | | The token of a Cloudflare Tunnel. See [Cloudflare Tunnel](/docs/guide/reverse-proxy#cloudflare-tunnel) |
| `RUST_LOG` | `info` | Backend log level |

## Database

| Variable | Default | |
| --- | --- | --- |
| `COMPOSE_PROFILES` | `postgres` | Extra parts to start: `postgres` for the Postgres that comes with AeroStatus, `docker` for the read-only Docker proxy, `browser` for [checks in a real browser](/docs/features/monitoring#real-browser), `caddy` for HTTPS and `tunnel` for a Cloudflare Tunnel. Comma separated, like `postgres,docker`. Leave out `postgres` when you use your own |
| `DOCKER_HOST` | `http://docker-proxy:2375` | Where Docker container checks ask which containers run |
| `BROWSER_URL` | `http://browser:3000` | Where browser checks open their pages |
| `BROWSER_BLOCK_PRIVATE` | `false` | Set to `true` so the browser refuses private addresses, also when a page redirects to one |
| `DATABASE_URL` | Made on the first start | Postgres connection string. Set it for your own Postgres |
| `DATABASE_MAX_CONNECTIONS` | `20` | How many Postgres connections the backend may open at once, from 2 to 200. Raise it for hundreds of services or many visitors at the same time |
| `DB_USER`, `DB_PASSWORD`, `DB_NAME` | `aerostatus`, random, `aerostatus` | The Postgres that comes with AeroStatus only. The password is made on the first start when empty |
| `METRICS_RETENTION_DAYS` | `60` | Days of check results to keep |

## Site defaults

| Variable | Default | |
| --- | --- | --- |
| `SITE_NAME` | `AeroStatus` | Default site name |
| `CONTACT_URL` | | Default contact link |
| `PRIMARY_COLOR` | `#1678c2` | Button and link colour of the Default theme. Nord and Hampternom keep their own. |
| `UPDATE_CHECK` | `true` | Show people who can view System when a newer release is out |

## Sign-in

| Variable | Default | |
| --- | --- | --- |
| `SECRET_KEY` | Made on the first start | Encrypts authenticator app secrets. Set it only to use your own: `openssl rand -hex 32` |
| `SESSION_DAYS` | `30` | How long a panel sign-in lasts (max 365) |
| `LOGIN_MAX_FAILURES_PER_IP` | `10` | Failed sign-ins from one IP before a block. IPv6 addresses count per /64 block, since one connection gets a whole block |
| `LOGIN_MAX_FAILURES_PER_ACCOUNT` | `30` | Failed sign-ins on one account before new IPs are blocked; IPs that signed in to it in the last 90 days still get in |
| `LOGIN_LOCKOUT_MINUTES` | `15` | How long a block lasts |

## Email

See [email notifications](/docs/features/notifications#email). You can also set all of these under **Settings → Email** in the panel. Settings saved there are used instead of the ones below.

| Variable | Default | |
| --- | --- | --- |
| `SMTP_HOST` | | Mail server. Empty turns email off |
| `SMTP_PORT` | `465` or `587` | Mail server port, follows `SMTP_ENCRYPTION` |
| `SMTP_ENCRYPTION` | `starttls`, or `tls` on port 465 | `tls`, `starttls` or `none` |
| `SMTP_USERNAME` | | Mail server login |
| `SMTP_PASSWORD` | | Mail server password. Never shown in the panel |
| `SMTP_FROM_ADDRESS` | `SMTP_USERNAME` | Address emails are sent from |
| `SMTP_FROM_NAME` | Site name | Name emails are sent from |

## Backups

| Variable | Default | |
| --- | --- | --- |
| `BACKUP_DIR` | `/data/backups` | Where backups are stored |
| `PG_DUMP_PATH`, `PG_RESTORE_PATH`, `PSQL_PATH` | `pg_dump`, `pg_restore`, `psql` | The PostgreSQL tools, only needed outside Docker |
