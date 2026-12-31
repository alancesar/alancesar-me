# alancesar.me

Personal portfolio of Alan Cesar, in Portuguese (`/`) and English (`/en/`). Built with
[Hugo](https://gohugo.io), without a third-party theme or npm dependencies, and hosted on
GitHub Pages. Colors come from the [Catppuccin](https://catppuccin.com) palette.

## Running it

You need [Hugo extended](https://gohugo.io/installation/) 0.169.0 or later.

```sh
hugo server     # http://localhost:1313, with live reload
hugo --minify   # production build in ./public
```

## Where things are

| To change | Edit |
|---|---|
| Projects | `data/projects.yaml` |
| Work history | `data/experience.yaml` |
| About section | `content/_index.pt.md` and `content/_index.en.md` |
| Interface text and introduction | `i18n/pt.yaml` and `i18n/en.yaml` |
| Social links, theme colors | `hugo.yaml` |
| Styles | `assets/css/main.css` |

Every text exists in both languages, so update both.

The three latest posts are read from the [blog](https://alancesar.dev) feed during the build.
If the feed is unavailable, the page is published with only the link to the blog.

## Deploying

Each push to `main` runs `.github/workflows/deploy.yml`. To pick up a new blog post without a
commit, run the workflow by hand from the Actions tab.

## Credits

Social icons: [Font Awesome Free](https://fontawesome.com), CC BY 4.0. Code font:
[JetBrains Mono](https://www.jetbrains.com/lp/mono/), SIL OFL 1.1.
