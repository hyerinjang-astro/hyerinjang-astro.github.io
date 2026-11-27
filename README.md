# Astronomy postdoc homepage — editable-data version

This version preserves the original homepage design but separates the editable content from the layout.

## Start in 3 steps

1. Unzip the download and open the `astro-academic-site` folder in Visual Studio Code.
2. Open **`site-data.js`**. Edit only the text between quotation marks, then save (`Ctrl+S` or `Cmd+S`).
3. Double-click **`index.html`** to open it in your browser, or refresh it after saving. You do **not** need a web server for local preview.

`site-data.js` is a JavaScript data file (not `.json`): it works when opened from your computer and when hosted on GitHub Pages, without a fetch request or a build step.

## What to edit

| Content | Key in `site-data.js` |
|---|---|
| Name | `name` |
| Role, institution, location | `role`, `institution`, `location` |
| Homepage text | `homepageTitle`, `shortBio` |
| About paragraphs | `about` list |
| Research cards | `research` list |
| Publications | `publications` list |
| Talks | `talks` list |
| Contact email | `email` |
| CV, ADS, ORCID | `links` |

To add a publication, copy an entire `{ ... }` item in `publications`, paste it before the closing `]`, and adjust the fields. Make sure the items are separated by commas. The same applies to research and talks. If you accidentally break the punctuation, VS Code usually underlines the problem.

**Sample publication and talk entries are fictional.** Replace them before making the site public. After replacing all sample entries, change `showSampleWarnings: true` to `false`.

## Add a real image

Copy an image, for example `galaxy.jpg`, into `assets/`. In the relevant research item, set:

```js
image: "assets/galaxy.jpg"
```

Leave `image: ""` to keep the original decorative illustration. Only use figures you have the rights to publish; add a credit in the text where appropriate.

## Add your CV

Put a PDF named `cv.pdf` in `assets/` and change:

```js
cv: "assets/cv.pdf"
```

## Link publications

Use complete paper URLs such as `https://ui.adsabs.harvard.edu/abs/...` or `https://arxiv.org/abs/...`. Do not leave generic landing-page links in a public version.

## Files

- `index.html`: page structure (normally no edits needed)
- `styles.css`: layout and colors (normally no edits needed)
- **`site-data.js`: all user-editable information**
- `script.js`: reads the data and displays it (normally no edits needed)
- `assets/`: figures and CV

## Publish on GitHub Pages

1. Create a GitHub repository called `YOUR-USERNAME.github.io`.
2. Upload the **contents** of `astro-academic-site` to the repository root (do not upload the containing folder itself).
3. In your repository, go to Settings → Pages → Deploy from a branch, choose `main` and `/(root)`.
4. Open `https://YOUR-USERNAME.github.io/` once deployment completes.

No Python installation or web framework is needed. External Google fonts require an internet connection; the site falls back to system fonts offline.
