# How to Update the Website

GitHub allows simple browser-based editing. Open the repository, click a file, click the pencil icon, make the change, and press **Commit changes**. The public website normally updates within a few minutes.

## Add a news item

Open `index.html`, search for `news-grid`, and paste this block immediately after the opening `<div class="news-grid">` line:

```html
<article class="news-card">
  <time datetime="2027-03-15">March 15, 2027</time>
  <h3>Title of the announcement</h3>
  <p>One or two sentences describing the publication, talk, award, or research spotlight.</p>
  <a href="PASTE-THE-LINK-HERE" target="_blank" rel="noopener">Read more</a>
</article>
```

Place the newest item first. Replace the date, title, description, and link.

## Add a publication

Open `index.html`, search for `pub-group`, and duplicate an existing `<article class="publication">...</article>` block. Use this pattern:

```html
<article class="publication">
  <div class="year">2027</div>
  <div>
    <h4>Complete paper title</h4>
    <p><strong>S. Moradi</strong>, Coauthor A., and Coauthor B. <em>Journal Name</em>.</p>
    <a href="https://doi.org/..." target="_blank" rel="noopener">DOI</a>
  </div>
</article>
```

Do not add a DOI link until the DOI resolves publicly.

## Add a presentation video

For YouTube, first upload the video as **Public** or **Unlisted**. Open the YouTube video, choose **Share > Embed**, and copy only the video ID from the embed link. In `index.html`, replace the `media-placeholder` block with:

```html
<div class="video-card">
  <div class="video-frame">
    <iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Presentation title" loading="lazy" allowfullscreen></iframe>
  </div>
  <h3>Presentation title</h3>
  <p>Conference or institution, city, month and year.</p>
  <p><a href="assets/SLIDES-FILENAME.pdf" target="_blank">Download slides</a></p>
</div>
```

Then add this CSS to the end of `styles.css`:

```css
.video-frame{position:relative;padding-top:56.25%;overflow:hidden;border-radius:6px;background:#000}
.video-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
```

## Add slides or another PDF

1. In the repository, open the `assets` folder.
2. Click **Add file > Upload files**.
3. Upload a PDF with a simple filename, for example `CORS_2027_Slides.pdf`.
4. Link to it using `assets/CORS_2027_Slides.pdf`.

Avoid spaces and special characters in filenames.

## Replace the photograph

Upload the new image to `assets` using the exact filename `shahryar-moradi.jpg`. GitHub will ask whether to replace the old file. A vertical image works best, ideally at least 800 pixels wide.

## Replace the CV

Upload the updated public CV to `assets` using the exact filename `Shahryar_Moradi_CV.pdf`. Keeping the filename unchanged means no website links need editing.

## Change text

Most visible content is in `index.html`. Use the browser's Find command to locate a sentence, edit only that sentence, preview the change, and commit it.

## Roll back a mistake

Open the repository's **Commits** history, open the last working commit, or use GitHub's file history to restore the earlier version. Commit small, clearly named changes, such as `Add CORS invited talk` or `Update CV December 2027`.
