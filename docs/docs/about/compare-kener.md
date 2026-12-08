---
title: AeroStat vs Kener
description: How AeroStat and Kener compare, two self-hosted status pages, and which one fits you.
---

# AeroStat vs Kener

Both are free, open source and run on your own server with Docker. Both are built around the status page, with incidents, maintenance, a web panel and users with roles. The differences are in sign-in security, the kinds of checks and how the page looks.

## Quick summary

<CompareTable table="summary" tool="kener" />

## Features

Only what AeroStat has is listed. Where both have it, both get a check mark.

<CompareTable table="features" tool="kener" />

## Resources

With 1000 monitors that check every minute, AeroStat uses 5.5% of one CPU core and 130 MB of memory, with Postgres and Redis counted in. Kener uses about two full cores (207%) and 249 MB, and can't keep up with every check. See the [benchmarks](/docs/about/benchmarks).

## Which should you choose?

::: info Stay on Kener
If you need more than one status page, visitors who subscribe by email, or the page in many languages. Kener has those and AeroStat does not yet.
:::

::: tip Pick AeroStat
If you want passkeys and two-factor sign-in, an activity log, backups in the panel, ready-made themes, link previews with the live status, or checks for mail servers and Redis.
:::

The Kener column is based on its [README](https://github.com/rajnandan1/kener) and [docs](https://kener.ing/docs), checked in December 2026 against version 4.2.2. If something is wrong or out of date, open an issue on [GitHub](https://github.com/Hampter-0/AeroStat/issues) and we’ll fix it.
