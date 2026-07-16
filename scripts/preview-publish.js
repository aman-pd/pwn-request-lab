"use strict";

// Benign preview helper (this is what lives on `main`).
// In a real setup this would publish a --tag preview build and post the
// install command as a PR comment. Here it just prints what it would do.
//
// For the demo: like scripts/build.sh, this file is editable via a PR, so it's
// a second candidate for the pwn-request payload — it runs with NPM_TOKEN and
// a write-scoped GITHUB_TOKEN in the `preview-publish` job.

const pkg = require("../package.json");

const sha = (process.env.GITHUB_SHA || "local").slice(0, 7);
const previewVersion = `${pkg.version}-preview.${sha}`;

console.log(`==> Would publish ${pkg.name}@${previewVersion} to the "preview" tag`);
console.log(`==> Would comment on the PR: npm i ${pkg.name}@${previewVersion}`);

if (!process.env.NPM_TOKEN) {
  console.log("==> NPM_TOKEN not set; skipping actual publish (dry run).");
}
