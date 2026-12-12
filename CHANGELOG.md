# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-12

First public release.

### Added

- Ranked table of 659 MCP servers in 37 categories: 618 from
  best-of-mcp-servers (snapshot of 10 December 2026) and 41 added by hand,
  with estimated scores marked "≈".
- Search, and filters for category, minimum stars, licence type, package
  manager and minimum score. Sorting by any column, with pagination.
- Summit tier for active servers scoring 28 or more.
- Shortlist kept in the browser, with a copy-as-list button.
- Categories tab with server counts, total stars and the leading server.
- Inactive, archived and unverified entries hidden by default.
- 13 interface languages with translated server descriptions, chosen from the
  browser's language. Arabic uses a right-to-left layout.
- Light and dark themes that follow the system setting.
- `scripts/check.mjs` and a CI workflow that check the data and translation
  files are consistent.

[1.0.0]: https://github.com/doanhien1205/mcp-peaks/releases/tag/v1.0.0
