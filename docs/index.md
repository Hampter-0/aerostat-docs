---
layout: home
landing: true
title: AeroStatus, The status page you host yourself
titleTemplate: false
description: AeroStatus is an open-source, self-hosted status page built in Rust. It checks your websites, APIs, servers and DNS, shows their uptime and lets you post incidents and maintenance.
head:
  - - link
    - rel: canonical
      href: https://aerostatus.nl/
  - - meta
    - property: og:type
      content: website
  - - meta
    - property: og:url
      content: https://aerostatus.nl/
  - - meta
    - property: og:title
      content: AeroStatus, The status page you host yourself
  - - meta
    - property: og:description
      content: Open-source, self-hosted status page with uptime monitoring, incidents and maintenance.
  - - meta
    - name: twitter:card
      content: summary

hero:
  name: AeroStatus
  text: Simple. Fast. Self‑hosted.
  tagline: An open-source status page built in Rust. It checks your websites, APIs, servers and DNS, shows visitors how they are doing and lets you post incidents and maintenance.
  actions:
    - theme: brand
      text: Get started
      link: /docs/guide/installation
    - theme: alt
      text: Live demo
      link: https://status.hampternom.nl
    - theme: alt
      text: Discord
      link: https://discord.gg/45gRX62b77

features:
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
    title: Monitoring
    details: HTTP(S), TCP, DNS, ping, Docker containers, databases, game servers and mail servers. You get a warning before a certificate runs out and when services answer slower than usual.
    link: /docs/features/monitoring
    linkText: Learn about monitoring
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg>'
    title: Incidents and maintenance
    details: Post incidents with updates and their real start and end time. Plan maintenance ahead, and the status page shows it to your visitors.
    link: /docs/features/incidents
    linkText: Post your first incident
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>'
    title: Notifications
    details: Discord, Slack, Teams, Telegram, Matrix, Signal, ntfy, Gotify, Pushover, webhooks and email when a service goes down or comes back. One message per group if you like, with your own wording.
    link: /docs/features/notifications
    linkText: Set up notifications
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
    title: Security
    details: Passkeys, two-factor sign-in and recovery codes. Roles with fine-grained permissions, and an email when someone signs in from a new place.
    link: /docs/features/sign-in
    linkText: Learn about security
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z"/></svg>'
    title: Themes
    details: Three themes with a light and a dark version, your own colours and logo, and code themes with your own CSS, HTML and JavaScript.
    link: /docs/features/appearance
    linkText: Make it your own
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>'
    title: Easy deployment
    details: One Docker command for amd64 and arm64, with Postgres and Redis included. Daily backups and a backup before every update.
    link: /docs/guide/installation
    linkText: Read the install guide
---

<HomeFaq />
