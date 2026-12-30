import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const blogDir = path.join(root, "blog");
const postsDir = path.join(blogDir, "content", "posts");
const templatesDir = path.join(blogDir, "templates");
const listingTemplate = fs.readFileSync(path.join(templatesDir, "listing.html"), "utf8");
const articleTemplate = fs.readFileSync(path.join(templatesDir, "article.html"), "utf8");
const posts = fs.readdirSync(postsDir).filter(file => file.endsWith(".json")).map(file => JSON.parse(fs.readFileSync(path.join(postsDir, file), "utf8")));
posts.sort((a,b) => new Date(b.publishedAt) - new Date(a.publishedAt));
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dateLabel = value => new Date(value + "T00:00:00").toLocaleDateString("en-IN", {day:"numeric",month:"long",year:"numeric"});
const replace = (template, values) => template.replace(/{{([A-Z_]+)}}/g, (_, key) => values[key] ?? "");
const categories = [...new Set(posts.map(post => post.category))];
const featured = posts.find(post => post.featured) || posts[0];
const filters = categories.map(category => `<button class="blog-filter" type="button" data-filter="${esc(category)}">${esc(category)}</button>`).join("");
const cards = posts.map(post => {
  const url = `/blog/${post.slug}/`;
  return `<article class="blog-card" data-category="${esc(post.category)}" data-search="${esc((post.title+" "+post.description+" "+post.category).toLowerCase())}">
    <a class="blog-card-image" href="${url}"><img src="${esc(post.featuredImage)}" alt="${esc(post.imageAlt)}" loading="lazy"><span class="blog-card-readtime">${esc(post.readTime)}</span></a>
    <div class="blog-card-body"><div class="blog-card-meta"><span>${esc(post.category)}</span><time datetime="${esc(post.publishedAt)}">${dateLabel(post.publishedAt)}</time></div>
    <h3><a href="${url}">${esc(post.title)}</a></h3><p>${esc(post.description)}</p><a class="blog-read-link" href="${url}">Read article <b>→</b></a></div>
  </article>`;
}).join("");
const listing = replace(listingTemplate, {
  FEATURED_URL: `/blog/${featured.slug}/`,
  FEATURED_IMAGE: esc(featured.featuredImage),
  FEATURED_ALT: esc(featured.imageAlt),
  FEATURED_TITLE: esc(featured.title),
  FILTERS: filters,
  CARDS: cards
});
fs.writeFileSync(path.join(blogDir, "index.html"), listing);
for (const post of posts) {
  const schema = {
    "@context":"https://schema.org","@type":"BlogPosting","headline":post.title,"description":post.description,
    "image":`https://aerovexacserviceandrepair.com${post.featuredImage}`,"datePublished":post.publishedAt,
    "dateModified":post.updatedAt || post.publishedAt,"author":{"@type":"Organization","name":post.author || "AEROVEX AC Service Team"},
    "publisher":{"@type":"Organization","name":"AEROVEX AC Service","url":"https://aerovexacserviceandrepair.com/"},
    "mainEntityOfPage":`https://aerovexacserviceandrepair.com/blog/${post.slug}/`
  };
  const html = replace(articleTemplate, {
    TITLE:esc(post.title),DESCRIPTION:esc(post.description),KEYWORDS:esc(post.keywords || "AC service Hyderabad, AC repair Hyderabad"),
    SLUG:esc(post.slug),IMAGE:esc(post.featuredImage),CATEGORY:esc(post.category),AUTHOR:esc(post.author || "AEROVEX AC Service Team"),
    DATE:esc(post.publishedAt),DATE_LABEL:dateLabel(post.publishedAt),READ_TIME:esc(post.readTime),IMAGE_ALT:esc(post.imageAlt),
    BODY:post.bodyHtml,SCHEMA:JSON.stringify(schema).replace(/</g,"\\u003c")
  });
  const output = path.join(blogDir, post.slug, "index.html");
  fs.mkdirSync(path.dirname(output), {recursive:true});
  fs.writeFileSync(output, html);
}
console.log(`Built blog listing and ${posts.length} article page(s).`);
