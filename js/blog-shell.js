(()=>{"use strict";
async function inject(id,url){const target=document.getElementById(id);if(!target)return;try{const response=await fetch(url,{cache:"no-cache"});if(!response.ok)throw new Error(response.status);target.innerHTML=await response.text();}catch(error){console.error("AEROVEX component could not load:",url,error);}}
function activateNavigation(){
 const header=document.getElementById("site-header"),button=document.querySelector(".menu-btn"),nav=document.querySelector(".navbar");
 const current=location.pathname.replace(/\/+$/,"")||"/index.html";
 document.querySelectorAll(".nav-menu a").forEach(link=>{const target=new URL(link.getAttribute("href"),location.origin).pathname.replace(/\/+$/,"")||"/index.html";const active=current.startsWith("/blog/")?target==="/blog":target===current;link.classList.toggle("active",active);if(active)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");});
 if(button&&nav&&!button.dataset.blogMenuBound){
  button.dataset.blogMenuBound="1";
  const close=()=>{nav.classList.remove("active");button.classList.remove("active");button.setAttribute("aria-expanded","false");button.setAttribute("aria-label","Open navigation");};
  button.addEventListener("click",()=>{const open=nav.classList.toggle("active");button.classList.toggle("active",open);button.setAttribute("aria-expanded",String(open));button.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",close));
  document.addEventListener("click",event=>{if(!event.target.closest("#site-header"))close();});
  document.addEventListener("keydown",event=>{if(event.key==="Escape")close();});
 }
 if(header&&!header.dataset.scrollBound){header.dataset.scrollBound="1";const update=()=>header.classList.toggle("is-scrolled",window.scrollY>8);window.addEventListener("scroll",update,{passive:true});update();}
}
Promise.all([inject("header","/components/header.html"),inject("cta","/components/cta.html"),inject("footer","/components/footer.html")]).then(activateNavigation);
})();