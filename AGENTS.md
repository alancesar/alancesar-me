# AGENTS.md

Bilingual Hugo portfolio. `README.md` covers the structure and commands; this file records
what is easy to get wrong.

- Check changes with `hugo --minify --panicOnWarning`, then in a browser at 390, 768 and
  1440 px, in both themes and both languages. There is no test suite.
- Language keys are `pt` and `en`. `data/*.yaml` entries use the same keys, and templates read
  them through `site.Language.Lang`.
- `description` is a reserved key in Hugo's i18n files: mixing it with other keys breaks the
  build. That is why the key is `meta_description`.
- Never write hex colors for the interface: map a role to a Catppuccin color name in
  `hugo.yaml`.
- `text-dim` is `subtext1` in the light theme, not `subtext0` as in the blog, to keep AA
  contrast in small text.
- A failure to read the blog feed must stay a warning, never a build error.
- The footer year is the build year with a floor (`params.copyrightYear`), and
  `static/js/site.js` moves it on in the browser.
- Do not publish a phone number, a personal email address or the CV file. The contact address
  is the one in `hugo.yaml`.
- The custom domain lives in the repository's Pages settings. A `CNAME` file has no effect
  with this workflow.
