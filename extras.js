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
 s.textContent="#zvid{max-width:860px;margin:40px auto;padding:0 16px;font-family:Inter,system-ui,sans-serif;color:#1e2235}#zvid .c{background:#fff;border-radius:28px;padding:30px;box-shadow:0 10px 40px rgba(30,34,53,.08);text-align:center}#zvid small{display:block;color:#6d3df0;font-weight:700;letter-spacing:.2em;font-size:12px}#zvid h2{font-family:Sora,Inter,sans-serif;font-size:28px;margin:6px 0 8px}#zvid p{color:#5b6280;margin:0 0 18px}#zvid iframe{width:100%;max-width:640px;aspect-ratio:16/9;border:0;border-radius:18px;background:#0e1424}#zvid .b{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px}#zvid .b a{padding:10px 20px;border-radius:999px;text-decoration:none;font-weight:600;font-size:15px;border:1px solid #dfe2f0;color:#1e2235;background:#fff}#zvid .b a.p{background:linear-gradient(90deg,#6d3df0,#d03fc0);color:#fff;border:0}";
 document.head.appendChild(s);
 var d=document.createElement("section");d.id="zvid";
 d.innerHTML='<div class="c"><small>LATEST</small><h2>Latest from Ahkam Seekho</h2><p>New one-minute Islamic videos, updated automatically from YouTube.</p><iframe src="https://www.youtube.com/embed/videoseries?list=UU3na5n_tS-IswQwwPFDQL_g" title="Latest Ahkam Seekho videos" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe><div class="b"><a class="p" href="https://www.youtube.com/@ahkamseekho">Watch on YouTube</a><a href="https://www.instagram.com/ahkamseekho/">Follow on Instagram</a><a href="/about.html">About Zama</a></div></div>';
 f.parentNode.insertBefore(d,f);
 return true;
}
function tryAdd(n){if(!addVideos()&&n<40)setTimeout(function(){tryAdd(n+1)},300)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){tryAdd(0)});else tryAdd(0);
})();
