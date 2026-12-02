---
layout: home
title: Docs

hero:
  name: AeroStat docs
  text: The status page you host yourself
  tagline: Install it with Docker, check your services, post incidents and maintenance.
  image:
    src: /logo.svg
    alt: AeroStat
  actions:
    - theme: brand
      text: Install
      link: /docs/guide/installation
    - theme: alt
      text: What is AeroStat?
      link: /docs/guide/introduction
    - theme: alt
      text: GitHub
      link: https://github.com/Hampter-0/AeroStat

features:
  - title: Monitoring
    details: HTTP(S) checks with status codes and keywords, TCP ports and DNS records, with a warning before a certificate runs out.
    link: /docs/features/monitoring
  - title: Incidents and maintenance
    details: Post incidents with their real start and end time, and plan maintenance ahead.
    link: /docs/features/incidents
  - title: Notifications
    details: Discord, Slack, your own webhook and email when a service goes down or comes back, one message per group if you like.
    link: /docs/features/notifications
  - title: Users and roles
    details: Admins with full access, roles with fine-grained permissions, and suspended accounts.
    link: /docs/features/users
  - title: Sign-in security
    details: Passkeys, two-factor sign-in, recovery codes and security emails.
    link: /docs/features/sign-in
  - title: Backups
    details: Daily backups, a backup before every update, and restore from the panel or the command line.
    link: /docs/features/backups
---
