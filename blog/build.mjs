import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const postsDir=path.join(root,"blog","content","posts");
const templates=path.join(root,"blog","templates");
const listTemplate=fs.readFileSync(path.join(templates,"listing.html"),"utf8");
const articleTemplate=fs.readFileSync(path.join(templates,"article.html"),"utf8");
const posts=fs.readdirSync(postsDir).filter(f=>f.endsWith(".json")).map(f=>JSON.parse(fs.readFileSync(path.join(postsDir,f),"utf8"))).sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt));
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const date=v=>new Date(v+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"});
const fill=(t,o)=>t.replace(/{{([A-Z_]+)}}/g,(_,k)=>o[k]??"");
const categories=[...new Set(posts.map(p=>p.category))];
const filters=categories.map(c=>'<button type="button" data-filter="'+esc(c)+'">'+esc(c)+'</button>').join("");
const cards=posts.map(p=>'<article class="blog-card" data-category="'+esc(p.category)+'" data-search="'+esc((p.title+" "+p.description+" "+p.category).toLowerCase())+'"><a href="/blog/'+esc(p.slug)+'/"><img src="'+esc(p.featuredImage)+'" alt="'+esc(p.imageAlt)+'" loading="lazy"></a><div class="blog-card-content"><small>'+esc(p.category)+' · '+date(p.publishedAt)+'</small><h3><a href="/blog/'+esc(p.slug)+'/">'+esc(p.title)+'</a></h3><p>'+esc(p.description)+'</p><a class="blog-read" href="/blog/'+esc(p.slug)+'/">Read article →</a></div></article>').join("");
fs.mkdirSync(path.join(root,"blog"),{recursive:true});
fs.writeFileSync(path.join(root,"blog","index.html"),fill(listTemplate,{FILTERS:filters,CARDS:cards}));
for(const p of posts){
 const schema={"@context":"https://schema.org","@type":"BlogPosting","headline":p.title,"description":p.description,"image":"https://aerovexacserviceandrepair.com"+p.featuredImage,"datePublished":p.publishedAt,"dateModified":p.updatedAt||p.publishedAt,"author":{"@type":"Organization","name":p.author||"AEROVEX AC Service Team"},"publisher":{"@type":"Organization","name":"AEROVEX AC Service","url":"https://aerovexacserviceandrepair.com/"},"mainEntityOfPage":"https://aerovexacserviceandrepair.com/blog/"+p.slug+"/"};
 const html=fill(articleTemplate,{TITLE:esc(p.title),DESCRIPTION:esc(p.description),SLUG:esc(p.slug),CATEGORY:esc(p.category),DATE:date(p.publishedAt),READTIME:esc(p.readTime),IMAGE:esc(p.featuredImage),ALT:esc(p.imageAlt),BODY:p.bodyHtml,SCHEMA:JSON.stringify(schema).replace(/</g,"\\u003c")});
 const dir=path.join(root,"blog",p.slug);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,"index.html"),html);
}
console.log("Generated "+posts.length+" reusable AEROVEX blog articles.");
