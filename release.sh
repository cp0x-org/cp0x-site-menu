#!/bin/sh
# Publishes the version written in package.json.
#
# The package is installed straight from this repository by tag:
#   "@cp0x/site-menu": "github:cp0x-org/cp0x-site-menu#v0.1.0"
# so the tag has to hold the built package, not the sources. This script checks and builds the
# package, makes a commit whose files are exactly the package (dist, package.json, licences) on top
# of the current commit, and tags that commit v<version>. The branch itself does not move.
set -e

version=$(npm pkg get version | tr -d '"')
tag="v$version"

[ -z "$(git status --porcelain)" ] || { echo "Commit your changes first." >&2; exit 1; }
if git rev-parse -q --verify "refs/tags/$tag" >/dev/null; then
  echo "$tag exists already: set a new version in package.json." >&2
  exit 1
fi

npm pack # prepack: types, tests, build

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
tar -xzf "cp0x-site-menu-$version.tgz" -C "$work"
rm "cp0x-site-menu-$version.tgz"

# An installed package needs neither the build scripts nor the tools they use.
(cd "$work/package" && npm pkg delete scripts devDependencies)

export GIT_INDEX_FILE="$work/index"
git --work-tree="$work/package" add -A
commit=$(git commit-tree "$(git write-tree)" -p HEAD -m "Release $tag")
unset GIT_INDEX_FILE

git tag "$tag" "$commit"
echo "Tagged $tag at $commit. Publish it with: git push origin $tag"
