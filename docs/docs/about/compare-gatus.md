---
title: AeroStat vs Gatus
description: How AeroStat and Gatus compare, two self-hosted status pages, and which one fits you.
---

# AeroStat vs Gatus

Both are free, open source and run on your own server with Docker. Gatus is a monitoring dashboard for developers: you describe every check in a YAML file and the page shows the results. AeroStat is built around the status page, with a web panel where a team posts incidents and maintenance.

## Quick summary

<CompareTable table="summary" tool="gatus" />

## Features

Only what AeroStat has is listed. Where both have it, both get a check mark.

<CompareTable table="features" tool="gatus" />

## Resources

Gatus is lighter. With 1000 monitors that check every minute, it uses 3.3% of one CPU core and 86 MB of memory. AeroStat uses 5.5% and 130 MB, with Postgres, Redis and the web panel counted in. See the [benchmarks](/docs/about/benchmarks).

## Which should you choose?

::: info Stay on Gatus
If you want your checks in a YAML file in Git, you are the only one who changes them, and you like one small binary that can even run without a database. Gatus also has more kinds of checks, like gRPC, SSH and WebSocket, and many more alert services.
:::

::: tip Pick AeroStat
If you want to change things in a web panel instead of a file, a team posts incidents and maintenance with updates, and visitors see uptime per day.
:::

The Gatus column is based on its [README](https://github.com/TwiN/gatus), checked in December 2026 against version 5.38.0. If something is wrong or out of date, open an issue on [GitHub](https://github.com/Hampter-0/AeroStat/issues) and we’ll fix it.
