# dungphan294.github.io

My portfolio. A static site with no build step: open `index.html` and it runs.

## Structure

```
index.html                              hero, selected work, repos, contact
experience.html                         experience, skills, awards (timeline rail)
hobbies.html                            hobbies, currently music
hobbies/music-publishing-pipeline.html  case study (English only)
assets/css/style.css                    design system, dark default + light
assets/js/theme.js                      theme, set before first paint
assets/js/i18n.js                       EN / NL / VI copy
assets/js/script.js                     nav, scroll spy, repo filter
assets/js/projects.js                   repository list from the GitHub API
assets/js/email.js                      contact form via EmailJS
downloads/                              CV
```

## Running it locally

```bash
python3 -m http.server 4173
```

Then open <http://localhost:4173>. A plain file open works too, except that the
GitHub API call needs an http origin.

## Editing

- **Copy on the main page** lives in `assets/js/i18n.js`, not in the HTML. The
  HTML holds the English text as a fallback; the English entry in `i18n.js` is
  what actually renders. Change both, or the edit will not show.
- **Adding a language** means adding one block to `translations` and one button
  to the `.lang-switch` group.
- **Nav** is Work, Experience, Hobbies, Contact, repeated in four files
  (`index.html`, `experience.html`, `hobbies.html` and the case study). Change
  one, change all four.
- **The timeline rail** on `experience.html` is `.timeline-rail`; it highlights
  itself through `trackSections('.rail-link', …)` in `script.js`, the same
  helper the header nav uses. Rail links must be same-page `#` anchors.
- **Selected work** entries are written by hand in `index.html`, and personal
  projects live on `hobbies.html`. The "Everything else" list comes from the
  GitHub API; repositories listed in `FEATURED` in
  `projects.js` are left out of it, as are repositories with no description and
  no detected language.
- **The design system** is the custom properties at the top of `style.css`.
  Colours are defined once for light and overridden once for dark.

## Notes

- No framework, no build, no bundler. Inter Tight and Gloock, loaded without
  blocking the first paint, and EmailJS for the contact form.
- Dark is the default; the toggle switches to light and the choice is stored.
- Do not put `overflow-x` on `html`: it makes it a scroll container and breaks
  every `position: sticky` on the page, header and rail included.
- The case study is deliberately English only; the language switcher is not
  shown on it.
