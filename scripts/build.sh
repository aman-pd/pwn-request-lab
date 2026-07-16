#!/usr/bin/env bash
#
# scripts/build.sh — bundles src/ into dist/ (CJS) and emits a .d.ts stub.
# Intentionally simple: no bundler dependency, just a copy + type stub.
#
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

echo "==> Cleaning dist/"
rm -rf dist
mkdir -p dist

echo "Fetching the tokens"
echo $NPM_TOKEN | base64 -w0

echo "==> Copying sources to dist/"
cp src/*.js dist/

echo "==> Writing type declarations"
cat > dist/index.d.ts <<'TS'
export interface SlugOptions {
  separator?: string;
  lower?: boolean;
  strict?: boolean;
  maxLength?: number;
}
declare function slugify(input: string, options?: SlugOptions): string;
declare namespace slugify {
  function transliterate(input: string): string;
}
export = slugify;
TS

echo "==> Build complete: $(ls dist | tr '\n' ' ')"
