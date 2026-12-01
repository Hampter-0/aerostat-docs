# Notifications

AeroStat can tell you when something happens on Discord, Slack, your own webhook and by email.

## Discord, Slack and your own webhook

Under **Settings → Notifications**, add one or more of these and pick which events to send:

- **Discord webhook URL**: in Discord, Server settings → Integrations → Webhooks → New Webhook → Copy Webhook URL.
- **Slack webhook URL**: create a Slack app with Incoming Webhooks turned on, add a webhook to your channel and copy its URL (`https://hooks.slack.com/services/…`).
- **Your own webhook URL**: gets a `POST` with JSON for every event, for your own scripts or tools like n8n. See [Webhook messages](#webhook-messages) below.

The events you can pick:

- a service goes down (after two failed checks in a row) or comes back up, with how long it was down
- the HTTPS certificate of a service runs out soon (off by default, since a channel is often public)
- services answer much slower than usual, and when they are back to normal (see [Monitoring](/features/monitoring#slower-than-usual))
- an incident is posted, updated or resolved (not for a past incident you add afterwards)
- maintenance is planned, starts, ends or is cancelled

Set the status page address under **Settings → General**, so messages link to the incident or maintenance. **Send test message** sends a sample to every channel you added. Saved URLs and the webhook secret are never shown in full again.

## Notify for the whole group

When a whole group goes down at once, you don't want a message per service. Under **Services**, click **Edit** on a group and turn on **Notify for the whole group**. It works like a group monitor in Uptime Kuma:

- When the first service in the group goes down, you get **one message**, like "Mail is down", with the service that started it and every service in the group that was down at that moment.
- While the group stays down, other services in it going down send **nothing**.
- When every service in the group works again, you get **one message**, like "Mail is back up", with how long it lasted.

**Resend every (minutes)** repeats the down message while the group stays down; leave it empty to send it once. This works for every channel: Discord, Slack, your webhook and email. Services that are not in a group, or in a group with this off, get a message of their own.

## Webhook messages

Your webhook gets a `POST` with `Content-Type: application/json`:

```json
{
  "event": "service_down",
  "title": "Mail is down",
  "description": "SMTP: It did not answer. Down since 1 Dec 2026, 17:02 CET.",
  "color": "#ED4245",
  "url": "https://status.example.com/",
  "image": null,
  "fields": [{ "name": "Services down", "value": "SMTP, Webmail" }],
  "site": "Example status",
  "sent_at": "2026-12-01T16:02:11Z"
}
```

`event` is one of the event names above, like `service_down`, `service_up`, `incident_created` or `maintenance_started`, or `test` for the test button.

With a **webhook secret**, each request has an `X-AeroStat-Signature` header: `sha256=` followed by the HMAC-SHA256 of the raw body, with your secret as key. Check it before you trust a request, for example in Node.js:

```js
const crypto = require('crypto')
const expected = 'sha256=' + crypto.createHmac('sha256', secret).update(rawBody).digest('hex')
const ok = crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(req.headers['x-aerostat-signature'] || ''))
```

Anything other than a `2xx` answer counts as failed and shows up in the [delivery log](#delivery-log).

## Email

Panel users can get the same notifications by email. Add your mail server to `.env`:

```ini
SMTP_HOST=mail.example.com
SMTP_PORT=465
SMTP_ENCRYPTION=tls
SMTP_USERNAME=noreply@example.com
SMTP_PASSWORD=your-password
SMTP_FROM_ADDRESS=noreply@example.com
```

Restart with `docker compose up -d`. People with the Email settings permission see the settings under **System → Email** and can send a test email there; the password is never shown.

Each user then picks their notifications on their **Profile**, and only gets the ones their roles let them see: services, incidents or maintenance. Everyone gets their own email, so addresses are never shared. Suspended users get nothing.

## Delivery log

**System → Deliveries** lists every message sent to Discord, Slack, your webhook and by email: when, where it went, and whether it worked, with the error when it didn't.

- **View** shows what was sent: the JSON, or the email as it looked.
- **Retry** sends a failed message again, to the channel as it is set up now.
- Filter by channel, or show only the failed ones.

Messages are kept for 30 days. Security emails, like password reset links and sign-in codes, are never stored. The log needs the **Delivery log** permission and Retry the **Send again** permission; everyone who could change the notification settings got both.
