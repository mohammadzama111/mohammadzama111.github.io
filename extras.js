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
