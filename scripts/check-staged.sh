#!/bin/sh
# Checks a copy of what is staged, not the files on disk. Otherwise a commit
# that leaves a file out passes here and breaks for everyone else.
set -e

root=$(git rev-parse --show-toplevel)

if [ ! -d "$root/node_modules" ] || [ ! -d "$root/docs/node_modules" ]; then
  echo "Run 'bun install' and 'bun install --cwd docs' first, so the code can be checked."
  exit 1
fi

copy=$(mktemp -d)
trap 'rm -rf "$copy"' EXIT

cd "$root"
git checkout-index --all --prefix="$copy/"
ln -s "$root/node_modules" "$copy/node_modules"

# Linked one by one so the copy does not share the dev server's cache.
mkdir "$copy/docs/node_modules"
ln -s "$root"/docs/node_modules/* "$root/docs/node_modules/.bin" "$copy/docs/node_modules/"

cd "$copy"
bun run lint
bun run typecheck
