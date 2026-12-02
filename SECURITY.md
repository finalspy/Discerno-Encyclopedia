# Security policy

## Scope

This repository holds the encyclopedia entries, their schema, the validator, the static site builder and the GitHub Actions workflows that build and publish the site. A security issue here is, for example:

- a flaw in the site builder or its scripts that lets an entry inject script or markup into a generated page;
- a flaw in a workflow (secret exposure, unsafe use of untrusted input, excessive permissions);
- a vulnerable dependency that affects the build or the published site;
- an outbound link that bypasses the allowed hosts of `scripts/link-hosts.ts`.

Errors of content (a wrong fact, a missing source, a biased wording) are not security issues: open an issue with the entry's `slug`, as described in [CONTRIBUTING.md](CONTRIBUTING.md).

## Supported versions

Only the latest release and the current `main` branch receive fixes.

## Reporting a vulnerability

Do not open a public issue.

1. Preferred: use the private report form of this repository (Security tab, "Report a vulnerability").
2. Otherwise, write to antimanip.com@gmail.com with a description of the issue, the files or workflow involved and the steps to reproduce it.

You will get an acknowledgement within 7 days. We will keep you informed of the progress, fix the issue, and credit you in the release notes if you wish. Please allow a reasonable time for a fix before any public disclosure.
