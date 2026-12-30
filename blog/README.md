# AEROVEX reusable blog system

The blog uses a single listing template and one shared article template. Each post is authored as a JSON file under `blog/content/posts/`.

## Add a daily article
1. Copy an existing JSON post and save it with a new filename in `blog/content/posts/`.
2. Update `slug`, `title`, `description`, `category`, `publishedAt`, `readTime`, `featuredImage`, `imageAlt` and `bodyHtml`.
3. Use a unique lowercase hyphenated slug. It becomes `/blog/<slug>/`.
4. Add the new image to `images/` and use its root-relative path in `featuredImage`.
5. Run `node blog/build.mjs` from the repository root.
6. Commit the new JSON file and the generated `blog/index.html` and `blog/<slug>/index.html` output.

The build script sorts posts by date, creates the listing cards and writes static article pages using `blog/templates/article.html`. The generated pages include canonical URLs and BlogPosting structured data. The blog pages load the same shared header, CTA and footer components as the main website.
