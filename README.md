# Jiang Wu

Personal research homepage, published with GitHub Pages.

The site is served from the root of the `main` branch. Edit `index.html` for content and `styles.css` for presentation. Original publication figures are stored in `figures/` and linked to their papers on the homepage.

## Click analytics

`analytics.js` labels every page link for the existing Umami tracker. It runs
before the tracker and uses native `data-umami-event` attributes rather than a
second click listener. Tracking runs only on `jiangllm.github.io`, not local
previews.

Events include `paper_click`, `figure_click`, `code_click`, `github_click`,
`scholar_click`, `email_click`, `navigation_click`, `outbound_click`, and
`download_click`. Repository and download categories appear once those links
exist and receive clicks. Existing publication images open the full image and
are counted separately from paper links.

In Umami, open **Events → Properties** to inspect the paper, placement, section,
or destination. Email events indicate a link click, not a sent message. Only
static page labels and destinations are attached; mail addresses and URL query
parameters are not included in event properties.

When adding a publication, set `data-paper="Short paper name"` on its article.
New links are classified automatically on page load; an explicit
`data-umami-event` attribute takes precedence for special cases.
