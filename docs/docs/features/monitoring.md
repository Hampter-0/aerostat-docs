# Monitoring

Add services under **Services → Add service** and pick a check type:

| Type | Checks | Up when |
| --- | --- | --- |
| HTTP(S) | a URL, like `https://example.com/health` | it answers with one of the expected status codes (200 by default) |
| Page in a real browser | a URL | the page loads in a real browser, with its scripts. See [Real browser](#real-browser) |
| gRPC service | a host, optionally with a port (50051) | its health service says `SERVING`. See [Options per type](#options-per-type) |
| WebSocket | a `ws://` or `wss://` address | it accepts the WebSocket handshake |
| Heartbeat (push) | nothing, your service calls AeroStatus | a call arrives at least once per interval. See [Heartbeat checks](#heartbeat-checks) |
| Alert webhook | nothing, Grafana, Alertmanager or Zabbix send alerts | no alert fires. See [Alert webhooks](#alert-webhooks) |
| DNS record | a domain name and a record type: A, AAAA, CNAME, MX or TXT | the name has records of that type, and one of them has the expected value when you set one |
| Server | the CPU, memory, disks and network of a server | its exporter answers. See [Servers](#servers) |
| Ping | a host name or IP address | it answers a ping (ICMP) |
| SNMP device | a host, optionally with a port (161) | it answers over SNMP v2c, with the expected value when you set one |
| RADIUS | a host, optionally with a port (1812) | it gives an answer made with the shared secret |
| TCP port | a host and port, like `example.com:8080` | a connection opens. For anything without a check of its own |
| Docker container | a container, picked from a list | the container runs and is not unhealthy. See [Docker containers](#docker-containers) |
| PostgreSQL | a host, optionally with a port (5432) | it answers like a PostgreSQL server |
| MySQL or MariaDB | a host, optionally with a port (3306) | it greets like a MySQL or MariaDB server |
| Redis | a host, optionally with a port (6379) | it answers `PING` |
| SQL Server | a host, optionally with a port (1433) | it answers like SQL Server |
| MongoDB | a host, optionally with a port (27017) | it answers `hello` |
| MQTT | a broker, optionally with a port (1883) | it answers, and a message arrives when you set a topic |
| Kafka | a broker, optionally with a port (9092) | it says which requests it knows |
| SMTP | a mail server, optionally with a port (25), like `mail.example.com:587` | it greets with `220`. On port 465 over TLS, with a valid certificate |
| IMAP | a mail server, optionally with a port (143), like `mail.example.com:993` | it greets with `* OK`. On port 993 over TLS, with a valid certificate |
| POP3 | a mail server, optionally with a port (110), like `mail.example.com:995` | it greets with `+OK`. On port 995 over TLS, with a valid certificate |
| Minecraft Java | a server address, optionally with a port (25565) | it answers the server list ping |
| Minecraft Bedrock | a server address, optionally with a port (19132) | it answers a Bedrock ping |
| Source game | a server address, optionally with a port (27015) | it answers a server info query. For CS2, Rust, Garry's Mod, ARK and other Source games |
| Steam server list | a server address, optionally with a port (27015) | Steam lists the server. Needs a Steam Web API key |

The database and mail checks need no password. They speak the first few bytes of the real protocol, so a server that hangs counts as down even when its port is open. A server that answers "log in first" is up. The mail checks never send mail. Inside a Docker network a short name such as `db` works too.

Checks run every 30 seconds up to every 24 hours, with a timeout of 10 seconds. A service is marked down after two failed checks in a row. Change this for all services under **Settings → Monitoring**, or per service, see [When it counts as down](#when-it-counts-as-down).

## Options per type

- **SNMP.** Enter the community of the device, or leave it empty for `public`. The **OID** is the value to ask for. Empty asks how long the device has been running. With **Must be** the check is down when the value is something else, for example `1` for a port that has to be up. The community is sent unencrypted, that is how SNMP v2c works, so use it inside your own network.
- **RADIUS.** Add AeroStatus's address as a client on the RADIUS server, with a shared secret. AeroStatus asks for the server's status, which FreeRADIUS answers by default. Some other servers don't know that question. Fill in a **Username** for those. AeroStatus then tries to sign in with a random password. A refusal counts as up, because the server answered. Use a name that doesn't exist, so no real account gets locked.
- **MQTT.** Without options the check is up when the broker answers. With a username the sign-in has to work too. With a **Topic** a message has to arrive within the timeout, and it can have to contain a word. A retained message arrives right away, so that works best.
- **gRPC.** AeroStatus calls `grpc.health.v1.Health/Check`. Enter a **Service name** to ask about one service. Without a name, a server that has no health service is up as well, because it answered.
- **Steam.** Asks Steam whether it lists a server on this IPv4 address and port. Make a key at [steamcommunity.com/dev/apikey](https://steamcommunity.com/dev/apikey).
- **TLS.** MQTT, Kafka, MongoDB and gRPC have **Use TLS**, for ports that only take encrypted connections. Turn on **Ignore certificate errors** for a self-signed certificate.

Passwords, communities, secrets and keys are stored encrypted and never shown again. When you pick another check type, the saved one is removed.

## Real browser

A normal HTTP check only reads what the server sends. A page that is built by scripts can answer with `200` and still stay blank. This check opens the page in Chromium. It is up when the page loads without an error status (400 and higher), and shows your **Keyword** when you set one. The word may be in the title or in the visible text, and scripts get until the timeout to put it there. With **Must not be on the page** the word has to be gone after two seconds.

The browser is a container of its own ([Gotenberg](https://gotenberg.dev)) and uses up to 1 GB of memory, so it is off by default. Add `browser` to `COMPOSE_PROFILES` in `.env` and start it:

```bash
COMPOSE_PROFILES=postgres,browser
```

```bash
docker compose up -d
```

Installed before 0.45.0? Download the new `docker-compose.yml` first, see [Updating](/docs/guide/updating).

AeroStatus opens one page at a time, so give these checks an interval of a few minutes and a timeout of 30 seconds.

The container has a network of its own. A page can't reach Redis or the other containers, and the browser can't open them by their Docker name either. Use the address visitors use. If you turned on **Block private addresses**, also set `BROWSER_BLOCK_PRIVATE=true` in `.env`. AeroStatus checks the address you enter, and this makes the browser refuse private addresses that a page redirects to.

## Servers

A server check reads the CPU, memory, disk space and network of a server. It warns you when one of them reaches a limit, and draws graphs of a day, week, month and year.

AeroStatus doesn't put anything on your server itself. It reads an exporter, a small program that shares the figures over HTTP:

| Server | Exporter | Port |
| --- | --- | --- |
| Linux | [node_exporter](https://github.com/prometheus/node_exporter) | 9100 |
| Windows | [windows_exporter](https://github.com/prometheus-community/windows_exporter) | 9182 |
| Health of drives (SMART), Linux and Windows | [smartctl_exporter](https://github.com/prometheus-community/smartctl_exporter) | 9633 |
| NVIDIA GPUs | [nvidia_gpu_exporter](https://github.com/utkuozdemir/nvidia_gpu_exporter) | 9835 |

::: warning Exporters have no password
Anyone who can reach the port can read everything about the server. Never open it to the internet. Use a private network or VPN, or let the firewall accept only the address of AeroStatus. If it has to go over the internet, put a proxy with HTTPS and a password in front of it and fill in the sign-in in AeroStatus.
:::

**On Linux with Docker.** Start node_exporter with the disks of the server mounted read-only. Replace `10.0.0.5` with the private address of the server, so it only listens there:

```yaml
services:
  node-exporter:
    image: prom/node-exporter:v1.13.1
    restart: unless-stopped
    network_mode: host
    pid: host
    volumes:
      - /:/host:ro,rslave
    command:
      - --path.rootfs=/host
      - --web.listen-address=10.0.0.5:9100
```

Without `network_mode: host` and the mount you get the figures of the container instead of the server.

**The server AeroStatus runs on.** Use `--web.listen-address=172.17.0.1:9100`, the address of the server inside Docker. The internet can't reach it. Then enter `172.17.0.1:9100` in AeroStatus. Does it not answer? Then the firewall of the server blocks Docker. With ufw, allow it with `ufw allow from 172.16.0.0/12 to 172.17.0.1 port 9100 proto tcp`.

**Add the service.** Pick **Server (CPU, memory, disk)** and enter the address, like `10.0.0.5:9100`. AeroStatus adds `http://` and `/metrics`. Under **Drives, GPUs and sign-in** you can add up to four more exporters of the same server, one per line. A password is only sent to the host of the first address.

The server is up when the first exporter answers. When an extra one doesn't, the server stays up and its page says which one is missing.

**Limits.** A new server warns at 90% for CPU, memory and disks. Change or empty them per server. The temperature limit counts for drives and GPUs and is off until you fill it in. A warning starts after three checks in a row at or over the limit, and ends after three checks in a row more than 2 points below it. So a short peak stays quiet. A drive that says it is failing always gives a warning, right after the first check that sees it.

A server over a limit is still up. It doesn't count as downtime, and the warning goes to your [notifications](/docs/features/notifications) and the panel, never to visitors or subscribers.

**On the status page.** A new server is hidden from the status page. You can show it under **Status page**, visitors then see whether it is up. Under **Figures for visitors** you choose what else they see: CPU, memory, disk space of the fullest disk, or network traffic. All of them are off by default. Visitors get the latest numbers instead of the response time. The host name, system, disk names, sizes, graphs and warnings always stay in the panel. The numbers are gone while the server is down or paused.

**What is counted.**

- CPU and network are averages since the check before, so they show from the second check on. With a check every hour you see the average of that hour. Check every minute or so to see short peaks.
- Memory that the system can free up right away, like the disk cache, counts as free.
- The percentage of a Linux disk is the same as in `df`. Temporary and container file systems are left out, and so are virtual network cards.
- With more than 16 disks, the largest 16 are kept.

Figures per 5 minutes are kept for 8 days and per hour for a year, so checking more often doesn't make the database larger. After a year that is about 25 MB for a server with a few disks. **Clear check history** removes them.

## Docker containers

A Docker check asks Docker whether a container runs. AeroStatus only reads. It never starts, stops or changes containers.

**Containers on the same server.** Start the read-only Docker proxy that comes with AeroStatus. Add `docker` to `COMPOSE_PROFILES` in `.env`, so updates keep it running too:

```bash
COMPOSE_PROFILES=postgres,docker
```

Leave out `postgres` when you use your own Postgres. Then start it:

```bash
docker compose up -d
```

Then add a service with the type **Docker container**: pick **This server** and choose the container from the list. A container with a health check counts as down while it is unhealthy. While it is still starting, AeroStatus waits: no result is saved and no message is sent until Docker calls it healthy or unhealthy.

**Containers on other servers.** Run the same proxy on that server and make its port reachable only for AeroStatus, for example over a private network or VPN:

```yaml
services:
  docker-proxy:
    image: tecnativa/docker-socket-proxy:v0.5.0
    restart: unless-stopped
    environment:
      CONTAINERS: 1
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro
    ports:
      - "10.0.0.5:2375:2375"
```

Add it under **Settings → Docker** with a name and its address, like `http://10.0.0.5:2375`, and click **Test**. The service form then lets you pick that host and its containers.

::: warning Never put Docker on the open internet
Docker's port has no password. Only expose the proxy on a private network, and never the Docker socket itself.
:::

The backend looks for the proxy at `http://docker-proxy:2375`. To use something else, set `DOCKER_HOST` in `.env`, for example `unix:///var/run/docker.sock` when you mount the socket yourself (the backend runs as user 10001, so it also needs the socket's group).

## HTTP(S) options

- **Look for a keyword.** The page must contain a word (like `Welcome`), or must not contain one (like `Error`). Upper and lower case don't matter, and only the first 2 MB of a page is searched.
- **Check a value in a JSON answer.** Enter a path like `status`, `data.status` or `checks[0].state` under **JSON value**, and what it must be under **Must be**, like `ok`. Strings compare without quotes, and `true`, `3` or `null` as written. Leave **Must be** empty and the path only has to be there. An answer that isn't JSON fails the check.
- **Warn before the certificate runs out.** For `https://` addresses AeroStatus reads the certificate every few hours and sends one notification when it expires within the chosen number of days (14 by default, empty turns it off). A certificate that has already run out fails the check itself.

Notifications say why a check failed, for example the status code, a missing keyword, a refused connection or a DNS record with another value.

### Request

Open **Request** in the service form to change how an HTTP check asks. WebSocket checks have the same options, apart from the method, the body and redirects.

- **Method.** GET by default. HEAD, POST, PUT, PATCH, DELETE and OPTIONS work too.
- **Headers.** One per line, as `Name: value`, like `X-Api-Key: abc123`.
- **Body.** For POST, PUT and PATCH. A body that looks like JSON is sent as JSON, unless a `Content-Type` header says otherwise.
- **Sign-in.** Basic with a username and password, or a bearer token. The password or token is stored encrypted and never shown again. Leave it empty when you save to keep the saved one. When the server in the address or the proxy changes, enter it again.
- **Ignore certificate errors.** For self-signed certificates. The check still fails when nothing answers.
- **Follow redirects.** 10 by default. With 0 the redirect itself is the answer, so you can expect a `301` or `302`.
- **Proxy.** The check goes through an `http://`, `https://` or `socks5://` proxy. A username and password can go in the address, like `http://user:pass@proxy.local:3128`.
- **Client certificate.** For servers that ask for one (mTLS). Paste the certificate and its private key in PEM. The key is stored encrypted. Emptying the certificate removes the key too.

Passwords, tokens and keys need `SECRET_KEY`, which a normal install sets up by itself. If `SECRET_KEY` changes, enter them again.

## When it counts as down

Open **When it counts as down** in the service form:

- **Timeout.** How long a check may take, between 1 and 60 seconds.
- **Down after.** How many failed checks in a row before the service counts as down and you get a message. Empty uses the setting under **Settings → Monitoring**.
- **Retry every.** After a failed check, check again this soon until it counts as down. With a check every 5 minutes, down after 3 checks and a retry every 30 seconds, you hear within about 6 minutes instead of 15.
- **Upside down.** Down when it answers, up when it doesn't. For a port or page that must stay closed.

## Pausing

Click **Pause** on the **Settings** tab of a service to stop checking it, for example while you move a server. While it is paused there are no checks and no messages, the status page shows it as **Paused** in grey, and the paused time doesn't count against its uptime. **Resume** checks it again within a few seconds.

## Heartbeat checks

Some things can't be checked from outside, like a backup script, a cron job or a server behind a firewall. A heartbeat check turns it around: the job calls AeroStatus when it ran, and AeroStatus warns when the calls stop.

1. Add a service with the type **Heartbeat (push)** and set **Expect a heartbeat every** to how often the job runs.
2. Open the service. Its **Settings** tab shows the **Push URL**, with lines to copy for curl and cron.
3. Call the URL at the end of your job:

```bash
curl -fsS https://status.example.com/api/push/<token>
```

The service goes down when no call arrives within the interval, plus a tenth of it for slack (at least 10 seconds). A new or resumed heartbeat check gets a full interval before that.

- Report a problem yourself with `?status=down&msg=Backup%20failed`. The message shows in the check log and in notifications.
- Add `ping=123` to show a response time in milliseconds.
- GET and POST both work. Calls less than 5 seconds apart count once.

Anyone with the URL can send heartbeats, so keep it private, like a password.

## Alert webhooks

Already watch something with Grafana, Alertmanager or Zabbix? Send its alerts to AeroStatus and show the result on the status page. The service is down while an alert fires and up again once the alert is resolved. AeroStatus never checks it itself.

1. Add a service with the type **Alert webhook**.
2. Open the service. Its **Settings** tab shows the **Alert URL**.
3. Send the alerts there:
   - **Grafana**: add a contact point of the type **Webhook** with the URL, and use it in a notification policy.
   - **Alertmanager**: add a receiver with `webhook_configs` and the URL. Keep `send_resolved` on, so the service comes back up.
   - **Zabbix**: add a media type of the type **Webhook** that POSTs `{"status": "{EVENT.STATUS}", "message": "{EVENT.NAME}"}` to the URL.

Anything else can POST JSON with a `status` and a `message`. `down`, `firing`, `problem` and `critical` count as down, `up`, `ok` and `resolved` as up:

```bash
curl -fsS -X POST -H "Content-Type: application/json" \
  -d '{"status": "down", "message": "Disk full"}' \
  https://status.example.com/api/push/<token>
```

The alert's summary, or its name, shows in the check log and in notifications. When several alerts fire at once, the service stays down until all of them are resolved. It is down from the alert until the alert is resolved, however long that takes. Uptime counts the alerts that came in, so a service that has never had an alert has no uptime yet. Keep the URL private, like a password.

## Groups

Put services in groups, like Websites or APIs, to keep the status page tidy. A service without a group shows under Other. Turn on **Notify for the whole group** to get one message for the group instead of one per service, see [Notifications](/docs/features/notifications#notify-for-the-whole-group).

Each group has two more switches:

- **Open by default** shows its services on the status page right away. Closed groups show only their name and status until a visitor clicks them. A new install opens the first group.
- **Show on status page** hides the whole group from visitors when you turn it off. It keeps being checked and still sends your own alerts.

## Sorting and bulk actions

With a mouse, grab a service or group anywhere and drag it to a new place. The card follows the pointer and the others make room. Press Escape to cancel a drag. Drop a service in another group to move it there, or in **Other** to take it out of its group. With the keyboard, focus the handle, press Space, move it with the arrow keys and press Space again. On a phone, hold the handle and drag.

Tick the box in front of services to select them, or the box next to a group name for the whole group. Ctrl-click (Cmd on a Mac) a service to add it to the selection, Shift-click picks everything between two services. A bar at the bottom then moves them to a group, pauses, resumes or deletes them. Dragging a selected service moves the whole selection.

Groups look like on the status page and show their status. Click a group to fold it, or use **Collapse all** and **Expand all**. The panel remembers this in your browser.

## A service's page

Click a service to open its page. The **Overview** tab shows:

- Uptime over the last 24 hours, 30 days and year, and the average response time of the last day. The year comes from the daily history, so it also covers checks older than your history setting.
- A response-time graph for a day, a week, a month or a year.
- **Test now** and the newest checks.
- **Events**: when it went down and came back, slow periods, server limits, and the incidents and maintenance it was part of.

The **Settings** tab holds the form, the push URL, the badge, **Clear check history** and **Delete**.

**Clone** at the top makes a copy with the same settings and secrets, named "(copy)". It starts checking right away, so change the address first if it should check something else.

**Clear check history** removes the checks, uptime days, slow periods and server figures of one service, for example after a test. Incidents and maintenance stay. It needs the **Delete services** permission.

## On the status page

Open **Status page** on a service to choose how visitors see it:

- **Show on status page**: turn it off to check a service for yourself only. It is left out of the status page, the public API, badges and subscriber emails. You still get your own alerts.
- **Description**: a short line under the name, like "Payments and invoices". Up to 500 characters.
- **Link**: makes the name a link, for example to the website itself. It opens in a new tab.

## Slow responses

Give a service a limit with **Slow above (ms)**, for example 2000. AeroStatus warns when it answers slower than that. Leave the field empty for no slow warnings. It looks at the last checks of a service right after every check:

- A check is **slow** when it took longer than the service's limit.
- A service **turns slow** when 3 of its last 5 checks were slow, so one hiccup stays quiet. Want a warning for every slow check? Set it to 1 of the last 1 under **Settings → Monitoring**.
- It is **back to normal** after 2 checks in a row below the limit.

You get one message on every channel that is on, like "API: degraded performance" with "API responds slowly: 2400 ms, limit 2000 ms". The status page shows a **Degraded performance** notice that links to the slow service, the service shows **Degraded performance** in yellow, and its day in the uptime bars turns yellow too. Services that turn slow at the same moment share one message, named by their group or **All**. A second message follows when they are back to normal. Pick per person where you get it under **Profile → Notifications** (Response times rise), and see how it looks with **Send test** under **Settings → Notifications**.

## Private addresses

Checks can reach your own network by default, like 192.168.x.x, 10.x.x.x and localhost, so you can watch services that aren't on the internet. Turn on **Block private addresses** under **Settings → Monitoring** when people you don't fully trust can add services. Checks then can't reach those addresses.

Cloud metadata addresses, like 169.254.169.254, are always blocked. They hand out secret keys on most cloud servers. A check to such an address fails with "This address is blocked for checks", also when a host name or a redirect points there.

## Check log

**System → Check log** lists every check of every service, newest first. Filter on down or up checks, one service, a date range, or search for an error. A failed check shows why, and the **i** button shows what came back: the status line, useful headers and the start of the page, or the technical error. Checks are kept as long as your history setting under **Settings → Monitoring**. The details are only shown in the panel.

**Test now** on a service page runs the check right away and shows the result in a message. The result is saved in the check log like any other check and counts for alerts. A paused service isn't saved. **Open the check log** on the service page shows only that service. Heartbeat checks and alert webhooks have no Test now, since they wait for a call.

## Late checks

When a service hasn't been checked for three times its interval, plus two minutes, the status page shows a **Late checks** notice. Then the status may be out of date, for example because the backend stopped. Paused services never count as late. Hide the notice under **Settings → Appearance → Notices on the status page**.

## Uptime bars

The status page shows a bar per day for the last 60 days. A day with an incident, maintenance or downtime gets its own colour and icon. A critical incident counts as downtime. Downtime during maintenance shows as maintenance, in blue. Hover a day to see what happened and that day's average response time, or click it to open the incident or maintenance.

Next to each service's status you see the response time of its last check. Response times only count checks that were up.

## Response time graph

Under Live Status the status page shows the average response time of all services, or of one service picked from the list, for the last day, week or month. Hover or tap the line to see the time and the value. The dashboard in the panel shows the same graph for each group, with a year range on top. Only checks that were up count, and a period with too few checks says so instead of drawing a line.

## Uptime history

**Incidents → Uptime** on the status page shows a calendar per month for each service, three months at a time. Each day has the same colour and details as the bars. The daily totals are kept after the raw checks are cleaned up, so the history goes back further than 60 days.

How long check results are kept is set with `METRICS_RETENTION_DAYS` or under **Settings → Monitoring**.

::: tip Checked from the backend
Checks run from inside the backend container. A service that works in your browser but shows as down is often blocked by a firewall, see [Troubleshooting](/docs/reference/troubleshooting).
:::
