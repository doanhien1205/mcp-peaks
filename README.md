<div align="center">

<img src="docs/media/icon.png" width="112" alt="MCP Peaks icon" />

# MCP Peaks

**The strongest MCP servers on one page. 659 servers, ranked by quality score — search, filter, sort, shortlist, and copy the list, in 13 languages.**

[![Live site](https://img.shields.io/badge/▶_Live_site-mcp.dat.edu.vn-ffc93c?style=for-the-badge&labelColor=1b1a3a)](https://mcp.dat.edu.vn)
[![Release](https://img.shields.io/github/v/release/doanhien1205/mcp-peaks?style=for-the-badge&color=ffc93c&labelColor=1b1a3a)](https://github.com/doanhien1205/mcp-peaks/releases)
[![License](https://img.shields.io/github/license/doanhien1205/mcp-peaks?style=for-the-badge&color=ffc93c&labelColor=1b1a3a)](LICENSE)
[![CI](https://img.shields.io/github/actions/workflow/status/doanhien1205/mcp-peaks/ci.yml?branch=main&style=for-the-badge&label=checks&labelColor=1b1a3a)](https://github.com/doanhien1205/mcp-peaks/actions/workflows/ci.yml)

[![Stars](https://img.shields.io/github/stars/doanhien1205/mcp-peaks?style=for-the-badge&logo=github&color=ffc93c&labelColor=1b1a3a)](https://github.com/doanhien1205/mcp-peaks/stargazers)
[![Forks](https://img.shields.io/github/forks/doanhien1205/mcp-peaks?style=for-the-badge&logo=github&color=ffc93c&labelColor=1b1a3a)](https://github.com/doanhien1205/mcp-peaks/network/members)
[![Last commit](https://img.shields.io/github/last-commit/doanhien1205/mcp-peaks?style=for-the-badge&color=ffc93c&labelColor=1b1a3a)](https://github.com/doanhien1205/mcp-peaks/commits/main)
[![Issues](https://img.shields.io/github/issues/doanhien1205/mcp-peaks?style=for-the-badge&color=ffc93c&labelColor=1b1a3a)](https://github.com/doanhien1205/mcp-peaks/issues)

![HTML](https://img.shields.io/badge/HTML-eef1ff?style=flat-square&logo=html5&logoColor=2f3bd6)
![CSS](https://img.shields.io/badge/CSS-eef1ff?style=flat-square&logo=css&logoColor=2f3bd6)
![JavaScript](https://img.shields.io/badge/JavaScript-eef1ff?style=flat-square&logo=javascript&logoColor=2f3bd6)
![No build step](https://img.shields.io/badge/No_build_step-eef1ff?style=flat-square&logoColor=2f3bd6)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-eef1ff?style=flat-square&logo=cloudflarepages&logoColor=2f3bd6)
![Model Context Protocol](https://img.shields.io/badge/Model_Context_Protocol-eef1ff?style=flat-square&logo=modelcontextprotocol&logoColor=2f3bd6)

[**Open the site**](https://mcp.dat.edu.vn) · [Demo](#-demo) · [Features](#-features) · [Quick start](#-quick-start) · [Data](#-the-data) · [How it works](#-how-it-works) · [Tiếng Việt](README.vi.md)

<br />

<img src="docs/media/demo.gif" width="860" alt="Searching for browser servers, adding two to the shortlist, filtering by category, sorting by stars, opening the categories and shortlist tabs, then switching the page to Japanese, Spanish and Arabic" />

<sub>Search, shortlist, filter, sort, then switch languages. Recorded in the browser.</sub>

</div>

---

## ✨ What is this?

There are thousands of [Model Context Protocol](https://modelcontextprotocol.io) servers and no quick way to tell which ones are worth installing. MCP Peaks puts 659 of them in one sortable table with the numbers that matter side by side: quality score, GitHub stars, monthly downloads, forks, licence, and when the project last moved.

Find what you need, press **+** on the ones you like, and copy your shortlist with links. Nothing to install and no account: it is a single static page, and your shortlist stays in your own browser.

## 🎬 Demo

<table>
  <tr>
    <td width="50%"><img src="docs/media/table.jpg" alt="The server table with filters above it" /><p align="center"><b>Rank</b> · 659 servers, sortable by any column</p></td>
    <td width="50%"><img src="docs/media/categories.jpg" alt="The categories tab listing 37 categories" /><p align="center"><b>Browse</b> · 37 categories with their leading server</p></td>
  </tr>
  <tr>
    <td><img src="docs/media/shortlist.jpg" alt="Three shortlisted servers with a copy button" /><p align="center"><b>Shortlist</b> · pick servers and copy the list with links</p></td>
    <td><img src="docs/media/dark.jpg" alt="The same table in dark mode" /><p align="center"><b>Dark mode</b> · follows your system setting</p></td>
  </tr>
  <tr>
    <td><img src="docs/media/rtl.jpg" alt="The page in Arabic, laid out right to left" /><p align="center"><b>Arabic</b> · the whole layout flips right to left</p></td>
    <td><img src="docs/media/ja.jpg" alt="The page in Japanese, in dark mode" /><p align="center"><b>Japanese</b> · interface and descriptions translated</p></td>
  </tr>
</table>

<div align="center">
<img src="docs/media/phone.jpg" width="860" alt="Four phone screens: English, Japanese in dark mode, Arabic, and the categories tab" />
<br /><sub>On a phone: English, Japanese in dark mode, Arabic, and the categories tab.</sub>
</div>

## 🏔 Features

- **One ranked table** — score, stars, downloads per month, forks, category, licence and last update for every server. Click a column header to sort; click again to reverse.
- **Filters that stack** — search by name or description, then narrow by category, minimum stars, licence type, npm or PyPI, and minimum score.
- **Summit tier** — the 47 active servers scoring 28 or more make up the summit tier, so the top of the field is visible at a glance.
- **Shortlist** — press **+** on any row, review your picks in their own tab, and copy them as a list with links. Saved in `localStorage`, never sent anywhere.
- **Honest about weak signals** — abandoned and archived projects are hidden by default, estimated scores are marked with **≈**, and numbers that could not be verified are hidden until you ask for them.
- **13 languages** — English, 简体中文, Español, Português, 日本語, 한국어, Deutsch, Français, Русский, हिन्दी, Bahasa Indonesia, العربية and Tiếng Việt. The page picks your browser's language; server descriptions are translated too.
- **Right-to-left Arabic** — the header, filters, table columns and pagination all mirror.
- **Light and dark** — follows the system setting.
- **No build, no dependencies** — plain HTML, CSS and JavaScript in 15 files. It runs from any static host.

## 🚀 Quick start

**Just want to use it?** Open **[mcp.dat.edu.vn](https://mcp.dat.edu.vn)**. Nothing to install.

To run it yourself:

```bash
git clone https://github.com/doanhien1205/mcp-peaks.git
cd mcp-peaks
python3 -m http.server 8000     # http://localhost:8000
```

Any static file server works. Opening `index.html` straight from disk does not: the page loads its data with `fetch`, which browsers block on `file://`.

To check that the data files still agree with each other after an edit:

```bash
node scripts/check.mjs
```

### Deploying

Upload the repository as it is to any static host. There is no build command and the output directory is the repository root. The live site runs on Cloudflare Pages.

## 📊 The data

| | |
| :-- | :-- |
| **618 servers** | From [tolkonepiu/best-of-mcp-servers](https://github.com/tolkonepiu/best-of-mcp-servers), snapshot of 10 December 2026. The score is that list's own project-quality score. |
| **41 servers** | Added by hand because the list did not include them — Chrome DevTools MCP, Supabase, Notion, Sentry, MongoDB, Stripe and others. Stars, forks, licence and downloads were read on 11 December 2026. |
| **Estimated scores** | The 41 added servers were not scored by the source. Their score is estimated from stars, downloads and contributors of the servers that were, and is accurate to about ±2. They are marked **≈** and tagged "Added". |
| **Translations** | Interface text and server descriptions outside English are machine translations that had one machine review pass. They can contain mistakes. |

Three things to keep in mind when reading the table:

- **It is a snapshot.** The numbers do not update on their own.
- **Stars can belong to a bigger project.** For Storybook, Netdata, PostHog and similar, the star count is for the whole repository, not only its MCP part.
- **One entry is hidden by default.** The source lists a server with 490K stars, which could not be verified. Untick "Hide unverified numbers" to see it.

## 🧠 How it works

```mermaid
flowchart LR
  src[(best-of-mcp-servers<br/>618 servers)] --> data[data.json<br/>659 servers]
  add[(41 added servers<br/>GitHub · npm · PyPI)] --> data
  data --> page[index.html<br/>filter · sort · paginate]
  i18n[i18n.js<br/>13 languages] --> page
  desc[desc-&lt;lang&gt;.json<br/>translated descriptions] -. loaded on demand .-> page
  page --> table([Server table])
  page --> cats([Categories])
  page --> pick([Shortlist<br/>localStorage])
```

- **Everything happens in the browser.** The page fetches `data.json` once and filters, sorts and paginates in memory. There is no server and no tracking.
- **Translations load only when needed.** Interface strings for all languages ship in `i18n.js`; the 659 translated descriptions for a language are fetched when that language is chosen, and the page falls back to English if they fail to load.
- **Right-to-left comes from logical CSS.** Spacing and alignment use `inline-start` and `inline-end`, so setting `dir="rtl"` mirrors the layout without a second stylesheet.

| | |
| :-- | :-- |
| [`index.html`](index.html) | Layout, styles and all page logic |
| [`i18n.js`](i18n.js) | Interface strings and category names for each language |
| [`data.json`](data.json) | The server list: score, stars, downloads, forks, licence, activity |
| `desc-<lang>.json` | Server descriptions for one language, in the same order as `data.json` |
| [`scripts/check.mjs`](scripts/check.mjs) | Checks that the data and translation files are consistent |

## 🗺 Roadmap

- [ ] Refresh the data on a schedule instead of by hand
- [ ] Have native speakers review the translations
- [ ] Add official local app names for Hindi
- [ ] A detail view per server with install commands
- [ ] Share a shortlist as a link

## ⭐ Star history

If MCP Peaks saved you a search, a star helps other people find it.

<div align="center">

[![Star history](https://api.star-history.com/svg?repos=doanhien1205/mcp-peaks&type=Date)](https://star-history.com/#doanhien1205/mcp-peaks&Date)

</div>

## 🙏 Credits

- Server list and quality scores: [tolkonepiu/best-of-mcp-servers](https://github.com/tolkonepiu/best-of-mcp-servers) (CC BY-SA 4.0), built with [best-of-generator](https://github.com/best-of-lists/best-of-generator).
- Numbers for the added servers: [Shields.io](https://shields.io), the [npm](https://www.npmjs.com) downloads API and [PyPI Stats](https://pypistats.org).
- Server descriptions are each project's own words.
- Font: Be Vietnam Pro (OFL).

## 📄 License

[MIT](LICENSE) for the code. The server data in `data.json` and the `desc-*.json` files is derived from best-of-mcp-servers and is shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes are tracked in the [changelog](CHANGELOG.md).

MCP Peaks is an independent project and is not affiliated with Anthropic or with any server it lists. A high score is not a security review: read a server's code and permissions before you connect it to your data.
