try{var _st=document.createElement("style");_st.textContent='footer span[style*="uppercase"]{color:#475569!important;opacity:1!important}';document.head.appendChild(_st)}catch(e){}
(function(){
function init(){
 if(document.getElementById("zx"))return;
 var s=document.createElement("style");s.textContent="#zx{position:fixed;left:12px;bottom:12px;display:flex;gap:8px;z-index:9999;font-family:system-ui,sans-serif}#zx button,#zx a{width:42px;height:42px;border-radius:50%;border:0;background:#25d366;color:#fff;font-size:19px;line-height:42px;text-align:center;text-decoration:none;cursor:pointer;box-shadow:0 2px 10px #0004;padding:0}#zx button.in{background:#111}#zx [hidden]{display:none}";
 document.head.appendChild(s);
 var d=document.createElement("div");d.id="zx";
 var w=document.createElement("a");w.title="Share on WhatsApp";w.setAttribute("aria-label","Share on WhatsApp");w.target="_blank";w.rel="noopener";w.textContent="\u2197";
 w.href="https://wa.me/?text="+encodeURIComponent((document.title||"Zama")+" - https://mohammadzama111.github.io/");
 var i=document.createElement("button");i.type="button";i.className="in";i.hidden=true;i.title="Install app";i.setAttribute("aria-label","Install app");i.textContent="\u2B07";
 d.appendChild(w);d.appendChild(i);document.body.appendChild(d);
 var ev=null;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();ev=e;i.hidden=false});
 i.onclick=function(){if(ev){ev.prompt();ev=null;i.hidden=true}};
 window.addEventListener("appinstalled",function(){i.hidden=true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
if("serviceWorker" in navigator)window.addEventListener("load",function(){navigator.serviceWorker.register("/sw.js").catch(function(){})});
})();


/* latest videos + about link */
(function(){
function addVideos(){
 if(document.getElementById("zvid"))return true;
 var f=document.getElementById("follow");
 if(!f)return false;
 var s=document.createElement("style");
 s.textContent="#zvid{max-width:860px;margin:40px auto;padding:0 16px;font-family:Inter,system-ui,sans-serif;color:#1e2235}#zvid .c{background:#fff;border-radius:28px;padding:30px;box-shadow:0 10px 40px rgba(30,34,53,.08);text-align:center}#zvid small{display:block;color:#6d3df0;font-weight:700;letter-spacing:.2em;font-size:12px}#zvid h2{font-family:Sora,Inter,sans-serif;font-size:28px;margin:6px 0 8px}#zvid p{color:#5b6280;margin:0 0 18px}#zvid .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin:6px 0}#zvid .v{display:block;text-decoration:none;color:#1e2235;text-align:left;border:1px solid #e8eaf4;border-radius:18px;overflow:hidden;background:#fff}#zvid .v img{width:100%;aspect-ratio:9/12;object-fit:cover;object-position:center;display:block;background:#0e1424}#zvid .v span{display:block;padding:10px 12px;font-size:13px;font-weight:600;line-height:1.35}#zvid .b{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px}#zvid .b a{padding:10px 20px;border-radius:999px;text-decoration:none;font-weight:600;font-size:15px;border:1px solid #dfe2f0;color:#1e2235;background:#fff}#zvid .b a.p{background:linear-gradient(90deg,#6d3df0,#d03fc0);color:#fff;border:0}";
 document.head.appendChild(s);
 var d=document.createElement("section");d.id="zvid";
 d.innerHTML='<div class="c"><small>LATEST</small><h2>Latest from Ahkam Seekho</h2><p>New one-minute Islamic videos.</p><div class="g" id="zvg"></div><div class="b"><a class="p" href="https://www.youtube.com/@ahkamseekho">Watch on YouTube</a><a href="https://www.instagram.com/ahkamseekho/">Follow on Instagram</a><a href="/about.html">About Zama</a></div></div>';
 f.parentNode.insertBefore(d,f);
 var fb=[["QOKx4RExxts","Wasila shirk hai? Quran aur Hadees ka jawab"],["8V0nz1AKGds","Niyyat zubaan se bolna zaroori hai ya nahi?"],["3uh5FhPZzFg","Niyyat kahan wajib hai aur kahan nahi?"]];
 function show(items){var g=document.getElementById("zvg");g.innerHTML="";items.slice(0,3).forEach(function(it){var a=document.createElement("a");a.className="v";a.href="https://www.youtube.com/shorts/"+it[0];a.target="_blank";a.rel="noopener";var im=document.createElement("img");im.loading="lazy";im.alt="";im.src="https://i.ytimg.com/vi/"+it[0]+"/hqdefault.jpg";var sp=document.createElement("span");sp.textContent=it[1];a.appendChild(im);a.appendChild(sp);g.appendChild(a)})}
 show(fb);
 try{fetch("https://api.rss2json.com/v1/api.json?rss_url="+encodeURIComponent("https://www.youtube.com/feeds/videos.xml?channel_id=UC3na5n_tS-IswQwwPFDQL_g")).then(function(r){return r.json()}).then(function(j){if(j&&j.status==="ok"&&j.items&&j.items.length){show(j.items.map(function(i){var m=i.link.match(/(?:shorts\/|v=)([\w-]{11})/);return m?[m[1],i.title.replace(/\s*#shorts/i,"")]:null}).filter(Boolean))}}).catch(function(){})}catch(e){}
 return true;
}
function tryAdd(n){if(!addVideos()&&n<40)setTimeout(function(){tryAdd(n+1)},300)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){tryAdd(0)});else tryAdd(0);
})();

/* App download block.
   It lives here, in extras.js, and not in index.html, because the page builds
   its own markup on load and wipes any block typed into index.html.
   Do not move it into index.html - it will vanish. */
function ztAppBlock(){
  try{
    if(document.getElementById("ztApp"))return;
    var s=document.createElement("section");
    s.id="ztApp";
    s.className="scroll-mt-28 pt-20";
    s.style.opacity="1";
    s.style.paddingBottom="150px";
    s.innerHTML='<div class="mb-10 text-center"><p class="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-600">App</p><h2 class="font-display mt-2 text-3xl font-bold sm:text-4xl">Get the app</h2><p class="mx-auto mt-3 max-w-xl text-slate-500">This portfolio as an Android app.</p></div><div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><div class="flex"><article class="glass lift group relative flex w-full flex-col overflow-hidden rounded-3xl p-6"><div class="relative flex flex-1 flex-col"><div class="flex items-start justify-between"><div class="flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white/80 shadow-sm text-3xl">📱</div><span class="rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs text-slate-600">Android</span></div><h3 class="font-display mt-5 text-xl font-bold">Mohammad Zama app</h3><p class="mt-1 text-xs font-semibold uppercase tracking-widest text-indigo-600">version 1.0.0 - 177 KB</p><p class="mt-1.5 text-sm leading-relaxed text-slate-600">Android 5.0 or newer</p><a style="display:inline-flex;align-items:center;gap:8px;margin-top:16px;padding:10px 18px;border-radius:999px;background:linear-gradient(90deg,#6d3df0,#a855f7);color:#fff;font-weight:600;font-size:14px;text-decoration:none;width:max-content" href="/apk/bio-1.0.0.apk" download>Download APK</a></div></article></div></div>';
    document.body.appendChild(s);
  }catch(e){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ztAppBlock);else ztAppBlock();
window.addEventListener("load",ztAppBlock);
try{new MutationObserver(ztAppBlock).observe(document.body,{childList:true});}catch(e){}
