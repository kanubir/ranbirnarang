# Security policy

## Reporting a vulnerability

Please report security problems **privately**, through GitHub's private
vulnerability reporting:

**[Report a vulnerability](https://github.com/kanubir/ranbirnarang/security/advisories/new)**

A private report gives time to fix the problem before it's widely known, so
please use it in place of a public issue.

Useful things to include:
- what the problem is, and what someone could do with it;
- steps to reproduce it;
- the page or commit you tested against.

## What's in scope

- The website at https://ranbirnarang.com: its pages, security headers and
  Content Security Policy, and the contact form.
- This repository: its code, its GitHub Actions workflows, and its
  dependencies as they're used here.

Problems in the services the site relies on (Cloudflare, Formspree, GitHub)
belong with those services' own security teams.

## Please don't

- run tests that slow the site down for others (load or denial-of-service testing);
- send automated or bulk messages through the contact form;
- use social engineering.

## What to expect

This site is maintained by one person, so responses are best effort, with no
fixed response time and no bug bounty. Every report is read and taken
seriously, and credited in the fix if you'd like.

Only the current version on the `main` branch is supported.
