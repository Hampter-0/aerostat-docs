---
title: AeroStat vs Statping-ng
description: How AeroStat and Statping-ng compare, two self-hosted status pages, and which one fits you.
---

# AeroStat vs Statping-ng

Both are free, open source and run on your own server with Docker. Statping-ng is the community fork of Statping, a status page and monitor in one. Its last release was in June 2025 and its Docker image is from 2021. AeroStat is built around the status page and gets regular releases.

## Quick summary

<CompareTable table="summary" tool="statping" />

## Features

Only what AeroStat has is listed. Where both have it, both get a check mark.

<CompareTable table="features" tool="statping" />

## Resources

With 1000 monitors that check every minute, AeroStat uses 5.5% of one CPU core and Statping-ng 11.3%. Statping-ng uses less memory, 27 MB against 130 MB for AeroStat with Postgres and Redis counted in. See the [benchmarks](/docs/about/benchmarks).

## Which should you choose?

::: info Stay on Statping-ng
If it already runs well for you and you don’t need anything new. Statping-ng also has UDP and gRPC checks and a mobile app made by others.
:::

::: tip Pick AeroStat
If you want a project that is still updated, incidents with a history page, planned maintenance, more kinds of checks, two-factor sign-in and roles with permissions.
:::

The Statping-ng column is based on its [README](https://github.com/statping-ng/statping-ng), wiki and source code, checked in December 2026 against version 0.93.0. If something is wrong or out of date, open an issue on [GitHub](https://github.com/Hampter-0/AeroStat/issues) and we’ll fix it.
