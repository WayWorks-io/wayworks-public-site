# wayworks-public-site

The WayWorks company page, served by GitHub Pages at <https://wayworks.io/>. Plain HTML, one stylesheet and one small
script, with no build step.

| Path | What it is |
|---|---|
| `index.html` | WayWorks, the company |
| `assets/site.css` | Colours, type and layout, light and dark |
| `assets/theme.js` | The light and dark switch; without it the page follows the system setting |
| `assets/fonts/` | Inter, self-hosted under the SIL Open Font License (`OFL.txt`) |
| `CNAME` | The domain GitHub Pages serves the site at |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

Preview locally: `python3 -m http.server 8000`, then open <http://localhost:8000/>.
