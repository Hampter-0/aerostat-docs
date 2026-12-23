# Prometheus and Grafana

AeroStatus shows the state of every service at `/metrics`, in the text format Prometheus reads. Prometheus collects it every so often and keeps the history, and Grafana draws graphs and sends alerts from it. You don't need this to use AeroStatus. It is for people who already run Prometheus or Grafana.

## API keys

`/metrics` needs an API key, so nobody else can read the names and addresses of your services. Make one under **System → API keys**:

1. Give it a name, like `Prometheus`.
2. Pick when it expires: after 30 days, 90 days, a year or never.
3. Under **Can read**, tick **Metrics**. **Status API** is for reading the [status API](/docs/features/api) while the status page is private. A key can have both.
4. Click **Create key** and copy the key. It is shown only once. AeroStatus only keeps a fingerprint of it.

The list shows what each key can read, when it was last used and when it expires. Keys made before 0.42.0 can read Metrics. **Revoke** stops a key right away. An expired key gets an **Expired** label and no longer works. Making and revoking keys needs the **API keys** permission and shows up in **Activity**.

Send the key as a bearer token:

```sh
curl -H "Authorization: Bearer aerostatus_..." https://status.example.com/metrics
```

Without a valid key you get `401`.

## Prometheus

After you create a key, AeroStatus shows a block for `prometheus.yml` with your address and key filled in. It looks like this:

```yaml
scrape_configs:
  - job_name: aerostatus
    scheme: https
    metrics_path: /metrics
    authorization:
      credentials: aerostatus_...
    static_configs:
      - targets: ['status.example.com']
```

A scrape interval of 30 to 60 seconds is plenty, since services are checked every few minutes by default.

## What is in it

Every service metric has the labels `service` (the ID), `name`, `group` and `type` (the check type).

| Metric | Holds |
| --- | --- |
| `aerostatus_service_up` | 1 when the last check passed, 0 when it failed |
| `aerostatus_service_paused` | 1 while the service is paused |
| `aerostatus_service_slow` | 1 while checks take longer than the slow limit |
| `aerostatus_service_response_time_milliseconds` | How long the last check took |
| `aerostatus_service_last_check_timestamp_seconds` | When the last check ran, as a Unix time |
| `aerostatus_service_uptime_ratio_1d` | Share of passed checks over the last day, from 0 to 1 |
| `aerostatus_service_uptime_ratio_7d` | The same over the last 7 days |
| `aerostatus_service_certificate_expiry_timestamp_seconds` | When the HTTPS certificate runs out, only for services that check it |
| `aerostatus_incidents_open` | Incidents that are not resolved |
| `aerostatus_maintenance_in_progress` | Maintenance going on now |
| `aerostatus_info` | The AeroStatus version, in the `version` label |

Before 0.48.0 the names started with `aerostat_`. Those are still there too, so older dashboards and alerts keep working.

## Grafana

In Grafana, add Prometheus as a data source under **Connections → Data sources**, then make a dashboard. Some queries to start with:

| Panel | Query |
| --- | --- |
| Services that are down | `count(aerostatus_service_up == 0)` |
| Response time per service | `aerostatus_service_response_time_milliseconds` |
| Uptime over 7 days, in percent | `aerostatus_service_uptime_ratio_7d * 100` |
| Days until a certificate runs out | `(aerostatus_service_certificate_expiry_timestamp_seconds - time()) / 86400` |
| Services not checked for 15 minutes | `time() - aerostatus_service_last_check_timestamp_seconds > 900` |

::: v-pre
Use `{{name}}` as the legend to show the service name. Paused services keep their last value, so filter them out with `and on(service) aerostatus_service_paused == 0` when that gets in the way.
:::
