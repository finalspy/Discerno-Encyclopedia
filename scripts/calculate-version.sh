#!/bin/sh
# scripts/calculate-version.sh — next semantic version from the Conventional Commits since the last tag.
# POSIX sh.
#
# Usage: scripts/calculate-version.sh [--strict]
#   --strict  fail when a commit (merges excluded) of the range does not follow Conventional Commits
# Output: NEW_TAG=x.y.z, or NEW_TAG= when nothing is releasable
#
# Bump: "type!:" or "BREAKING CHANGE" -> major; feat -> minor; any other type -> patch.
# A pre-release tag (e.g. 1.0.0-next.0) is a declared target: it is graduated as is (1.0.0).
# Needs the full history and the tags (GIT_DEPTH: 0, git fetch --tags).
set -eu

STRICT=false
for arg in "$@"; do
  case "$arg" in
    --strict) STRICT=true ;;
    *) echo "Usage: $0 [--strict]" >&2; exit 2 ;;
  esac
done

CONVENTIONAL='^(build|chore|ci|docs|feat|fix|hotfix|perf|refactor|style|test)(\([a-zA-Z0-9._-]+\))?!?: .+'

PREVIOUS_TAG=$(git describe --tags --abbrev=0 2>/dev/null || echo "")
if [ -z "$PREVIOUS_TAG" ]; then
  RANGE="HEAD"
  PREVIOUS_TAG="0.0.0"
else
  RANGE="${PREVIOUS_TAG}..HEAD"
fi

if [ "$STRICT" = true ]; then
  INVALID=$(git log "$RANGE" --no-merges --pretty=format:%s | grep -vE "$CONVENTIONAL" || true)
  if [ -n "$INVALID" ]; then
    echo "Commit messages not following Conventional Commits:" >&2
    printf '%s\n' "$INVALID" >&2
    exit 1
  fi
fi

case "$PREVIOUS_TAG" in
  *-*)
    echo "NEW_TAG=${PREVIOUS_TAG%%-*}"
    exit 0
    ;;
esac

MAJOR=$(echo "$PREVIOUS_TAG" | cut -d. -f1)
MINOR=$(echo "$PREVIOUS_TAG" | cut -d. -f2)
PATCH=$(echo "$PREVIOUS_TAG" | cut -d. -f3)

SUBJECTS=$(git log "$RANGE" --no-merges --pretty=format:'%s%n%b')
if printf '%s\n' "$SUBJECTS" | grep -qE '^[a-z]+(\([^)]*\))?!:|BREAKING CHANGE'; then
  NEW_TAG="$((MAJOR + 1)).0.0"
elif printf '%s\n' "$SUBJECTS" | grep -qE '^feat(\([^)]*\))?:'; then
  NEW_TAG="${MAJOR}.$((MINOR + 1)).0"
elif printf '%s\n' "$SUBJECTS" | grep -qE "$CONVENTIONAL"; then
  NEW_TAG="${MAJOR}.${MINOR}.$((PATCH + 1))"
else
  NEW_TAG=""
fi

echo "NEW_TAG=${NEW_TAG}"
