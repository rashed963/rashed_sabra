#!/usr/bin/env bash
set -euo pipefail

cd /var/www/personal-blog
branch=${1:-master}
git check-ref-format --branch "$branch" >/dev/null
exec 9>"$(git rev-parse --git-path personal-blog-deploy.lock)"
flock -n 9 || { echo "Another deployment is running." >&2; exit 1; }
[[ -z $(git status --porcelain) ]] || { echo "The server checkout has local changes." >&2; exit 1; }
command -v rsync >/dev/null
test -s dist/index.html
git fetch origin
git switch "$branch"
git merge --ff-only "origin/$branch"
test "$(git rev-parse HEAD)" = "$(git rev-parse "origin/$branch")"
npm audit --audit-level=low
npm ci
npm run lint
npm test

release=$(mktemp -d)
trap 'rm -rf -- "$release"' EXIT
npm run build -- --outDir "$release/site"
test -s "$release/site/index.html"
backup=$(mktemp -d "${TMPDIR:-/tmp}/personal-blog-previous.XXXXXXXX")
cp -a dist/. "$backup/"
echo "Previous public files saved in $backup"

restore() {
  trap - ERR HUP INT TERM
  echo "Restoring the previous public files from $backup" >&2
  rsync -a --delete "$backup/" dist/
  exit 1
}
trap restore ERR HUP INT TERM
# Preserve the directory inode for web servers that bind-mount dist.
rsync -a --delay-updates --delete-delay "$release/site/" dist/
base=https://rashedsabra.tech
fetch() {
  curl --proto '=https' --proto-redir '=https' --fail --silent --show-error \
    --location --max-redirs 3 --max-time 25 "$base$1" --output "$2"
}
for route in / /blog /blog/ /cv /cv/ /en/cv /en/blog /blog/ai-autonomy-accountability /en/blog/ai-autonomy-accountability; do
  fetch "$route" "$release/response"
  cmp "$release/site/index.html" "$release/response"
done
for asset in "$release"/site/assets/*; do
  fetch "/assets/${asset##*/}" "$release/response"
  cmp "$asset" "$release/response"
done
trap - ERR HUP INT TERM
echo "Verified $(git rev-parse --short HEAD) on $base"
