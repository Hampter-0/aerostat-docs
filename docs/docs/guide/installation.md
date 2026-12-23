# Installation

You only need a Linux server with Docker and the Compose plugin, version 2.20 or newer. Check it with `docker compose version`. Postgres and Redis come with AeroStatus, so there is nothing else to install.

## System requirements

One CPU core, 1 GB of memory and 2 GB of free disk space, on amd64 or arm64. That is enough for hundreds of services that are checked every minute. Backups and a long history take more disk space.

## 1. Get the files

Make a folder and download the compose file and the example settings:

```bash
mkdir aerostatus && cd aerostatus
curl -O https://raw.githubusercontent.com/Hampter-0/AeroStatus/main/deploy/docker-compose.yml
curl -o .env https://raw.githubusercontent.com/Hampter-0/AeroStatus/main/deploy/.env.example
```

## 2. Start it

Docker downloads the images the first time. On the first start AeroStatus makes a random database password and its keys, so there is nothing to fill in.

```bash
docker compose up -d
```

## 3. Set it up in the browser

Open `http://your-server:3000/manage`. The setup asks for a one-time code, so nobody else can claim your fresh install. AeroStatus prints it in a Welcome box in its logs:

```bash
docker compose logs backend
```

Then create your account and give the status page a name, an address, a timezone, a logo and a theme. Email, alerts in Discord or Slack and a first service are optional. Skip them and set them up later under **Settings**.

Port 3000 taken already? Set `AEROSTATUS_PORT` in `.env` to a free port and run `docker compose up -d` again. The backend, Redis and Postgres don't use any ports on the server.

Next, add [HTTPS](/docs/guide/reverse-proxy). The compose file comes with Caddy for that, so it takes two lines in `.env`.

::: tip Keep the secrets safe
The password and keys live in the `secrets` volume. Keep a copy next to your [backups](/docs/features/backups): without the same `SECRET_KEY`, everyone has to set up their authenticator app again. Show them with `docker compose run --rm --entrypoint cat init /secrets/aerostat.env`.
:::

::: tip Checking Docker containers
To check containers on this server, also start the read-only Docker proxy. Set this in `.env` and run `docker compose up -d` again:

```bash
COMPOSE_PROFILES=postgres,docker
```

Using your own Postgres? Then it's just `COMPOSE_PROFILES=docker`. See [Docker containers](/docs/features/monitoring#docker-containers).
:::

::: details Setting up without the browser
Create the owner account on the command line instead. It asks for a password twice:

```bash
docker compose exec -it backend aerostatus create-admin --username admin
```
:::

## Using your own Postgres

Already running Postgres? Empty `COMPOSE_PROFILES=` in `.env`, so the bundled Postgres doesn't start, and point `DATABASE_URL` at your own database. AeroStatus creates its tables on first start, but the database and user must exist. With `psql` as a superuser:

```sql
CREATE USER aerostatus WITH PASSWORD 'a-long-random-password';
CREATE DATABASE aerostatus OWNER aerostatus;
```

How AeroStatus reaches the database depends on where Postgres runs.

### Postgres in another Compose project

For example next to pgAdmin. Join AeroStatus's backend to that project's network with a `docker-compose.override.yml` next to `docker-compose.yml`. Compose reads it automatically:

```yaml
services:
  backend:
    networks:
      - default
      - postgresql

networks:
  postgresql:
    external: true
    name: postgresql_default
```

Find the network name with `docker network ls`, and use the Postgres container name as the host:

```ini
DATABASE_URL=postgres://aerostatus:a-long-random-password@postgresql-db-1:5432/aerostatus
```

### Postgres installed on the server

Use `host.docker.internal` as the host:

```ini
DATABASE_URL=postgres://aerostatus:a-long-random-password@host.docker.internal:5432/aerostatus
```

Postgres must then accept connections from the Docker network. In `postgresql.conf` set `listen_addresses` to include the Docker bridge address, for example `listen_addresses = 'localhost,172.17.0.1'`, and in `pg_hba.conf` allow the Docker subnet:

```
host  aerostatus  aerostatus  172.16.0.0/12  scram-sha-256
```

## Redis

Redis runs as part of the compose file and needs no setup. It only holds data that AeroStatus rebuilds from Postgres on every start (the daily uptime bars) and short-lived sign-in counters, so it keeps nothing on disk.
