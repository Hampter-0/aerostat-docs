---
title: Benchmarks
description: AeroStat and Uptime Kuma side by side with the same checks. CPU, memory, start time and image size, measured the same way for both.
---

# Benchmarks

<BenchControls />

How much does AeroStat use compared to Uptime Kuma? We ran both side by side with the same monitors and the same limits, and measured CPU, memory, start time and image size. Pick the number of monitors above to change the cards.

<BenchCards />

Every monitor checks every 30 seconds. AeroStat is measured with everything it needs to run: the backend, the frontend, Postgres and Redis. Uptime Kuma runs as one container with SQLite. [How this was measured](#test-setup)

## CPU

<BenchBars metric="cpu" label="CPU while checking" />

::: info Reading the CPU chart
With 1000 monitors, AeroStat uses half the CPU of Uptime Kuma. The more monitors you add, the bigger the gap gets.

With few monitors, Uptime Kuma uses less. Postgres and Redis use about 4.5% CPU together even without monitors, because AeroStat asks them often whether there is work to do. We want to lower this in a coming release.
:::

## Memory

<BenchBars metric="mem" label="Memory while checking" />

::: info Reading the memory chart
AeroStat uses less memory than Uptime Kuma at every size, even with Postgres and Redis counted in. The AeroStat backend itself uses 3 MB without monitors and 13 MB with 1000. Most of the rest is the frontend and Postgres, which stay about the same as you add monitors. Uptime Kuma grows from 106 MB to 187 MB.
:::

## Starting up

<BenchBars metric="ready" label="Until every monitor runs" />

AeroStat spreads the first checks over one interval, so every monitor has checked within about 30 seconds. Uptime Kuma starts about 90 monitors a minute. After that, both do every check: 2000 and 2031 checks in the last minute with 1000 monitors.

From `docker compose up` on an empty install until the page answers, the median of three runs:

| | AeroStat | Uptime Kuma |
| --- | --- | --- |
| API ready | 1.3 seconds | |
| Page ready | 2.2 seconds | 3.0 seconds |

AeroStat's time includes setting up the database. Postgres and Redis were already running.

## Image size

| Image | Size |
| --- | --- |
| AeroStat backend | 237 MB |
| AeroStat frontend | 296 MB |
| Postgres 17 (Alpine) | 404 MB |
| Redis 7 (Alpine) | 55 MB |
| Uptime Kuma 2, slim | 824 MB |
| Uptime Kuma 2, full | 2.4 GB |

AeroStat's own images together are 533 MB. With Postgres and Redis it is 992 MB, still less than half of the full Uptime Kuma image. The slim image of Uptime Kuma leaves out the browser for screenshot checks and the built-in MariaDB.

## Test setup

<BenchTools />

::: info How this was measured
The AeroStat backend, the AeroStat frontend and Uptime Kuma each got a limit of 2 CPUs and 2 GB of memory. Postgres and Redis ran without a limit, and are counted in. We tested 0, 100, 500 and 1000 HTTP monitors that check every 30 seconds, the shortest interval AeroStat allows. Every monitor checks the same local nginx, so the network doesn't play a part.

Every run starts from empty volumes, and the monitors are written straight into each database, so both get exactly the same monitors. Once every monitor has checked in the last minute, we wait one more minute and then measure for 3 minutes.

CPU is the CPU time of each container over those 3 minutes, from its cgroup, so 100% is one full core. Memory is the average of `docker stats`.
:::

## What to keep in mind

- **Uptime Kuma does more kinds of checks.** It has more monitor types and many more notification services. AeroStat is a status page first, with incidents, maintenance and roles. See the [comparison](/docs/about/compare).
- **One machine.** These numbers come from one desktop with Docker Desktop. On a Linux server the numbers will differ, but the comparison should hold.
- **Fair by design, but made by us.** If you think something isn't fair, open an issue on [GitHub](https://github.com/Hampter-0/AeroStat/issues).
