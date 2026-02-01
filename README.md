# PowerBI Embed Demo (static)

Simple static site that shows a left-hand menu (4 items, each with 2 submenus) and an iframe area where Power BI reports are embedded.

Files:
- [index.html](index.html) - main page
- [styles.css](styles.css) - layout and styling
- [app.js](app.js) - menu handling and embed loader
- [embeds.json](embeds.json) - map of keys to Power BI embed URLs (replace placeholders)

How to use

1. Replace the placeholder URLs in `embeds.json` with actual Power BI "Publish to web" URLs, e.g. `https://app.powerbi.com/view?r=eyJrIjoi...`.
   - If you want secured embed (not publish-to-web), you'll need a server and the Power BI JavaScript SDK plus authentication — that is outside this static demo.

2. Serve the folder locally (recommended) and open the site in a browser.

Example (Python 3):
```bash
cd project
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Notes
- This project uses only open-source technologies (HTML/CSS/JS). Embedding via "Publish to web" uses Power BI public share URLs — ensure this meets your governance and data privacy needs.
