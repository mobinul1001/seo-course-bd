// Build: npm run build  (from the repo root, after `npm install`)
// Assembles source/src/*, prerenders every page with jsdom and writes the static site into /docs.
const fs=require("fs"),path=require("path"),vm=require("vm");
const {JSDOM}=require("jsdom");
const S=path.join(__dirname,"src")+"/",OUT=path.join(__dirname,"..","docs")+"/";
const cat=(...f)=>f.map(x=>fs.readFileSync(S+x,"utf8")).join("\n");
const tpl=fs.readFileSync(S+"01-head.html","utf8")+"<script>\n"+cat("10-lessons-a.js","20-lessons-b.js","30-lessons-c.js","40-lessons-d.js","50-lessons-e.js","55-new-a.js","56-new-b.js","57-new-c.js")+"\n</script>\n<script>\n"+cat("60-bn-a.js","70-bn-b.js","80-bn-c.js","85-bn-d.js","86-bn-e.js","88-pages.js")+"\n</script>\n<script>\n"+cat("90-app.js")+"\n</script></body></html>";
const ctx={};ctx.window=ctx;vm.createContext(ctx);
const blocks=[...tpl.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
[0,1,2].forEach(i=>vm.runInContext(blocks[i],ctx));
const lessons=[];ctx.COURSE.forEach(c=>c.lessons.forEach(l=>lessons.push(l.id)));
const pages=ctx.PG.order;
const routes=[["/","index.html"],...pages.map(p=>["/"+p,p+".html"])];
fs.mkdirSync(OUT,{recursive:true});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 for(const [url,file] of routes){
  const d=new JSDOM(tpl,{runScripts:"dangerously",url:"https://seocourseinbangladesh.com"+url,pretendToBeVisual:true});
  await wait(40);
  const D=d.window.document;
  if(url==="/"){let all="";for(const id of lessons){d.window.location.hash="#"+id;d.window.dispatchEvent(new d.window.HashChangeEvent("hashchange"));await wait(5);all+="<section id=\"lesson-"+id+"\">"+D.getElementById("view").innerHTML.replace(/<h1/g,"<h2").replace(/<\/h1>/g,"</h2>").replace(/ id="(s\d+|tips|quiz)"/g,"")+"</section>"}
   d.window.location.hash="";d.window.dispatchEvent(new d.window.HashChangeEvent("hashchange"));await wait(20);
   D.querySelector("main").insertAdjacentHTML("afterend",'<div id="lessons-static">'+all+"</div>");}
  if(url!=="/"){D.querySelectorAll('script[type="application/ld+json"],meta[name="claude:search"],noscript').forEach(n=>n.remove())}
  fs.writeFileSync(OUT+file,"<!DOCTYPE html>\n"+D.documentElement.outerHTML);d.window.close();
 }
 fs.writeFileSync(OUT+"404.html",tpl.replace('content="index, follow, max-snippet:-1, max-image-preview:large"','content="noindex"'));
 const today=new Date().toISOString().slice(0,10);
 const urls=routes.map(r=>r[0]==="/"?"https://seocourseinbangladesh.com/":"https://seocourseinbangladesh.com"+r[0]);
 fs.writeFileSync(OUT+"sitemap.xml",'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>`  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")+"\n</urlset>\n");
 fs.writeFileSync(OUT+"robots.txt","User-agent: *\nAllow: /\n\nSitemap: https://seocourseinbangladesh.com/sitemap.xml\n");
 fs.writeFileSync(OUT+"CNAME","seocourseinbangladesh.com\n");fs.writeFileSync(OUT+".nojekyll","");
 console.log("built",routes.length,"pages into docs/");process.exit(0);
})();
