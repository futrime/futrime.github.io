# futrime.github.io

Source of [zjzh.me](https://zjzh.me), built with [Astro](https://astro.build). Every push to `main` is built and deployed by GitHub Actions.

```bash
npm install
npm run dev      # local preview with live reload
npm run build    # type check, then build into dist/
```

## Write a post

Add `src/content/blog/en/YYYY-MM-DD-slug.md` (or `zh/` for Chinese). The file name becomes the URL: `/blog/YYYY-MM-DD-slug/`. Copy the front matter from any existing post. Put images in `public/blog/img/`.

## Edit the home page

News, publications, projects, experience and education are in `src/data/`.
