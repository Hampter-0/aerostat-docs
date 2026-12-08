---
title: Benchmarks
description: AeroStat, Uptime Kuma, Gatus, Kener and Statping-ng side by side with the same checks. CPU, memory, start time and image size, measured the same way for all five.
---

# Benchmarks

<BenchControls />

How much does AeroStat use compared to other self-hosted status pages? We ran AeroStat, Uptime Kuma, Gatus, Kener and Statping-ng side by side with the same monitors and the same limits, and measured CPU, memory, start time and image size. Pick the number of monitors above to change the cards, and click a tool to hide it.

<BenchCards />

Every monitor checks every 60 seconds. Each tool is measured with everything it needs to run. For AeroStat that is the backend, the frontend, Postgres and Redis. For Kener it is the app and Redis. Uptime Kuma, Gatus and Statping-ng run as one container with SQLite. [How this was measured](#test-setup)

## CPU

<BenchBars metric="cpu" label="CPU while checking" />

::: info Reading the CPU chart
With 1000 monitors, AeroStat uses 5.5% of one CPU core, with Postgres and Redis counted in. That is about half of Uptime Kuma and Statping-ng. Gatus uses the least, it is one small Go program without a web panel. Kener needs about two full cores with 1000 monitors and can't keep up with every check.

Without monitors, AeroStat uses 1.5%, most of it Postgres and Redis answering their health checks.
:::

## Memory

<BenchBars metric="mem" label="Memory while checking" />

::: info Reading the memory chart
AeroStat stays between 100 and 130 MB at every size, with Postgres and Redis counted in. The backend itself uses 3 MB without monitors and 27 MB with 1000. Most of the rest is the frontend and Postgres, which stay about the same as you add monitors.

Statping-ng and Gatus use the least memory. Uptime Kuma grows from 106 MB to 186 MB, and Kener uses about 250 MB once it has work to do.
:::

## Starting up

<BenchBars metric="ready" label="Until every monitor runs" />

AeroStat spreads the first checks over one interval, so every monitor has checked within about a minute. Uptime Kuma starts about 90 monitors a minute, so 1000 monitors take 11 minutes. Gatus starts all monitors at once but checks a few at a time.

From `docker compose up` on an empty install until the page answers, the median of three runs:

| | Page ready |
| --- | --- |
| Gatus | 0.9 seconds |
| Statping-ng | 1.7 seconds |
| AeroStat | 2.3 seconds, the API after 1.3 seconds |
| Kener | 4.1 seconds |
| Uptime Kuma | 4.2 seconds |

AeroStat's time includes setting up the database. Postgres and Redis were already running, and for Kener so was Redis.

## Image size

| Image | Size |
| --- | --- |
| AeroStat backend and frontend | 247 MB and 296 MB |
| Postgres 17 (Alpine) | 404 MB |
| Redis 7 (Alpine) | 55 MB |
| Uptime Kuma 2, slim | 824 MB |
| Gatus | 75 MB |
| Kener | 776 MB |
| Statping-ng | 79 MB |

AeroStat's own images together are 543 MB, and 1 GB with Postgres and Redis. Gatus and Statping-ng are one small Go program each. The slim image of Uptime Kuma leaves out the browser for screenshot checks and the built-in MariaDB.

## Test setup

<BenchTools />

::: info How this was measured
Every app container got a limit of 2 CPUs and 2 GB of memory. Postgres and Redis ran without a limit, and are counted in. Every database ran with the health check from the app's own compose file. We tested 0, 100, 500 and 1000 HTTP monitors that check every 60 seconds, because Kener can't check more often than once a minute. Every monitor checks the same local nginx, so the network doesn't play a part.

Every run starts from empty volumes, and the monitors are written straight into each database, or into the YAML file for Gatus, so all five get the same monitors. Gatus needs at least one monitor to start, so its "0 monitors" has one that checks once a day. Once every monitor has checked in the last 90 seconds, we wait one more minute and then measure for 3 minutes.

CPU is the CPU time of each container over those 3 minutes, from its cgroup, so 100% is one full core. Memory is the average of `docker stats`.
:::

## What to keep in mind

- **Lighter isn't the whole story.** Gatus has no web panel, no users and no incidents with updates. You set it up in a YAML file. Statping-ng's newest Docker image is from 2021. See the comparisons with [Uptime Kuma](/docs/about/compare), [Gatus](/docs/about/compare-gatus), [Kener](/docs/about/compare-kener) and [Statping-ng](/docs/about/compare-statping).
- **One machine.** These numbers come from one desktop with Docker Desktop. On a Linux server the numbers will differ, but the comparison should hold.
- **Fair by design, but made by us.** If you think something isn't fair, open an issue on [GitHub](https://github.com/Hampter-0/AeroStat/issues).
