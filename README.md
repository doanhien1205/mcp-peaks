# MCP Peaks

A ranked, filterable dashboard of 659 Model Context Protocol (MCP) servers in 37 categories, in 13 languages (including right-to-left Arabic).

Live: https://mcp.dat.edu.vn

## Files

- `index.html` — the page (layout, styles, logic)
- `i18n.js` — interface strings and category names for each language
- `data.json` — the server list (score, stars, downloads, licence, activity)
- `desc-<lang>.json` — server descriptions translated per language

It is a plain static site with no build step. Serve the folder with any static host, or locally:

```bash
python3 -m http.server 8000
```

## Data

- 618 servers come from [tolkonepiu/best-of-mcp-servers](https://github.com/tolkonepiu/best-of-mcp-servers) (snapshot of 10 Dec 2026).
- 41 servers were added by hand; their stars, forks and downloads were read on 11 Dec 2026 and their score is an estimate, marked with "≈".
- Descriptions outside English are machine translations and may contain mistakes.

The data is a static snapshot and does not update itself.
