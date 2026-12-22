// Label links before the deferred Umami tracker loads. Umami owns click handling,
// so normal navigation is preserved and each click is recorded only once.
document.querySelectorAll('a[href]').forEach((link) => {
  if (link.hasAttribute('data-umami-event')) return;

  const href = link.getAttribute('href');
  if (!href || /^(javascript|data):/i.test(href)) return;

  const url = new URL(href, window.location.href);
  const paper = link.closest('[data-paper]')?.dataset.paper;
  const resource = link.dataset.resource;
  const section = link.closest('section');
  const properties = {
    section: section?.id || section?.getAttribute('aria-labelledby') || 'page',
    placement: resource ? resource + '-link'
      : link.classList.contains('paper-figure') ? 'figure'
      : link.closest('h3') ? 'title'
      : link.classList.contains('paper-link') ? 'paper-link'
      : link.closest('.profile-links') ? 'profile'
      : link.closest('.bio') ? 'bio'
      : 'text',
  };
  let event;

  if (paper) properties.paper = paper;

  if (url.protocol === 'mailto:') {
    event = 'email_click';
  } else if (href.startsWith('#')) {
    event = 'navigation_click';
    properties.target = href.slice(1);
  } else if (link.classList.contains('paper-figure')) {
    event = 'figure_click';
  } else if (resource) {
    event = resource + '_click';
    properties.destination = url.hostname + url.pathname;
  } else if (url.hostname === 'scholar.google.com') {
    event = 'scholar_click';
  } else if (['github.com', 'gitlab.com', 'bitbucket.org'].includes(url.hostname)) {
    const parts = url.pathname.split('/').filter(Boolean);
    event = parts.length >= 2 ? 'code_click' : 'github_click';
    properties.destination = url.hostname + url.pathname;
  } else if (link.hasAttribute('download') || /\.pdf$/i.test(url.pathname)) {
    event = paper ? 'paper_click' : 'download_click';
    properties.format = 'pdf_or_download';
  } else if (paper && (link.closest('article.paper') || url.hostname === 'arxiv.org')) {
    event = 'paper_click';
  } else {
    event = url.origin === window.location.origin ? 'navigation_click' : 'outbound_click';
    properties.link = (link.getAttribute('aria-label') || link.textContent).trim().slice(0,120);
    properties.destination = url.hostname + url.pathname;
  }

  link.setAttribute('data-umami-event', event);
  Object.entries(properties).forEach(([key, value]) => {
    link.setAttribute(`data-umami-event-${key}`, value);
  });
});
