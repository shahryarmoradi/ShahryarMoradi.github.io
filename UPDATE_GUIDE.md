# Maintenance Guide

All website files are stored at the repository root.

- Photo: `shahryar-moradi.jpg`
- CV: `Shahryar_Moradi_CV.pdf`
- Main content: `index.html`
- Design: `styles.css`
- Mobile menu: `script.js`

## Add news
Search `index.html` for `<div class="news-list">` and paste a new article immediately below it:

```html
<article>
  <time>Month 2027</time><span>Publication</span>
  <h3>Title of the announcement</h3>
  <p>One concise sentence with the important context.</p>
</article>
```

## Add presentation media
Search for `<div class="media-card">`. Replace that block with an embedded YouTube video or links to a PDF slide deck. Upload slide PDFs to the repository root and link to the exact filename.
