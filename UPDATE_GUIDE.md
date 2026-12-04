# Update guide

Edit `index.html` directly on GitHub (open the file, click the pencil icon, then commit).

## Add a "Recent" item
Find `<ol class="recent-list">`. Paste a new item at the top and delete the oldest so four remain:

```html
<li><time datetime="2027-01">Jan 2027</time><p>One short sentence about the news.</p></li>
```

## Add a publication
Find the right group under `id="publications"` (Journal articles, Under review, or Working papers) and paste:

```html
<li id="p-shortname">
  <p class="pub-title">Title in sentence case</p>
  <p class="pub-authors"><b>S. Moradi</b>, A. Coauthor, B. Coauthor</p>
  <p class="pub-venue"><i>Journal Name</i>, volume(issue), pages, year</p>
  <p class="pub-links"><a href="https://doi.org/..." target="_blank" rel="noopener">DOI</a></p>
</li>
```

When a paper moves from "Under review" to "Journal articles", cut the whole `<li>` block and paste it into the new group. Keep its `id` so the links in the Research section still work.

To link a paper from a research area, add `<a href="#p-shortname">Short name</a>` to that area's "Related:" line.

## Add a talk
Find the year under `id="talks"` and add a line:

```html
<li>Conference name, City, Province or Country</li>
```

For a new year, copy a whole `<div class="year">…</div>` block. Add `<span class="co" title="Presented by a co-author">*</span>` after talks given by a co-author.

## Update the CV
Upload a new file with exactly the same name, `Shahryar_Moradi_CV.pdf`, to replace the old one.
