---
title: More status pages
description: Run several status pages from one AeroStatus, each with its own services, domain, look, password and subscribers.
---

# More status pages

One AeroStatus can run several status pages, like one per product or customer. Each extra page shows only the services you pick, with its own name, look and address. Everything else stays in one place: the checks, the incidents, the team and the notifications.

The page you already have is the **main status page**. It keeps its settings under **Settings** and works as before.

## Add a page

Go to **Status pages** in the panel and click **Add status page**.

- **Name:** shown in the header, the browser tab and emails to its subscribers.
- **Path:** the page opens at `https://status.example.com/s/your-path`. Leave it empty to make it from the name.
- **Domain:** optional, see [A domain of its own](#a-domain-of-its-own).
- **Services:** what is on the page.
- **Look:** a theme and accent colour, or the same as the main page. After saving you can also upload a logo and favicon.
- **Notices:** which cards may show at the top.
- **Visitors:** updates by email and a password.

You can also pick the pages on a service: open its **Settings** tab and the **Status page** part. A service can be on several pages, and also on an extra page while it is hidden from the main one.

## What visitors see

A page shows the services you picked, in the same groups and order as in the panel. Incidents and maintenance show on every page that has one of the affected services, and only name the services on that page. The status API, badges, share images and live updates follow the same rule. Asking for a service, incident or maintenance that is not on the page gives a 404.

::: warning Titles and texts are shared
An incident has one title and one set of updates, the same on every page it shows on. Don't name another customer in an incident that affects services on more than one page.
:::

## A domain of its own

1. Point the DNS of the domain to your server, like you did for the main domain.
2. Let your [reverse proxy](/docs/guide/reverse-proxy#more-than-one-domain) send the domain to AeroStatus, with a certificate.
3. Fill in the domain on the page and save.

AeroStatus picks the page from the domain the visitor opened, so the proxy has to pass the original host. A domain that no page uses shows the main status page.

The panel only works on the main address. On the domain of an extra page `/manage` gives a 404, and AeroStatus refuses the domain of the main page for an extra page.

## A password

Tick **Ask visitors for a password** to make a page private. Every page has its own password, and the password of one page never opens another. The main page can be private while an extra page is public, or the other way around. People who are signed in to the panel get in without the password on the main address. It works the same as the [private main page](/docs/features/sign-in#private-status-page).

## Subscribers

Tick **Updates by email** to let visitors of the page subscribe. They only get emails about services on that page, with the name, logo and links of the page. Someone can subscribe to several pages with the same address. The [Subscribers](/docs/features/subscribers) list says which page each person signed up on, and which kinds of email they get is the same for every page.

## API and badges

Every address of a page has its own [status API and badges](/docs/features/api):

```
https://status.example.com/s/shop/api/status
https://status.shop.com/api/status
https://status.shop.com/api/badge
```

## What is shared

Company name, time zone, visitor statistics, code themes, notification channels, API keys and the Powered by line are the same for every page.

## Delete a page

Open the page and click **Delete status page**. Its address stops working and its subscribers are removed. The services, incidents and maintenance stay.
