# Reverse proxy and HTTPS

Put AeroStatus behind a reverse proxy for HTTPS. Set `AEROSTATUS_BIND=127.0.0.1` in `.env` so port 3000 is only reachable through the proxy. Only the frontend is published. The backend stays on the internal Docker network.

The proxy has to pass the original host, protocol and client IP. The sign-in cookie is marked `Secure` when `X-Forwarded-Proto` is `https`, and the client IP is used to block repeated failed sign-ins.

## Caddy from the compose file

The easiest way. The compose file comes with Caddy, which gets a free certificate and renews it. Point the DNS of your domain to the server, open ports 80 and 443, and set this in `.env`:

```ini
AEROSTATUS_DOMAIN=status.example.com
AEROSTATUS_BIND=127.0.0.1
COMPOSE_PROFILES=postgres,caddy
```

Then run `docker compose up -d`. Set the status page address to `https://status.example.com` under **Settings → General** if you didn't do it in the setup.

## Cloudflare Tunnel

No open ports at all: AeroStatus connects out to Cloudflare. In the Cloudflare dashboard go to **Zero Trust → Networks → Tunnels**, create a tunnel, add a public hostname with the service `http://frontend:3000` and copy the token. Then set this in `.env` and run `docker compose up -d`:

```ini
CLOUDFLARE_TUNNEL_TOKEN=your-token
AEROSTATUS_BIND=127.0.0.1
COMPOSE_PROFILES=postgres,tunnel
```

The tunnel passes the visitor's IP, so there is nothing else to set.

## Your own Caddy

Caddy does all of this by default, HTTPS certificate included:

```
status.example.com {
    reverse_proxy 127.0.0.1:3000
}
```

## nginx

```nginx
server {
    listen 443 ssl;
    server_name status.example.com;
    # ssl_certificate ... / ssl_certificate_key ...

    client_max_body_size 2g;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $remote_addr;
    }
}
```

`client_max_body_size` allows uploads of logos, avatars and backups. nginx stops anything over 1 MB by default. Use `$remote_addr` as shown, so the proxy replaces any `X-Forwarded-For` a visitor sends and AeroStatus sees the real IP.

The status page and the panel update live over a request that stays open (`/api/live` and `/manage/live`). AeroStatus tells nginx not to buffer it and sends a small keep-alive every 15 seconds, so the config above needs nothing extra. Caddy and Cloudflare Tunnel pass it on as it is too.

For a free certificate from Let's Encrypt, run `certbot --nginx -d status.example.com`.

## More than one domain

An [extra status page](/docs/features/status-pages) can have a domain of its own. Send it to AeroStatus the same way as the main domain:

- **Caddy from the compose file:** put the domains in `AEROSTATUS_DOMAIN` with a comma, like `AEROSTATUS_DOMAIN=status.example.com, status.shop.com`. An older `docker-compose.yml` needs a fresh download first.
- **Cloudflare Tunnel:** add a second public hostname to the tunnel with the same service, `http://frontend:3000`.
- **Your own Caddy:** put the domains on one line, like `status.example.com, status.shop.com {`.
- **nginx:** add the domain to `server_name` and to the certificate.

## Why the client IP matters

AeroStatus only trusts `X-Forwarded-For` when the connection comes from a private address, like a proxy on the same server or Docker network. A visitor who connects straight to port 3000 from the internet is seen by their real address, whatever header they send. A visitor on your own local network could still send a made-up header, so for anything beyond a home lab run AeroStatus behind a proxy and set `AEROSTATUS_BIND=127.0.0.1`.

## Cloudflare in front of your proxy

Behind Cloudflare, your proxy sees Cloudflare's address instead of the visitor's, so every visitor would share a few IPs. Let the proxy take the visitor's IP from Cloudflare, and only from Cloudflare's own addresses, so nobody can fake it by going around Cloudflare.

**nginx**: add this to the `http` block, for example in `/etc/nginx/conf.d/cloudflare.conf`, and keep `X-Forwarded-For $remote_addr` in the AeroStatus site. Take the current ranges from [cloudflare.com/ips](https://www.cloudflare.com/ips/):

```nginx
real_ip_header CF-Connecting-IP;
set_real_ip_from 173.245.48.0/20;
set_real_ip_from 103.21.244.0/22;
set_real_ip_from 103.22.200.0/22;
set_real_ip_from 103.31.4.0/22;
set_real_ip_from 141.101.64.0/18;
set_real_ip_from 108.162.192.0/18;
set_real_ip_from 190.93.240.0/20;
set_real_ip_from 188.114.96.0/20;
set_real_ip_from 197.234.240.0/22;
set_real_ip_from 198.41.128.0/17;
set_real_ip_from 162.158.0.0/15;
set_real_ip_from 104.16.0.0/13;
set_real_ip_from 104.24.0.0/14;
set_real_ip_from 172.64.0.0/13;
set_real_ip_from 131.0.72.0/22;
set_real_ip_from 2400:cb00::/32;
set_real_ip_from 2606:4700::/32;
set_real_ip_from 2803:f800::/32;
set_real_ip_from 2405:b500::/32;
set_real_ip_from 2405:8100::/32;
set_real_ip_from 2a06:98c0::/29;
set_real_ip_from 2c0f:f248::/32;
```

**Caddy**: tell it to trust Cloudflare and read its header, in the global options at the top of the Caddyfile:

```
{
    servers {
        trusted_proxies static 173.245.48.0/20 103.21.244.0/22 103.22.200.0/22 103.31.4.0/22 141.101.64.0/18 108.162.192.0/18 190.93.240.0/20 188.114.96.0/20 197.234.240.0/22 198.41.128.0/17 162.158.0.0/15 104.16.0.0/13 104.24.0.0/14 172.64.0.0/13 131.0.72.0/22 2400:cb00::/32 2606:4700::/32 2803:f800::/32 2405:b500::/32 2405:8100::/32 2a06:98c0::/29 2c0f:f248::/32
        client_ip_headers CF-Connecting-IP
    }
}

status.example.com {
    reverse_proxy 127.0.0.1:3000 {
        header_up X-Forwarded-For {client_ip}
    }
}
```

Check it under **Profile → Sessions**: your own IP should show there, not a Cloudflare address like `172.68.x.x` or `162.158.x.x`.

## Trusted proxies

Instead of changing your proxy, you can tell AeroStatus which proxies to believe under **Settings → General → Reverse proxy**. Add their IP addresses or ranges, one per line, or click **Add Cloudflare ranges**. AeroStatus then takes the visitor's IP from `X-Forwarded-For`, skipping the proxies on the list from the right. The same card shows **Your IP as AeroStatus sees it**, so you can check the result right away.

When the list is empty, AeroStatus trusts a proxy on a private address, like before. Only an admin can change the list.

::: warning Upload limit
Cloudflare's free plan accepts uploads up to 100 MB. Upload bigger backups straight to the server instead.
:::

## TRUSTED_PROXY_HOPS

AeroStatus reads the client IP from the last `X-Forwarded-For` entry. With the setups above that is the only entry, so leave `TRUSTED_PROXY_HOPS` at 1. Only when a proxy adds to the header instead of replacing it (nginx with `$proxy_add_x_forwarded_for`) behind another proxy that does the same, set it to the number of proxies in that chain. Prefer the setups above: with an adding chain, someone who reaches your server around the first proxy can still fake an IP.
