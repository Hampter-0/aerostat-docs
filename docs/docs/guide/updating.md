# Updating

```bash
docker compose pull && docker compose up -d
```

This is also what **Copy update command** in the panel gives you. Database migrations run on start, and AeroStat makes a [backup](/docs/features/backups) before it changes the database.

What changed in each version is in the [releases](https://github.com/Hampter-0/AeroStat/releases).

::: tip Docker container checks
Using the Docker proxy? Put `docker` in `COMPOSE_PROFILES` in your `.env`, like `COMPOSE_PROFILES=postgres,docker`. Then `docker compose pull && docker compose up -d` updates the proxy too. It needs the `docker-compose.yml` from 0.31.0 or newer.
:::

::: tip Installed before 0.27.2?
Add `COMPOSE_PROFILES=postgres` to your `.env` when you use the Postgres that comes with AeroStat. Without it, `docker compose pull` skips the Postgres image, so it never gets updates. With your own Postgres you don't need it.
:::

::: warning Installed before 0.36.0?
Older `.env.example` files set the database password to `change_me`. **System → Health** warns when AeroStat still uses it. Your install keeps working, but pick a new password. Change it in Postgres first, then in `.env`:

```bash
docker compose exec postgres psql -U aerostat -c "ALTER USER aerostat PASSWORD 'a-new-long-password'"
```

Then set the same password in `DB_PASSWORD` in `.env`, and in `DATABASE_URL` if you have that line. Run `docker compose up -d`. With the newest compose file AeroStat also saves it in the `secrets` volume, so later you can remove `DB_PASSWORD` from `.env` and it keeps working.
:::

## Pin a version

`AEROSTAT_VERSION` in `.env` picks the image tag. `latest` follows every release; set a version like `0.27.0` to stay on it until you change it.

## New settings

New releases sometimes add a setting to `.env.example`, like `SECRET_KEY` in 0.12.0. Docker only passes a setting to AeroStat when `docker-compose.yml` lists it, so get the newest compose file too. Your `.env` and `docker-compose.override.yml` stay as they are:

```bash
cp docker-compose.yml docker-compose.yml.bak
curl -O https://raw.githubusercontent.com/Hampter-0/AeroStat/main/deploy/docker-compose.yml
docker compose up -d
```

If you changed `docker-compose.yml` yourself, compare it with the `.bak` copy and move your changes to `docker-compose.override.yml`.

## Update notices

The panel shows the running version at the bottom of the sidebar. When a newer release is out, people with the View system permission see a notice on the dashboard with a link to the release notes and a button that copies the update command. AeroStat reads the public releases feed on GitHub every six hours, and right away when you click **Check for updates** under **System → Updates**. Nothing about your installation is sent; set `UPDATE_CHECK=false` to turn it off.

## Update from the panel

The optional updater container lets admins install a new version with **Update now** under **System → Updates**. It runs `docker compose pull` and `docker compose up -d` in your AeroStat folder, so it needs the Docker socket, which is the same as root on your server. That is why it is off until you start it yourself, from the folder with `docker-compose.yml`:

```bash
docker compose --profile updater up -d
```

Add `updater` to `COMPOSE_PROFILES` in `.env` to keep it on after a restart, for example `COMPOSE_PROFILES=postgres,updater`. **System → Updates** says whether updates from the panel are on or off. The button only shows when a newer version is out and the updater runs. While it runs the page shows how far it is: start, download, restart. You keep seeing the old version until the restart, and the page reloads by itself when the update is done. When it fails, admins see the last lines of the output. A backup is made first when **Backup before an update** is on. Leave the updater off if other people can reach your server's Docker.

::: tip Docker container checks down after an update from the panel?
The updater before 0.44.1 gave the backend the wrong Docker address. Run `docker compose up -d` on the server to fix it right away. From 0.44.1 on the backend corrects this itself.
:::

## Automatic updates

AeroStat doesn't update itself on a schedule. If you want automatic updates, run [Watchtower](https://containrrr.dev/watchtower/) next to it, limited to the AeroStat containers:

```yaml
  watchtower:
    image: containrrr/watchtower
    restart: unless-stopped
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
    command: --cleanup --interval 21600 aerostat-frontend-1 aerostat-backend-1
```
