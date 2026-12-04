# Maintenance Guide

Edit `index.html` on GitHub (open the file > pencil icon > commit).

## Add news
Search for `<div class="news-list">` and paste a new article right below it (remove the oldest so four remain):

```html
<article class="reveal"><div class="news-meta"><time>Month 2027</time><span>Publication</span></div><h3>Title of the announcement</h3><p>One concise sentence with the important context.</p></article>
```

## Add a publication
Search for `<div class="publication-list">` and paste a new article. Set `data-type` to `journal`, `review`, or `working` so the filter buttons work, and update the counts on the filter buttons.

```html
<article data-type="journal">
  <div class="pub-meta"><span>Journal article</span><time>2027</time></div>
  <div>
    <h3>Paper Title</h3>
    <p><strong>S. Moradi</strong>, A. Coauthor, and B. Coauthor · <i>Journal Name</i>, vol(issue), pages.</p>
    <a class="pub-link" href="https://doi.org/..." target="_blank" rel="noopener">DOI ↗</a>
  </div>
</article>
```

## Add a talk
Search for `<div class="timeline">`. Add a `<h3>Conference</h3><p>City, Country</p>` pair inside the right year, or copy a whole `<article class="reveal"><time>2027</time>...</article>` block for a new year. Add `<span class="star">*</span>` for talks presented by a co-author.

## Update the headline numbers
Search for `<ul class="stats"` and edit the numbers.

## Update the CV
Upload a new PDF with exactly the same name: `Shahryar_Moradi_CV.pdf`.
