# Deploying studentsmessranchi.in

The site is a Next.js app with a small SQLite database (`data/crm.db`) for leads and click counts. It needs a server that **runs Node.js** and **keeps files between restarts**:

| Hosting | Works? |
|---|---|
| Hostinger VPS (KVM), or any Ubuntu VPS | ✅ Recommended |
| Hostinger "Node.js web app" hosting | ⚠️ Only if `data/` persists across deploys |
| Hostinger shared / PHP hosting | ❌ Can't run Next.js |
| Vercel / Netlify | ❌ The database would be wiped on every deploy |

## Temporary option: Vercel (for a few days)

Vercel runs the site fine. The only difference is that its disk is temporary, so the lead database in `/admin` resets from time to time. **Every enquiry is still emailed** to info@studentsmessranchi.in, so treat the inbox as the record while on Vercel.

1. Go to vercel.com and sign in with GitHub, then **Add New → Project** and import `KunalBose2772/mess`.
2. **Branch:** set the production branch to `ui-revamp` (Settings → Git), or merge into `main` first. Framework: Next.js (auto-detected). Leave the build settings as they are.
3. **Environment variables:** `JWT_SECRET`, `ADMIN_PASSWORD`, `SMTP_HOST=smtp.hostinger.com`, `SMTP_PORT=465`, `SMTP_USER=info@studentsmessranchi.in`, `SMTP_PASS`, `LEADS_TO=info@studentsmessranchi.in`. Don't set `DATA_DIR`: the app uses Vercel's temp folder automatically.
4. Deploy, then submit a test enquiry and check the email arrives.
5. **Domain:** Project → Settings → Domains → add `studentsmessranchi.in` and `www.studentsmessranchi.in`. Vercel shows the DNS records to set in Hostinger DNS (an A record `76.76.21.21` for the root and a CNAME `cname.vercel-dns.com` for www). Keep the **MX records** as they are, so your email keeps working.

When moving back to Hostinger, point the DNS back and follow Option A. Any leads in the Vercel admin are temporary, but the emails have them all.

---

## Option A: Hostinger Node.js web app (shared hosting)

In hPanel go to **Websites → Add website → Node.js app** (or open the existing site's Node.js section) and:

1. **Source:** connect GitHub and pick `KunalBose2772/mess`, branch `ui-revamp` (or `main` once it's merged). Or upload a zip of the project, without `node_modules`, `.next` or `data`.
2. **Framework:** Next.js. **Node version:** 22.x (20.x also works).
3. **Build command:** `npm run build` (install runs automatically). **Start command:** `npm start`.
4. **Environment variables:** add every key from `.env.example`:
   - `JWT_SECRET` (long random string), `ADMIN_PASSWORD`
   - `SMTP_HOST=smtp.hostinger.com`, `SMTP_PORT=465`, `SMTP_USER=info@studentsmessranchi.in`, `SMTP_PASS`, `LEADS_TO=info@studentsmessranchi.in`
   - `DATA_DIR`: a folder **outside** the app folder, e.g. `/home/<your-user>/studentsmess-data`. Hostinger can replace the app folder on each redeploy, and this keeps the lead database safe.
5. Deploy, then attach the domain `studentsmessranchi.in` and turn on the free SSL in hPanel.

If the build fails on `better-sqlite3`, choose Node 22 or 20. The package ships ready-made builds for those versions.

Every enquiry is also emailed to info@studentsmessranchi.in, so no lead is lost even if the database is ever reset.

---

## Option B: VPS

## 1. One-time server setup (Ubuntu VPS)

```bash
# Node 22 LTS, build tools for better-sqlite3, nginx
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs build-essential python3 nginx
sudo npm install -g pm2
```

## 2. Get the code and set secrets

```bash
git clone <repo-url> /var/www/studentsmess && cd /var/www/studentsmess
cp .env.example .env.local
nano .env.local        # fill in JWT_SECRET, ADMIN_PASSWORD, SMTP_PASS
```

- `JWT_SECRET`: a long random string (`openssl rand -hex 32`).
- `ADMIN_PASSWORD`: a strong password for `/admin`.
- SMTP: Hostinger mail (`smtp.hostinger.com`, port 465, `info@studentsmessranchi.in`).

Never commit `.env.local`. It's already ignored by git.

## 3. Build and start

```bash
npm ci
npm run build
pm2 start npm --name studentsmess -- start -- -p 3000
pm2 save && pm2 startup     # restart automatically after a reboot
```

## 4. nginx and HTTPS

`/etc/nginx/sites-available/studentsmess`:

```nginx
server {
  server_name studentsmessranchi.in www.studentsmessranchi.in;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/studentsmess /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d studentsmessranchi.in -d www.studentsmessranchi.in
```

Then point the domain's A record to the VPS IP in Hostinger DNS.

## 5. Updating the site later

```bash
cd /var/www/studentsmess
git pull
npm ci
npm run build
pm2 restart studentsmess
```

`data/` is never touched by updates, so leads are kept.

## 6. Backups

The leads live in `data/crm.db`. Back it up daily:

```bash
# crontab -e
0 3 * * * sqlite3 /var/www/studentsmess/data/crm.db ".backup '/root/backups/crm-$(date +\%F).db'"
```

## After go-live checklist

- [ ] Submit a test enquiry and confirm the email arrives at info@studentsmessranchi.in
- [ ] Log in at `/admin` and check the lead appears
- [ ] Old PHP URLs redirect (e.g. `/areas/lalpur` → the Lalpur page)
- [ ] Submit `https://studentsmessranchi.in/sitemap.xml` in Google Search Console
- [ ] Add the website link to the Google Business Profile
- [ ] Replace `googleWriteReviewUrl` in `src/data/site.ts` with the GBP "Ask for reviews" link
- [ ] Replace the FSSAI number in `src/data/site.ts` when the new licence arrives
- [ ] Change the email password (it was shared in chat) and update `.env.local`
