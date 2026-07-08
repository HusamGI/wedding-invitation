#!/bin/bash
set -e

echo "🔨 Building..."
bun run build

echo "🚀 Deploying /out to 'build' branch..."
git add out/ -f
git commit -m "build: $(date '+%Y-%m-%d %H:%M:%S')"
git subtree split --prefix out -b build-temp
git push origin build-temp:build --force
git branch -D build-temp
git reset HEAD~1  # undo the temporary commit on current branch
git checkout -- out/  # restore out/ state

echo "✅ Done! Deployed to 'build' branch."