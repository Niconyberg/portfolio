# Hosting on the Hetzner server

The site is a folder of static files (`out/` after `npm run build`). It runs
on the same Hetzner server as MONS (2.29.18.180), served by that server's
Caddy from `/opt/edge/data/www/niconyberg.com` (a folder Caddy already
shares). The Caddy config is `/opt/edge/Caddyfile`; niconyberg.com was added
there on 2026-12-12. Web traffic reaches the server only through Cloudflare,
so the domain's DNS lives in Cloudflare (proxied), with SSL/TLS set to
"Full (strict)". Caddy gets its certificate automatically, as for MONS.

## One-time setup (already done, kept for reference)

1. **DNS** (at the registrar or DNS provider for niconyberg.com):
   - `A` record for `niconyberg.com` -> the server's IPv4 address
   - `AAAA` record for `niconyberg.com` -> the server's IPv6 address (if it has one)
   - `CNAME` record for `www` -> `niconyberg.com`
   - Remove any old records pointing at Vercel (`76.76.21.21` or `cname.vercel-dns.com`).
2. **Folder on the server**:
   ```bash
   sudo mkdir -p /var/www/niconyberg.com
   sudo chown "$USER" /var/www/niconyberg.com
   ```
3. **Web server**: if the server runs Caddy, add the block from
   [`Caddyfile`](Caddyfile) and reload Caddy. If it runs nginx, use
   [`nginx.conf`](nginx.conf) plus certbot. If the existing app runs in
   Docker behind its own proxy (Traefik, Caddy, nginx-proxy), add the site to
   that proxy instead of installing a second one, since only one program can
   use ports 80 and 443.

## Deploying

From your Mac, in this repo:

```bash
./deploy/deploy.sh
```

It builds the site and copies `out/` to the server with rsync over SSH
(`root@2.29.18.180`). Set `DEPLOY_HOST` or `DEPLOY_PATH` to override.
