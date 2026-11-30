# prachaya-roy-prithul.github.io

Personal research portfolio of Prachaya Roy Prithul, served by GitHub Pages at
https://prachaya-roy-prithul.github.io

Plain HTML and CSS, no build step and no framework.

## Where things are

| To change | Edit |
|---|---|
| Colours (light and dark) | the two `:root` blocks near the top of `assets/style.css` |
| Fonts | the `--serif`, `--sans` and `--mono` lines in `assets/style.css`; font files are in `assets/fonts/` |
| Home page text | `index.html` |
| Research list and the reactor summary | `research/index.html` |
| The two articles | `research/generation-time/index.html`, `research/drum-interaction/index.html` |
| Publications, CV, Contact | `publications/index.html`, `cv/index.html`, `contact/index.html` |
| Figures | `figures/` |

The menu is repeated at the top of every page, so a new menu item has to be added to each page.

## Still to add

- Portrait: save as `assets/portrait.jpg` and follow the comment in `index.html`.
- CV: save as `assets/cv.pdf` and follow the comment in `cv/index.html`.
- Email: follow the comment in `contact/index.html`.

## Publishing

```
git add .
git commit -m "Describe the change"
git push
```

The site updates one or two minutes after the push.
