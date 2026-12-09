#!/usr/bin/env bash
# First deploy of the shop to Cloudflare Workers, run on your own computer.
# It logs in to Cloudflare in your browser, creates the D1 database and R2 buckets
# if they are missing, loads the catalog, builds and deploys, then sets the secrets.
# Payments stay in simulate mode. Safe to run again: existing resources are reused.
#
#   bash scripts/deploy-cloudflare.sh            # on playcityadventures.com (do the steps below first)
#   bash scripts/deploy-cloudflare.sh --preview  # on city-adventures.<your-subdomain>.workers.dev; the info site is not touched
#
# Before a deploy on the domain (not needed for --preview), see DEPLOY.md section 6:
#   1. Pages project "smartformkit" -> Custom domains -> add info.playcityadventures.com, wait for Active.
#   2. Remove playcityadventures.com and www.playcityadventures.com from that Pages project.
#   3. R2 is enabled on the account (Dashboard -> R2 -> Get started).
set -euo pipefail
cd "$(dirname "$0")/.."

DB_NAME="city-adventures"
WRANGLER="npx wrangler"
CONFIG="wrangler.jsonc"
PREVIEW=0
[ "${1:-}" = "--preview" ] && PREVIEW=1 && CONFIG="wrangler.preview.jsonc"

step() { printf '\n\033[1;32m==> %s\033[0m\n' "$1"; }

step "Install packages"
npm ci --no-audit --no-fund

if [ ! -f .env ]; then
  cp .env.example .env
  secret=$(node -e "console.log(require('crypto').randomBytes(24).toString('hex'))")
  sed -i.bak "s/^AUTH_SECRET=.*/AUTH_SECRET=\"$secret\"/; s/^ADMIN_PASSWORD=.*/ADMIN_PASSWORD=\"local-admin-$secret\"/" .env && rm -f .env.bak
fi

step "Seed the local catalog (the source for the online database)"
# Real game packs from R2 for the online database. Run `npm run db:setup`
# afterwards to get the local samples back for development.
SEED_CATALOG_FILES=r2 npm run db:setup

step "Log in to Cloudflare (a browser window opens)"
$WRANGLER whoami >/dev/null 2>&1 || $WRANGLER login

step "D1 database"
db_id=$($WRANGLER d1 list --json | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s).find(x=>x.name==='$DB_NAME');process.stdout.write(r?r.uuid:'')})")
fresh_db=0
if [ -z "$db_id" ]; then
  $WRANGLER d1 create "$DB_NAME"
  db_id=$($WRANGLER d1 list --json | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{process.stdout.write(JSON.parse(s).find(x=>x.name==='$DB_NAME').uuid)})")
  fresh_db=1
fi
echo "database_id: $db_id"
node -e "
const fs=require('fs');for (const f of ['wrangler.jsonc','wrangler.preview.jsonc']) {
fs.writeFileSync(f, fs.readFileSync(f,'utf8').replace(/\"database_id\": \"[^\"]*\"/, '\"database_id\": \"$db_id\"'));}"

step "R2 buckets"
buckets=$($WRANGLER r2 bucket list)
for bucket in city-adventures-files city-adventures-cache; do
  if printf '%s' "$buckets" | grep -q "$bucket"; then
    echo "$bucket already exists"
  else
    $WRANGLER r2 bucket create "$bucket"
  fi
done

if [ "$fresh_db" = 1 ]; then
  step "Create tables and load the catalog"
  mkdir -p prisma/d1
  npx prisma migrate diff --from-empty --to-schema-datamodel prisma/schema.prisma --script --output prisma/d1/schema.sql
  npx tsx scripts/export-d1-seed.ts > prisma/d1/seed.sql
  $WRANGLER d1 execute "$DB_NAME" --remote --file=prisma/d1/schema.sql
  $WRANGLER d1 execute "$DB_NAME" --remote --file=prisma/d1/seed.sql
else
  echo "Database already existed: tables and catalog left as they are."
fi

step "Build and deploy"
if [ "$PREVIEW" = 1 ]; then
  sub=$(curl -s -H "Authorization: Bearer $($WRANGLER auth token 2>/dev/null | tail -1)" \
    "https://api.cloudflare.com/client/v4/accounts/$($WRANGLER whoami 2>/dev/null | grep -oE '[0-9a-f]{32}' | head -1)/workers/subdomain" \
    | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{try{process.stdout.write(JSON.parse(s).result.subdomain)}catch{}})")
  if [ -n "$sub" ]; then export NEXT_PUBLIC_SITE_URL="https://city-adventures.$sub.workers.dev"; fi
fi
npm run cf:build
npx opennextjs-cloudflare deploy -c "$CONFIG"

step "Secrets"
export WRANGLER="$WRANGLER --config $CONFIG"
if ! $WRANGLER secret list 2>/dev/null | grep -q AUTH_SECRET; then
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))" | $WRANGLER secret put AUTH_SECRET
fi
if ! $WRANGLER secret list 2>/dev/null | grep -q ADMIN_PASSWORD; then
  echo "Choose an admin password for /nl/admin (at least 12 characters):"
  $WRANGLER secret put ADMIN_PASSWORD
fi
echo simulate | $WRANGLER secret put PAYMENTS_MODE
echo info@playcityadventures.com | $WRANGLER secret put COMPANY_EMAIL
echo orders@playcityadventures.com | $WRANGLER secret put EMAIL_FROM

step "Done"
if [ "$PREVIEW" = 1 ]; then
  echo "Open ${NEXT_PUBLIC_SITE_URL:-https://city-adventures.<your-subdomain>.workers.dev}/nl"
else
  echo "Open https://playcityadventures.com/nl (the domain can take a few minutes)."
fi
echo "Keep the change to wrangler.jsonc: it holds your database id."
