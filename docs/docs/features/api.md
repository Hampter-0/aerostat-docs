# Status API and badges

Every AeroStatus site has a small public API, so other sites and tools can show your status. All endpoints allow cross-origin requests and are cached for a short time.

## All services

`GET /api/status` returns the overall status, every service and anything ongoing:

```json
{
  "status": "operational",
  "last_checked": "2026-11-15T16:40:12Z",
  "services": [
    {
      "id": "website",
      "name": "Website",
      "group": "Websites",
      "status": "online",
      "slow": false,
      "last_checked": "2026-11-15T16:40:12Z",
      "uptime": { "24h": 100, "7d": 99.95, "30d": 99.9, "90d": 99.87 }
    }
  ],
  "ongoing_incidents": [],
  "maintenance_in_progress": []
}
```

`status` is one of `operational`, `degraded` (an incident is ongoing), `outage` (a service is down outside maintenance), `maintenance` or `no_services`. A service is `online`, `offline`, `pending` (not checked yet) or `paused`. `slow` is true while it answers much slower than usual. Each incident and maintenance lists the ids of the `services` it affects. Check URLs are never included.

`uptime` is the share of checks that were up over the last 24 hours, 7, 30 and 90 days, in percent with two decimals. It is the same number the uptime badge shows. A period without any checks yet, like for a service you just added, is `null`. Checks are kept as long as **Keep check history for** under **Settings → Monitoring** (60 days by default), so with a shorter history `90d` covers what is kept. The numbers are worked out once a minute.

## One service

`GET /api/status?service=<id>` returns one service, with only the incidents and maintenance that affect it:

```json
{
  "id": "contact-api",
  "name": "Contact API",
  "group": "APIs",
  "status": "online",
  "slow": false,
  "last_checked": "2026-11-15T16:40:12Z",
  "uptime": { "24h": 100, "7d": 99.95, "30d": 99.9, "90d": 99.87 },
  "ongoing_incidents": [],
  "maintenance_in_progress": []
}
```

An unknown id returns `404` with `{"error": "Unknown service"}`. The id is the last part of the service's URL in the panel (`/manage/services/contact-api`) and is also listed in `/api/status`.

For example, to show a notice on your own site when a service is down:

```js
const res = await fetch('https://status.example.com/api/status?service=contact-api')
const service = await res.json()
if (service.status === 'offline') {
  // show "the contact form is temporarily unavailable"
}
```

## Response times

`GET /api/response-times?range=day` returns the average response time per time slot, the same data as the graph on the status page. `range` is `day` (5 minute slots), `week` (30 minutes) or `month` (2 hours). Add `&service=<id>` for one service.

```json
{
  "range": "day",
  "bucket_seconds": 300,
  "from": "2026-11-23T16:40:00Z",
  "to": "2026-11-24T16:40:00Z",
  "points": [{ "t": "2026-11-23T16:45:00Z", "ms": 142 }]
}
```

## Extra status pages

Every [extra status page](/docs/features/status-pages) has its own API and badges, with only the services on that page. Put the path of the page in front, like `/s/shop/api/status`, or use its own domain.

## Private status pages

While the status page is [private](/docs/features/sign-in#private-status-page), the API answers `401` without a key. Make an API key under **System → API keys** and tick **Status API** under **Can read**, then send it with each request:

```sh
curl -H 'Authorization: Bearer aerostatus_…' https://status.example.com/api/status
```

The key opens `/api/status` and `/api/response-times`. Keep it on a server, not in code that runs in the browser, since anyone who sees it can read your status. Badges and share images stay closed on a private page, since an image can't send a key.

## Badges

`GET /api/badge` returns an SVG badge for a README or website:

```markdown
![Status](https://status.example.com/api/badge)
![Website](https://status.example.com/api/badge?service=website)
![Status](https://status.example.com/api/badge?label=my%20app)
```

`service` picks one service by its id, and `label` replaces the text on the left.

`type` picks what the badge shows:

| Type | Shows |
| --- | --- |
| `status` | Up, down, degraded or maintenance. The default. |
| `uptime` | The uptime of a service, like 99.98%. Add `period=1d`, `7d`, `30d` or `90d`, 7 days by default. |
| `response` | The average response time over the last day. |
| `cert` | How many days are left on the HTTPS certificate. |

`style` picks the look: `flat` (the default), `flat-square` or `for-the-badge`. Colours go from green to red, so 99.9% uptime is green and 95% is red.

```markdown
![Uptime](https://status.example.com/api/badge?service=website&type=uptime&period=7d)
![Response](https://status.example.com/api/badge?service=api&type=response&style=for-the-badge)
```

The **Badge** card on the **Settings** tab of a service in the panel builds the link for you. Services that are hidden from the status page have no badge.
