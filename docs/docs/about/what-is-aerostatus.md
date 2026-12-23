---
title: What is AeroStatus?
description: AeroStatus is an open-source, self-hosted status page. It checks your services, shows visitors how they are doing and lets you post incidents and maintenance.
---

<AboutHero />

# What is AeroStatus?

AeroStatus is a status page you host yourself. It checks your websites, APIs, servers and other services every minute, and shows your visitors how they are doing. When something breaks, you post an incident with updates. When you plan work, you schedule maintenance. Visitors and your team hear about it on the status page, by email or in the chat app they use.

![The AeroStatus status page](/screenshots/status-page-operational.png)

## Who it is for

AeroStatus is made for teams and companies that run services for other people, like a hosting company, a SaaS product, a game server network or an internal IT team. Your users get one place to check when something seems off, and you get fewer "is it down?" questions.

It works for one person too. If you only want alerts for yourself, a status page is a nice extra on top.

## What it does

- **Checks your services**: websites, APIs, TCP ports, DNS records, ping, Docker containers, databases, mail servers and game servers. See [Monitoring](/docs/features/monitoring).
- **Shows a status page**: live status, 60 days of uptime bars, response times and the history of incidents and maintenance.
- **Incidents and maintenance**: post updates as you work on a problem, plan maintenance ahead, also on a schedule that repeats. See [Incidents and maintenance](/docs/features/incidents).
- **Tells people**: alerts for your team on Discord, Slack, Teams, Telegram and more, and emails for visitors who subscribe. See [Notifications](/docs/features/notifications) and [Subscribers](/docs/features/subscribers).
- **Looks like yours**: themes, your logo and colours, your own header, and your own CSS, HTML and JavaScript. See [Appearance](/docs/features/appearance).
- **A team panel**: users, invites, roles with fine-grained permissions, passkeys and two-factor sign-in. See [Users, roles and admins](/docs/features/users).

## How it works

AeroStatus runs on your own server with Docker. It has a backend in Rust that runs the checks and sends the notifications, a website in Next.js for the status page and the panel, Postgres for the data and Redis for speed. One `docker compose up -d` starts all of it. See [System requirements](/docs/guide/installation#system-requirements).

Your data stays on your server. There is no account to make, no tracking and no limit on services or users. AeroStatus is open source under the MIT license.

## Frequently asked questions

<HomeFaq :heading="false" />

## Next steps

- [Install AeroStatus](/docs/guide/installation)
- [See how it compares](/docs/about/compare)
- [Look at a live status page](https://status.hampternom.nl)
