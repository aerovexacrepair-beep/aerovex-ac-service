(()=>{"use strict";
const icons={
 "fa-location-dot":'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 "fa-house":'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
 "fa-phone":'<path d="M7 3H4a1 1 0 0 0-1 1c0 9 7 16 16 16a1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-5-5l2-2Z"/>',
 "fa-arrow-down":'<path d="M12 4v16m-6-6 6 6 6-6"/>',
 "fa-arrow-right":'<path d="M4 12h15m-6-6 6 6-6 6"/>',
 "fa-chevron-right":'<path d="m9 18 6-6-6-6"/>',
 "fa-circle-check":'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 "fa-user-shield":'<path d="M12 21s8-3.5 8-10V5l-8-3-8 3v6c0 6.5 8 10 8 10Z"/><circle cx="12" cy="9" r="2.5"/><path d="M7.5 16c1.2-2 7.8-2 9 0"/>',
 "fa-bolt":'<path d="m13 2-9 12h7l-1 8 10-13h-7Z"/>',
 "fa-indian-rupee-sign":'<path d="M6 5h12M6 9h12M7 5c0 5 2 7 7 7l-8 7"/>',
 "fa-snowflake":'<path d="M12 2v20M4 6l16 12M20 6 4 18M8 3l4 3 4-3M8 21l4-3 4 3M3 10l5 2-1 5M21 10l-5 2 1 5"/>',
 "fa-wrench":'<path d="M14 6a5 5 0 0 0-6 6l-5 5 4 4 5-5a5 5 0 0 0 6-6l-3 3-4-4Z"/>',
 "fa-screwdriver-wrench":'<path d="m14 6 4-4 4 4-4 4M4 20l9-9m-7-7 4 4-3 3-4-4Z"/>',
 "fa-award":'<circle cx="12" cy="9" r="6"/><path d="m8 14-1 8 5-3 5 3-1-8"/>',
 "fa-calendar-check":'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 2 2 4-4"/>',
 "fa-headset":'<path d="M3 13v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="12" width="4" height="7" rx="2"/><rect x="17" y="12" width="4" height="7" rx="2"/><path d="M19 19c0 2-2 3-5 3"/>',
 "fa-shield-halved":'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="M12 3v17"/>',
 "fa-shield-heart":'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="M12 15s-4-2-4-4a2 2 0 0 1 4-1 2 2 0 0 1 4 1c0 2-4 4-4 4Z"/>',
 "fa-star":'<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z"/>',
 "fa-clock":'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
 "fa-circle-info":'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
 "fa-handshake":'<path d="m3 12 4-4 5 1 5-1 4 4-5 6-4-2-4 2Z"/><path d="m7 8 3-3 4 1 3-1 3 3M9 13l3 3m0-4 3 3"/>',
 "fa-user-gear":'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7m8-1 1.5 1 2-.5 1 2-1 1.5.5 2-2 1-1.5-1-2 .5-1-2 1-1.5-.5-2Z"/>',
 "fa-user-check":'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7m7-1 2 2 4-4"/>',
 "fa-wind":'<path d="M3 8h12a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h7a3 3 0 1 1-3 3"/>',
 "fa-spray-can-sparkles":'<path d="M6 7h10l2 3v11H6Z"/><path d="M8 7V4h7v3m-4 7h.01M20 3v3m-1.5-1.5h3"/>',
 "fa-gears":'<circle cx="8" cy="9" r="3"/><circle cx="17" cy="16" r="3"/><path d="m8 3 1 2 2 1v2l-2 1-1 2-2-1-2 1-1-2-2-1V6l2-1 1-2Zm9 7 1 2 2 1v2l-2 1-1 2-2-1-2 1-1-2-2-1v-2l2-1 1-2Z"/>',
 "fa-microchip":'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v4m6-4v4M9 19v4m6-4v4M1 9h4m-4 6h4m14-6h4m-4 6h4"/>',
 "fa-layer-group":'<path d="m12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5m-18 5 9 5 9-5"/>',
 "fa-thumbs-up":'<path d="M7 10v10H4a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Zm0 0 5-7c2 0 3 2 2 4l-1 3h6a2 2 0 0 1 2 2l-2 7a2 2 0 0 1-2 1H7"/>',
 "fa-google":'<path d="M20 12a8 8 0 1 1-2.3-5.7M20 5v6h-6"/>',
 "fa-whatsapp":'<path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z"/><path d="M9 8c.5 3 2 4.5 5 5.5l1-1.5 2 1c-.5 2-2 2.5-4 2-4-1.5-6-4-6-6.5Z"/>',
 "fa-bars":'<path d="M3 6h18M3 12h18M3 18h18"/>',
 "fa-quote-left":'<path d="M10 11H4a6 6 0 0 1 6-6v6Zm10 0h-6a6 6 0 0 1 6-6v6ZM4 11v7h6v-7m4 0v7h6v-7"/>',
 "fa-sun":'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'
};
function replace(root=document){root.querySelectorAll("i.fa-solid,i.fa-regular,i.fa-brands").forEach(el=>{if(el.dataset.aeroIconDone)return;const cls=[...el.classList];const key=cls.find(x=>icons[x]);if(!key)return;const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");svg.setAttribute("focusable","false");svg.classList.add("aero-inline-icon");svg.innerHTML=icons[key];el.replaceWith(svg);});}
const run=()=>{replace();const observer=new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.matches?.("i.fa-solid,i.fa-regular,i.fa-brands"))replace(n.parentNode);else replace(n);}})));observer.observe(document.documentElement,{childList:true,subtree:true});};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
})();