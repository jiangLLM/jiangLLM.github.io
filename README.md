# Jiang Wu

Personal research homepage, published with GitHub Pages.

The site is served from the root of the `main` branch using GitHub Pages' native Jekyll build. Edit `index.html` for homepage content and `styles.css` for shared presentation. Publication thumbnails link to the full-size images in `figures/`. Project pages can use the same files.

## Blog

Add an entry to `_data/blog.yml` with a quoted ISO date and a link to the published article. The optional `zh` field links to its Chinese version. The homepage lists the three newest entries, and `/blog/` lists all entries. Both use the same data and keep the original article URLs.

## Publish writing from GitHub

Writing is temporarily hidden: `_config.yml` sets `writing_enabled: false`, and `writing/index.html` sets `published: false`. This removes the navigation and homepage writing sections and excludes `/writing/` from the public build. To restore it, set both values to `true` and publish. The source and draft template are retained.

When enabled, the public writing index is at `/writing/`. Articles are Markdown files; GitHub Pages builds their HTML and the `/feed.xml` Atom feed automatically. No local software is needed to publish.

1. [Create a post from the template](https://github.com/jiangLLM/jiangLLM.github.io/new/main?filename=_posts%2FYYYY-MM-DD-your-title.md&value=---%0Alayout%3A%20post%0Atitle%3A%20%22Your%20post%20title%22%0Adescription%3A%20%22A%20short%20summary.%22%0Alang%3A%20en%0Atags%3A%20%5B%5D%0Apublished%3A%20false%0A---%0A%0AWrite%20your%20post%20here.%0A) in the GitHub editor. Replace `YYYY-MM-DD` with the publication date and `your-title` with a short, unique URL slug. For example, a file named `_posts/2026-11-29-reading-notes.md` has the URL `/writing/reading-notes/`.
2. Replace the title, description, and body. Add a list of tags if useful. For Chinese, use `lang: zh-Hans` or `lang: zh-Hant`; English uses `lang: en`. A post's title appears automatically, so start the body with a paragraph or a `##` section heading.
3. When it is ready, change `published: false` to `published: true` and commit to `main`. The post appears after the **pages build and deployment** workflow succeeds. Future-dated posts are excluded; this site uses `America/Los_Angeles` time. A future date does not schedule a build—publish or trigger a build when that date arrives.
4. To revise a post, open its Markdown file on GitHub, choose **Edit**, and commit the changes. Keep the filename's slug to preserve its URL. Add `last_modified_at: YYYY-MM-DD` if you want an explicit updated date.

The complete [unpublished template](_drafts/welcome.md) also shows headings, quotations, code, and image syntax. Upload images under `assets/writing/` and use a root-relative path, such as `![Description](/assets/writing/figure.png)`.

### Drafts and privacy

Keep unfinished writing in `_drafts/` or set `published: false`. Neither is included in the production writing index or feed. **This is a public repository: draft source files are still visible on GitHub.** Keep private notes outside this repository.

To publish a file from `_drafts/`, move it to `_posts/YYYY-MM-DD-your-title.md`, replace all template text, and remove `published: false` or set it to `true`. The template itself is deliberately unpublished; there are no sample posts presented as real writing.

### Local preview and deployment

Use a current Ruby installation and Bundler:

```sh
bundle install
bundle exec jekyll serve
```

Open `http://127.0.0.1:4000/writing/`. To preview drafts, including the template's explicit unpublished flag, use `bundle exec jekyll serve --drafts --unpublished`. Do not use those flags for production. A production-equivalent local check is `JEKYLL_ENV=production bundle exec jekyll build --safe`.

`Gemfile` pins Jekyll 3.10.0 and `jekyll-feed` 0.17.0 to the [native GitHub Pages versions](https://pages.github.com/versions/). Configure **Settings → Pages → Build and deployment → Deploy from a branch → main → / (root)**. Keep `.nojekyll` absent so Pages processes the layouts and Markdown.

`_config.yml` uses `https://jiangwu.io` for canonical URLs and feed links. The custom domain is registered in the Pages setting and the root `CNAME` file. The writing layouts live in `_layouts/`, metadata and navigation in `_includes/`, and article styles in `writing.css`.

## Click analytics

`analytics.js` labels every page link for the existing Umami tracker. It runs
before the tracker and uses native `data-umami-event` attributes rather than a
second click listener. The allowed production hostnames are
`jiangllm.github.io`, `jiangwu.io`, and `www.jiangwu.io`; local previews are
excluded by the tracker. Writing pages use the same tracker and link labels.

Events include `paper_click`, `project_click`, `figure_click`, `code_click`, `github_click`,
`scholar_click`, `email_click`, `navigation_click`, `outbound_click`, and
`download_click`. Repository and download categories appear once those links
exist and receive clicks. Clicks on figures on the homepage and project
pages are counted separately from paper links.

In Umami, open **Events → Properties** to inspect the paper, placement, section,
or destination. Email events indicate a link click, not a sent message. Only
static page labels and destinations are attached; mail addresses and URL query
parameters are not included in event properties.

When adding a publication, set `data-paper="Short paper name"` on its article.
For a project page or linked resource, set `data-resource="project"`, `"code"`,
`"demo"`, or `"model"` on the link to label it separately from the paper.
New links are classified automatically on page load; an explicit
`data-umami-event` attribute takes precedence for special cases.
