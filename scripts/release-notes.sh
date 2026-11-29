#!/bin/sh
# scripts/release-notes.sh — Markdown release notes of the commits since the last release tag. POSIX sh.
# Usage: scripts/release-notes.sh <new tag>     (prints to stdout)
set -eu

NEW_TAG="${1:?Usage: $0 <new tag>}"

# Pre-release tags (x.y.z-...) are targets, not releases: the notes start at the last real release.
PREVIOUS_TAG=$(git describe --tags --abbrev=0 --exclude '*-*' 2>/dev/null || echo "")
if [ -z "$PREVIOUS_TAG" ]; then RANGE="HEAD"; else RANGE="${PREVIOUS_TAG}..HEAD"; fi

subjects() { git log "$RANGE" --no-merges --pretty=format:'- %s' | grep -E "$1" || true; }

section() {
  [ -n "$2" ] || return 0
  printf '## %s\n%s\n\n' "$1" "$2"
}

printf '# Release %s\n\n' "$NEW_TAG"
[ -n "$PREVIOUS_TAG" ] && printf 'Changes since %s.\n\n' "$PREVIOUS_TAG"
section "Breaking Changes" "$(subjects '^- [a-z]+(\([^)]*\))?!:')"
section "Features" "$(subjects '^- feat')"
section "Bug Fixes" "$(subjects '^- (fix|hotfix)')"
section "Other Changes" "$(subjects '^- (build|chore|ci|docs|perf|refactor|style|test)')"
