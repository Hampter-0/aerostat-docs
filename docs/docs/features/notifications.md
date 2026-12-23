# Notifications

AeroStatus can tell you when something happens on Discord, Slack, Microsoft Teams, Telegram, Matrix, Signal, ntfy, Gotify, Pushover, PagerDuty, your own webhook and by email.

## Channels

![The integrations for every channel](/screenshots/integrations.png)

**Settings → Notifications → Integrations** shows a card for every channel. Search them or pick a category. Click **Configure webhook** on a card to set it up:

- **Discord**: in Discord, Server settings → Integrations → Webhooks → New Webhook → Copy Webhook URL.
- **Slack**: create a Slack app with Incoming Webhooks turned on, add a webhook to your channel and copy its URL (`https://hooks.slack.com/services/…`).
- **Your own webhook**: gets a `POST` with JSON for every event, for your own scripts or tools like n8n. See [Webhook messages](#webhook-messages) below.
- **Email**: opens **Settings → Email**, where you set up the mail server.

The chat and push channels open a form of their own. Tokens are stored encrypted and never shown again, so leave such a field empty to keep the saved one. **Send test** sends a sample to that channel only, and **Remove** deletes its settings.

| Channel | What you need |
| --- | --- |
| **Telegram** | Make a bot with `/newbot` at BotFather and copy the bot token. Add the bot to your group or channel and fill in its chat ID (groups and channels start with `-100`). For a group with topics, add the topic ID. |
| **Microsoft Teams** | In Teams, open **Workflows** on the channel and pick **Post to a channel when a webhook request is received**. Copy the workflow URL. Messages arrive as an Adaptive Card. |
| **Matrix** | A bot account on any homeserver. Fill in the homeserver, the room ID (Room settings → Advanced) and the access token of the bot, and invite the bot to the room. |
| **Signal** | Signal has no official API. Run [signal-cli-rest-api](https://github.com/bbernhard/signal-cli-rest-api) next to AeroStatus and link a phone number to it. Fill in its address, the sender number and the recipients (phone numbers or group IDs, split by commas). |
| **ntfy** | A topic name, like `aerostatus-alerts-x7k2`. Leave the server empty for ntfy.sh or fill in your own. Add an access token for a topic that needs a login. Down messages get the highest priority. |
| **Gotify** | The address of your Gotify server and the token of an application you made in it. |
| **Pushover** | Your user key (or a group key) and the API token of an application you made on pushover.net. Pick a device to send to one device only. |
| **PagerDuty** | In PagerDuty, open a service, go to **Integrations** and add **Events API V2**. Copy its integration key. A service or group going down opens an alert and it is resolved when it is back. An incident opens an alert until it is resolved. Other messages, like maintenance, don't go to PagerDuty. The test button opens a test alert and resolves it right away. |

AeroStatus refuses addresses that point at cloud metadata services, so a channel can't be used to read secrets from the server it runs on. Addresses in your own network, like a Gotify or signal-cli container, work fine.

The switch on a card turns a channel off and on again without losing its settings. Turning off Email stops notification emails for everyone. Account emails like reset links and sign-in codes are always sent. Below the cards, pick which events to send.

The events you can pick:

- a service goes down (after two failed checks in a row) or comes back up, with how long it was down
- the HTTPS certificate of a service runs out soon (off by default, since a channel is often public)
- services answer slower than their limit, and when they are back to normal (see [Monitoring](/docs/features/monitoring#slow-responses))
- a server reaches a limit for CPU, memory, disk space or temperature, or has a failing drive (see [Servers](/docs/features/monitoring#servers))
- an incident is posted, updated or resolved (not for a past incident you add afterwards)
- maintenance is planned, starts, ends or is cancelled

Set the status page address under **Settings → General**, so messages link to the incident or maintenance. **Send test message** sends a sample to every channel that is on, and a test email to you when email is set up. Saved URLs and the webhook secret are never shown in full again.

## Notify for the whole group

When a whole group goes down at once, you don't want a message per service. Under **Services**, click **Edit** on a group and turn on **Notify for the whole group**:

- When the first service in the group goes down, you get **one message**, like "Mail is down", with the service that started it and every service in the group that was down at that moment.
- While the group stays down, other services in it going down send **nothing**.
- When every service in the group works again, you get **one message**, like "Mail is back up", with how long it lasted.

**Resend every (minutes)** repeats the down message while the group stays down. Leave it empty to send it once. This works for every channel and for email. Services that are not in a group, or in a group with this off, get a message of their own.

## Per service

Open a service under **Services** and look under **Notifications**:

- **Send to** picks the channels for this service. **Every channel that is on** is the default. With **Only these channels**, tick the ones it uses, for example only Pushover for the database and only Discord for the website. A channel you tick that is off sends nothing.
- **Resend every** repeats the down message while the service stays down, for example every 30 minutes. Leave it empty to send it once. When the service is in a group with **Notify for the whole group** on, the group setting is used instead.

Incidents and maintenance go to the channels of the services they affect. One that is about every service goes to every channel. Email for subscribers on the status page doesn't follow this, see [Subscribers](/docs/features/subscribers).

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

With a **webhook secret**, each request has an `X-AeroStatus-Signature` header: `sha256=` followed by the HMAC-SHA256 of the raw body, with your secret as key. Check it before you trust a request, for example in Node.js:

```js
const crypto = require('crypto')
const expected = 'sha256=' + crypto.createHmac('sha256', secret).update(rawBody).digest('hex')
const ok = crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(req.headers['x-aerostatus-signature'] || ''))
```

The same value is also in `X-AeroStat-Signature`, the name from before 0.48.0.

Anything other than a `2xx` answer counts as failed and shows up in the [delivery log](#delivery-log).

## Message templates

![Editing a message template with a live preview](/screenshots/template.png)

::: v-pre
**Settings → Notifications → Message templates** lists every message AeroStatus sends, with its subject and whether it is on. Click **Edit** to change one.

There are two kinds:

- **Notifications** about services, incidents and maintenance. They have a title and text for Discord, Slack and your webhook, and their own email with a subject and a body.
- **Account emails**: the password reset link, the sign-in code, the new sign-in email and the emails about account changes. They only have an email. The reset button and the sign-in code are always added below your text.

The fields start with the built-in code, so you change what is there. Every email gets your logo (or the site name) at the top, and buttons and links in your accent colour.

Write a value between double curly brackets to fill it in, or click it under **Values** to add it where your cursor is:

```
{{ service }} is down
{{ reason }} Down since {{ since }}.
```

Every notification has `{{ site }}`, `{{ link }}` and `{{ affected }}` (the affected services). Every account email has `{{ site }}` and `{{ username }}`. The other values depend on the message. The edit page lists them.

Templates use the [Jinja](https://jinja.palletsprojects.com/en/stable/templates/) syntax, so parts can show only sometimes:

```
{% if severity == "Critical" %}@here {% endif %}{{ title }}
```

### Email body

Write the email body in Markdown or HTML:

```markdown
# {{ service }} is down

{{ reason }}

[Open the status page]({{ link }})
```

Values are made safe for HTML, so a message with `<` in it can't break the email. Notification emails also get the details, like the status and the affected services, and a button to the status page below your text.

### Test, reset and turn off

The preview shows the whole email, with your logo, filled in with sample values as you type. **Send test** sends the message with those sample values to your channels and to your own email. **Reset to default** brings back the built-in code.

Untick **Enabled** to stop sending a message, to every channel and by email. Reset links and sign-in codes are always sent, because people need them to get in.

A field you empty goes back to the built-in wording. If a template can't be filled in, for example after a typo, the built-in message is sent instead, so you never miss a notification.
:::

## Email

![The mail server settings](/screenshots/email.png)

Panel users can get the same notifications by email. Set up your mail server under **Settings → Email**: host, port, username, password, encryption, from address and from name. **Send test email** checks that it works. The password is stored encrypted and never shown again. **Disable mail** stops all email, also security emails, until you turn it back on.

You can also put the mail server in `.env` instead, see [Configuration](/docs/guide/configuration#email). Settings saved in the panel are used instead of the ones in `.env`. Empty the host in the panel to use `.env` again.

### Email layout

Every email goes between a header and a footer, styled by CSS. Change all three under **Settings → Email**, with a live preview. Use these values in the header and footer:

::: v-pre
| Value | Holds |
| --- | --- |
| `{{ site }}` | The site name |
| `{{ logo }}` | The address of your logo, empty without one |
| `{{ url }}` | The address of the status page |
| `{{ year }}` | The current year |
| `{{ accent }}` | The accent colour of your theme |
| `{{ css }}` | The CSS, put it inside `<style>` in the header |
:::

**Reset layout to default** brings back the default layout. If the header or footer can't be filled in, emails use the default layout, so they always go out.

Each user then picks their notifications on their **Profile**, and only gets the ones their roles let them see: services, incidents or maintenance. Everyone gets their own email, so addresses are never shared. Suspended users get nothing.

## Delivery log

**System → Deliveries** lists every message sent to your channels and by email: when, where it went, and whether it worked, with the error when it didn't.

- **View** shows what was sent: the JSON, or the email as it looked.
- **Retry** sends a failed message again, to the channel as it is set up now.
- Filter by channel, or show only the failed ones.

Messages are kept for 30 days. Security emails, like password reset links and sign-in codes, are never stored. The log needs the **Delivery log** permission and Retry the **Send again** permission. Everyone who could change the notification settings got both.
