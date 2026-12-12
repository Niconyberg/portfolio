# Hosting on the Hetzner server

The site is a folder of static files (`out/` after `npm run build`). The
server's web server serves that folder at https://niconyberg.com.

## One-time setup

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
DEPLOY_HOST=you@your-server ./deploy/deploy.sh
```

It builds the site and copies `out/` to `/var/www/niconyberg.com` with rsync
over SSH. Set `DEPLOY_PATH` to use another folder.
