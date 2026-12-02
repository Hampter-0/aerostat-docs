---
title: AeroStat vs Uptime Kuma
description: How AeroStat and Uptime Kuma compare, two self-hosted status pages, and which one fits you.
---

# AeroStat vs Uptime Kuma

Both are free, open source and run on your own server with Docker. Uptime Kuma started as a monitoring tool and added status pages. AeroStat is built around the status page: incidents with updates, planned maintenance, a team with roles, and your own look.

## Quick summary

<CompareTable table="summary" />

## Key differences

<CompareTable table="features" />

## Which should you choose?

::: info Stay on Uptime Kuma
If you watch your services on your own, you only need alerts for yourself, and a status page is a small extra for you.
:::

::: tip Pick AeroStat
If visitors check your status page, a team keeps it up to date, and you want clear incidents with updates and a history. AeroStat also uses less CPU and memory with many monitors, see the [benchmarks](/docs/about/benchmarks).
:::

The Uptime Kuma column is based on its [README](https://github.com/louislam/uptime-kuma) and [wiki](https://github.com/louislam/uptime-kuma/wiki), checked in December 2026 against version 2.5.13. If something is wrong or out of date, open an issue on [GitHub](https://github.com/Hampter-0/AeroStat/issues) and we'll fix it.
