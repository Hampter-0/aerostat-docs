---
title: AeroStat vs Uptime Kuma
description: How AeroStat and Uptime Kuma compare, two self-hosted status pages, and which one fits you.
---

# AeroStat vs Uptime Kuma

Both are free, open source and run on your own server with Docker. Uptime Kuma started as a monitoring tool and added status pages. AeroStat is built around the status page: incidents with updates, planned maintenance, a team with roles, and your own look.

## Quick summary

<CompareTable table="summary" tool="kuma" />

## Features

Only what AeroStat has is listed. Where both have it, both get a check mark.

<CompareTable table="features" tool="kuma" />

## Resources

With 1000 monitors that check every minute, AeroStat uses 5.5% of one CPU core and 130 MB of memory, with Postgres and Redis counted in. Uptime Kuma uses 11.7% and 186 MB. AeroStat also has every monitor running within a minute, where Uptime Kuma takes 11 minutes for 1000. See the [benchmarks](/docs/about/benchmarks).

## Which should you choose?

::: info Stay on Uptime Kuma
If you watch your services on your own, you only need alerts for yourself, and a status page is a small extra for you. Uptime Kuma also has more kinds of checks, more than one status page and many more notification services.
:::

::: tip Pick AeroStat
If visitors check your status page, a team keeps it up to date, and you want clear incidents with updates and a history.
:::

The Uptime Kuma column is based on its [README](https://github.com/louislam/uptime-kuma) and source code, checked in December 2026 against version 2.5.13. If something is wrong or out of date, open an issue on [GitHub](https://github.com/Hampter-0/AeroStat/issues) and we’ll fix it.
