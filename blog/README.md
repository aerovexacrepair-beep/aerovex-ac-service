# AEROVEX Blog publishing

The blog is content-driven. Each article is stored as one JSON file in `blog/content/posts/`. The shared article template and listing template are in `blog/templates/`.

## Add a new article
1. Copy `blog/content/posts/ac-not-cooling.json` and rename it to a new slug, for example `ac-maintenance-checklist.json`.
2. Update the fields: `slug`, `title`, `description`, `category`, `publishedAt`, `updatedAt`, `author`, `featuredImage`, `imageAlt`, `readTime`, `featured`, and `bodyHtml`.
3. Keep `slug` lowercase and hyphen-separated. It becomes the permanent URL `/blog/your-slug/`.
4. Run `node blog/build.mjs` from the repository root.
5. Commit the updated content JSON and generated `blog/index.html` and `blog/<slug>/index.html` files.

The generator uses one listing template and one article template. It outputs static HTML with canonical URLs, Open Graph/Twitter metadata and BlogPosting structured data. The existing `/blog/` and `/blog/ac-not-cooling/` URLs are retained.

## Content authoring
- Write original, helpful content for Hyderabad AC customers.
- Use semantic HTML in `bodyHtml` (h2, h3, p, ul, ol, blockquote, a).
- Use absolute site paths for internal links (for example `/book-service.html`).
- Use a relevant featured image and descriptive alt text.
- Do not add unverified prices, guarantees, review counts or service claims.
- The category filter and search on the listing are generated from the content files.
