# Updating

```bash
docker compose pull && docker compose up -d
```

This is also what **Copy update command** in the panel gives you. Database migrations run on start, and AeroStatus makes a [backup](/docs/features/backups) before it changes the database.

## What stays the same in 1.x

From 1.0 on you can update within 1.x without reading up first:

- **Your data comes along.** You can go from any older version straight to the newest one. AeroStatus changes the database itself and makes a backup first.
- **The API stays.** The [status API](/docs/features/api), metrics, badges, push URLs and the webhook only get new fields. Existing ones keep their name and meaning.
- **Your settings stay.** Lines in `.env` and an older `docker-compose.yml` keep working.
- **Your code themes stay.** The class names and variables named in the docs keep working. Other parts of the page can change.

Something that has to break waits for 2.0 and is announced in the releases first. A security fix is the only exception.

Going back to an older version is not supported once the database has changed. Restore the backup from before the update instead.

## Releases

What changed in each version is in the [releases](https://github.com/Hampter-0/AeroStatus/releases).

::: tip Docker container checks
Using the Docker proxy? Put `docker` in `COMPOSE_PROFILES` in your `.env`, like `COMPOSE_PROFILES=postgres,docker`. Then `docker compose pull && docker compose up -d` updates the proxy too. It needs the `docker-compose.yml` from 0.31.0 or newer.
:::

::: tip Installed before 0.27.2?
Add `COMPOSE_PROFILES=postgres` to your `.env` when you use the Postgres that comes with AeroStatus. Without it, `docker compose pull` skips the Postgres image, so it never gets updates. With your own Postgres you don't need it.
:::

::: warning Installed before 0.36.0?
Older `.env.example` files set the database password to `change_me`. **System → Health** warns when AeroStatus still uses it. Your install keeps working, but pick a new password. Change it in Postgres first, then in `.env`:

```bash
docker compose exec postgres psql -U aerostat -c "ALTER USER aerostat PASSWORD 'a-new-long-password'"
```

Then set the same password in `DB_PASSWORD` in `.env`, and in `DATABASE_URL` if you have that line. Run `docker compose up -d`. With the newest compose file AeroStatus also saves it in the `secrets` volume, so later you can remove `DB_PASSWORD` from `.env` and it keeps working.
:::

## From AeroStat to AeroStatus

AeroStat is called AeroStatus since 0.48.0. You don't have to do anything: update like always and your data, sign-ins, API keys and settings stay. These old names keep working in every 1.x version and go away in 2.0:

| | Old name | New name |
| --- | --- | --- |
| Images | `hampternom/aerostat-backend`, `hampternom/aerostat-frontend` | `hampternom/aerostatus-backend`, `hampternom/aerostatus-frontend` |
| Settings in `.env` | `AEROSTAT_VERSION`, `AEROSTAT_BIND`, `AEROSTAT_PORT`, `AEROSTAT_DOMAIN` | `AEROSTATUS_VERSION`, `AEROSTATUS_BIND`, `AEROSTATUS_PORT`, `AEROSTATUS_DOMAIN` |
| Command line | `aerostat cli` | `aerostatus cli` |
| Webhook signature | `X-AeroStat-Signature` | `X-AeroStatus-Signature` |
| Metrics | `aerostat_service_up` and the others | `aerostatus_service_up` and the others |
| API keys | start with `aerostat_` | start with `aerostatus_` |

Webhooks send both headers and `/metrics` shows every metric under both names, so you can switch your own tools when it suits you.

To move to the new images, get the [newest compose file](#new-settings) and run `docker compose up -d`. The new names in `.env` need that file too.

::: danger Keep your project and database name
Don't add `COMPOSE_PROJECT_NAME`, `DB_USER` or `DB_NAME` from the new `.env.example` to an install from before 0.48.0. Docker finds your data by those names and would start with an empty database. Did it happen? Your data is still there. Remove the lines and run `docker compose up -d` again.
:::

Two things do change:

- **Checks and webhooks** now introduce themselves as `AeroStatus/<version>`. Update your firewall if it lets them through by the name `AeroStat/`.
- **RADIUS checks** send `AeroStatus` as their NAS identifier.

## Pin a version

`AEROSTATUS_VERSION` in `.env` picks the image tag. `latest` follows every release; set a version like `0.27.0` to stay on it until you change it.

## New settings

New releases sometimes add a setting to `.env.example`, like `SECRET_KEY` in 0.12.0. Docker only passes a setting to AeroStatus when `docker-compose.yml` lists it, so get the newest compose file too. Your `.env` and `docker-compose.override.yml` stay as they are:

```bash
cp docker-compose.yml docker-compose.yml.bak
curl -O https://raw.githubusercontent.com/Hampter-0/AeroStatus/main/deploy/docker-compose.yml
docker compose up -d
```

If you changed `docker-compose.yml` yourself, compare it with the `.bak` copy and move your changes to `docker-compose.override.yml`.

## Update notices

The panel shows the running version at the bottom of the sidebar. When a newer release is out, people with the View system permission see a notice on the dashboard with a link to the release notes and a button that copies the update command. AeroStatus reads the public releases feed on GitHub every six hours, and right away when you click **Check for updates** under **System → Updates**. Nothing about your installation is sent; set `UPDATE_CHECK=false` to turn it off.

## Update from the panel

The optional updater container lets admins install a new version with **Update now** under **System → Updates**. It runs `docker compose pull` and `docker compose up -d` in your AeroStatus folder, so it needs the Docker socket, which is the same as root on your server. That is why it is off until you start it yourself, from the folder with `docker-compose.yml`:

```bash
docker compose --profile updater up -d
```

Add `updater` to `COMPOSE_PROFILES` in `.env` to keep it on after a restart, for example `COMPOSE_PROFILES=postgres,updater`. **System → Updates** says whether updates from the panel are on or off. The button only shows when a newer version is out and the updater runs. While it runs the page shows how far it is: start, download, restart. You keep seeing the old version until the restart, and the page reloads by itself when the update is done. When it fails, admins see the last lines of the output. A backup is made first when **Backup before an update** is on. Leave the updater off if other people can reach your server's Docker.

::: tip Docker container checks down after an update from the panel?
The updater before 0.44.1 gave the backend the wrong Docker address. Run `docker compose up -d` on the server to fix it right away. From 0.44.1 on the backend corrects this itself.
:::

## Automatic updates

AeroStatus doesn't update itself on a schedule. If you want automatic updates, run [Watchtower](https://containrrr.dev/watchtower/) next to it, limited to the AeroStatus containers:

```yaml
  watchtower:
    image: containrrr/watchtower
    restart: unless-stopped
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
    command: --cleanup --interval 21600 aerostatus-frontend-1 aerostatus-backend-1
```

Installed before 0.48.0? Your containers are called `aerostat-frontend-1` and `aerostat-backend-1`.
