(function(){
var C=window.COURSE||[],BN=window.BN||{},BNC=window.BNC||{},L=[];
C.forEach(function(ch,ci){ch.idx=ci;ch.lessons.forEach(function(l){l.ch=ch;L.push(l)})});
var byId={};L.forEach(function(l,i){l.i=i;byId[l.id]=l});
var done={},lang="en";
try{done=JSON.parse(localStorage.getItem("seocourse-done")||"{}")||{}}catch(e){done={}}
try{lang=localStorage.getItem("seocourse-lang")==="bn"?"bn":"en"}catch(e){}
function save(){try{localStorage.setItem("seocourse-done",JSON.stringify(done))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function $(i){return document.getElementById(i)}
function n2(n){return lang==="bn"?String(n).replace(/\d/g,function(d){return"০১২৩৪৫৬৭৮৯"[d]}):String(n)}

var T={
en:{ph:"Search lessons…",home:"Home",start:"Start learning",free:"100% free",prog:"Your progress",lessons:"lessons",nomatch:"No lesson matches.",
 eb:"Free SEO course in Bangladesh · Basic to advanced",
 h1:"Free <em>SEO Course in Bangladesh</em> from basic to advanced",
 lead:"Learn Search Engine Optimization (SEO) step by step in English or Bangla. This free SEO course in Bangladesh covers keyword research, on-page and technical SEO, local SEO, Answer Engine Optimization, Generative Engine Optimization, freelancing and Bangla SEO. No sign-up, no fees.",
 go:"Start the SEO course →",all:"See all chapters",sCh:"chapters",sLe:"lessons",sHr:"hours of reading",sTk:"taka to pay",
 pick:"Choose a chapter of the SEO course",pickSub:"Go in order if you are new. If you already know the basics, jump straight to the chapter you need.",chap:"Chapter",min:"min",about:"about",
 whoH:"Who is this SEO course in Bangladesh for?",who:["Students who want a digital skill","Freelancers who want Fiverr and Upwork clients","Business owners who want more customers from Google","Job seekers aiming for an SEO or digital marketing role","Bloggers and website owners"],
 howH:"How the SEO course works",how:[["Read a lesson","Each lesson explains one group of topics in plain language with real examples."],["Test yourself","Every lesson ends with key takeaways and a quick quiz question."],["Track progress","Mark lessons complete. Progress is saved in your own browser."]],
 whyH:"Why learn SEO in Bangladesh?",why:"More Bangladeshi businesses, shops and creators are moving online every year, and most customers start with a search. Skilled SEO specialists help them be found on Google, Google Maps and now AI answers. SEO is also one of the most freelance-friendly skills for working with local and international clients.",
 faqH:"SEO course in Bangladesh: frequently asked questions",
 faq:[["Is this SEO course in Bangladesh really free?","Yes. Every lesson is free to read, with no sign-up and no payment."],["Do I need any experience?","No. Chapter 0 and Chapter 1 start from zero, and later chapters build step by step."],["How long does it take to learn SEO?","The lessons take roughly a day or two of reading, but real skill comes from practice. Plan several months of hands-on work on a real website."],["Does the course cover AEO and GEO?","Yes. Chapter 4 teaches Answer Engine Optimization, Generative Engine Optimization, AI visibility measurement and honest testing."],["Can I learn SEO in Bangla?","Yes. Press the Bangla button at the top to read every lesson in Bangla. Chapter 6 also covers Bangla keyword research and the Bangladesh market."],["Do I get a certificate?","Not at the moment. The course tracks your progress. Build a real project and write a case study as proof of your skill."]],
 foot:"SEO Course BD is free for everyone. SEO changes often, so compare lessons with the latest official guidance from Google Search Central.",
 level:"Level",read:"min read",lessonOf:"Lesson {a} of {b}",tips:"Key takeaways",quiz:"Quick quiz",ok:"Correct. ",no:"Not quite. ",mark:"Mark as complete",doneT:"✓ Completed",prev:"← Previous",next:"Next →",finish:"Course complete",back:"Back to home",toc:"On this page",
 lessonFoot:"One of the free lessons on this site. SEO changes often, so check official Google Search Central documentation before you act on any lesson.",copy:"Copy",copied:"Copied",sel:"Select and copy",missing:"This lesson is not yet available in Bangla. Showing English.",
 titleSuffix:" | Free SEO Lesson",homeTitle:"SEO Course in Bangladesh | Free Online SEO Training",
 homeDesc:"Free SEO course in Bangladesh: learn Search Engine Optimization from basic to advanced in English or Bangla. 66 lessons on keyword research, technical SEO, local SEO, AEO, GEO and freelancing."},
bn:{ph:"পাঠ খুঁজুন…",home:"হোম",start:"শেখা শুরু করুন",free:"১০০% ফ্রি",prog:"আপনার অগ্রগতি",lessons:"টি পাঠ",nomatch:"কোনো পাঠ পাওয়া যায়নি।",
 eb:"বাংলাদেশে ফ্রি SEO কোর্স · বেসিক থেকে অ্যাডভান্সড",
 h1:"বাংলাদেশে ফ্রি <em>SEO কোর্স</em>: বেসিক থেকে অ্যাডভান্সড",
 lead:"ইংরেজি বা বাংলায় ধাপে ধাপে Search Engine Optimization (SEO) শিখুন। বাংলাদেশের এই ফ্রি SEO কোর্সে আছে কিওয়ার্ড রিসার্চ, অন-পেজ ও টেকনিক্যাল SEO, লোকাল SEO, Answer Engine Optimization, Generative Engine Optimization, ফ্রিল্যান্সিং এবং বাংলা SEO। কোনো সাইন-আপ বা ফি নেই।",
 go:"SEO কোর্স শুরু করুন →",all:"সব অধ্যায় দেখুন",sCh:"টি অধ্যায়",sLe:"টি পাঠ",sHr:"ঘণ্টার বেশি পড়া",sTk:"টাকা খরচ",
 pick:"SEO কোর্সের একটি অধ্যায় বেছে নিন",pickSub:"নতুন হলে ক্রম অনুসারে পড়ুন। বেসিক জানা থাকলে সরাসরি দরকারি অধ্যায়ে যান।",chap:"অধ্যায়",min:"মিনিট",about:"প্রায়",
 whoH:"বাংলাদেশের এই SEO কোর্স কাদের জন্য?",who:["যারা একটি ডিজিটাল স্কিল শিখতে চান এমন শিক্ষার্থী","Fiverr ও Upwork-এ ক্লায়েন্ট পেতে চান এমন ফ্রিল্যান্সার","Google থেকে আরও কাস্টমার চান এমন ব্যবসায়ী","SEO বা ডিজিটাল মার্কেটিং চাকরি খুঁজছেন যারা","ব্লগার ও ওয়েবসাইট মালিক"],
 howH:"SEO কোর্স যেভাবে কাজ করে",how:[["পাঠ পড়ুন","প্রতিটি পাঠে সহজ ভাষায় ও বাস্তব উদাহরণসহ কয়েকটি টপিক ব্যাখ্যা করা হয়েছে।"],["নিজেকে যাচাই করুন","প্রতিটি পাঠের শেষে মূল কথা ও একটি কুইজ আছে।"],["অগ্রগতি দেখুন","পাঠ সম্পন্ন হিসেবে চিহ্নিত করুন। অগ্রগতি আপনার ব্রাউজারেই সংরক্ষিত থাকে।"]],
 whyH:"বাংলাদেশে কেন SEO শিখবেন?",why:"প্রতি বছর আরও বেশি বাংলাদেশি ব্যবসা, দোকান ও ক্রিয়েটর অনলাইনে আসছে, আর বেশিরভাগ কাস্টমার সার্চ দিয়েই শুরু করে। দক্ষ SEO বিশেষজ্ঞ তাদের Google, Google Maps এবং এখন AI উত্তরে খুঁজে পেতে সাহায্য করেন। স্থানীয় ও আন্তর্জাতিক ক্লায়েন্টের সঙ্গে ফ্রিল্যান্স কাজের জন্যও SEO সবচেয়ে উপযোগী দক্ষতাগুলোর একটি।",
 faqH:"বাংলাদেশে SEO কোর্স: সাধারণ প্রশ্নোত্তর",
 faq:[["বাংলাদেশের এই SEO কোর্স কি সত্যিই ফ্রি?","হ্যাঁ। প্রতিটি পাঠ পড়া সম্পূর্ণ ফ্রি, কোনো সাইন-আপ বা পেমেন্ট লাগে না।"],["আগে থেকে কোনো অভিজ্ঞতা লাগবে?","না। অধ্যায় ০ ও ১ একদম শূন্য থেকে শুরু, পরের অধ্যায়গুলো ধাপে ধাপে এগিয়েছে।"],["SEO শিখতে কত সময় লাগে?","পাঠগুলো পড়তে মোটামুটি এক-দুই দিন লাগে, কিন্তু আসল দক্ষতা আসে চর্চা থেকে। একটি বাস্তব ওয়েবসাইটে কয়েক মাস হাতে-কলমে কাজ করুন।"],["কোর্সে কি AEO ও GEO আছে?","হ্যাঁ। অধ্যায় ৪-এ Answer Engine Optimization, Generative Engine Optimization, AI ভিজিবিলিটি পরিমাপ ও সৎ পরীক্ষা শেখানো হয়েছে।"],["বাংলায় কি SEO শেখা যাবে?","হ্যাঁ। উপরের বাংলা বাটনে চাপ দিলে প্রতিটি পাঠ বাংলায় পড়তে পারবেন। অধ্যায় ৬-এ বাংলা কিওয়ার্ড রিসার্চ ও বাংলাদেশের বাজার নিয়েও আলোচনা আছে।"],["সার্টিফিকেট পাওয়া যাবে?","এখন নয়। কোর্সে আপনার অগ্রগতি ট্র্যাক করা যায়। দক্ষতার প্রমাণ হিসেবে একটি বাস্তব প্রজেক্ট করুন এবং কেস স্টাডি লিখুন।"]],
 foot:"SEO Course BD সবার জন্য ফ্রি। SEO প্রায়ই বদলায়, তাই Google Search Central-এর সর্বশেষ অফিসিয়াল নির্দেশনার সঙ্গে পাঠগুলো মিলিয়ে নিন।",
 level:"লেভেল",read:"মিনিটের পাঠ",lessonOf:"পাঠ {a} / {b}",tips:"মূল কথা",quiz:"দ্রুত কুইজ",ok:"সঠিক। ",no:"ঠিক হয়নি। ",mark:"সম্পন্ন হিসেবে চিহ্নিত করুন",doneT:"✓ সম্পন্ন",prev:"← আগের পাঠ",next:"পরের পাঠ →",finish:"কোর্স শেষ",back:"হোমে ফিরুন",toc:"এই পাতায়",
 lessonFoot:"এটি এই সাইটের ফ্রি পাঠগুলোর একটি। SEO প্রায়ই বদলায়, তাই কোনো পাঠ কাজে লাগানোর আগে Google Search Central-এর অফিসিয়াল ডকুমেন্টেশন দেখে নিন।",copy:"কপি",copied:"কপি হয়েছে",sel:"সিলেক্ট করে কপি করুন",missing:"এই পাঠ এখনও বাংলায় নেই। ইংরেজি দেখানো হচ্ছে।",
 titleSuffix:" | ফ্রি SEO পাঠ",homeTitle:"বাংলাদেশে SEO কোর্স | ফ্রি অনলাইন SEO ট্রেনিং",
 homeDesc:"বাংলাদেশে ফ্রি SEO কোর্স: ইংরেজি বা বাংলায় বেসিক থেকে অ্যাডভান্সড SEO শিখুন। কিওয়ার্ড রিসার্চ, টেকনিক্যাল SEO, লোকাল SEO, AEO, GEO ও ফ্রিল্যান্সিং নিয়ে ৪১টি পাঠ।"}
};
function t(k){return T[lang][k]}

/* view of a lesson / chapter in the current language */
var ACC={c7:"#E0559F",c0:"#4F8CFF",c1:"#19B6A0",c2:"#F5A524",c3:"#F0506E",c4:"#9B6BFF",c5:"#F2763A",c6:"#2FBF71"};
var ICO={c7:"🎯",c0:"🌐",c1:"🔍",c2:"🧰",c3:"⚙️",c4:"✨",c5:"💼",c6:"🇧🇩"};
function acc(ch){return ACC[ch.id]||"#E6B96B"}
function V(l){
  var b=lang==="bn"?BN[l.id]:null;
  if(!b)return{title:l.title,intro:l.intro,secs:l.secs,tips:l.tips,quiz:l.quiz,ex:l.ex,fallback:lang==="bn"};
  var ex=l.ex?{t:(b.ex&&b.ex.t)||l.ex.t,c:l.ex.c,n:(b.ex&&b.ex.n)||l.ex.n}:null;
  return{title:b.t,intro:b.intro,secs:b.secs,tips:b.tips,quiz:[b.quiz[0],b.quiz[1],l.quiz[2],b.quiz[2]],ex:ex};
}
function CV(ch){var b=lang==="bn"?BNC[ch.id]:null;return b?{title:b[0],desc:b[1]}:{title:ch.title,desc:ch.desc}}
var mins=0;L.forEach(function(l){mins+=l.time||6});
var openCh={},query="",current=null;

var SITE="https://seocourseinbangladesh.com";
function U(id){if(id==="home")return"/";if(window.PG&&window.PG.en[id])return"/"+id;return"/#"+id}
function curPath(){var p=location.pathname.replace(/\/index\.html$/,"").replace(/\.html$/,"").replace(/\/+$/,"");return p||"/"}
function curId(){var p=curPath();if(p==="/"){var h=location.hash.slice(1);return byId[h]?h:"home"}return p.slice(1)}
function chrome(){
  $("find").placeholder=t("ph");$("find").setAttribute("aria-label",t("ph"));
  $("navHome").textContent=t("home");$("navStart").setAttribute("href",U(L[0].id));$("navStart").textContent=t("start");$("freeTag").textContent=t("free");
  $("lEn").setAttribute("aria-pressed",lang==="en");$("lBn").setAttribute("aria-pressed",lang==="bn");
  document.documentElement.lang=lang;
}

/* sidebar */
function side(cur){
  var n=0;L.forEach(function(l){if(done[l.id])n++});
  var h='<div class="sprog"><div class="t"><span>'+t("prog")+'</span><span>'+n2(n)+' / '+n2(L.length)+' '+t("lessons")+'</span></div><div class="b"><i style="width:'+(L.length?n/L.length*100:0)+'%"></i></div></div>';
  var q=query.toLowerCase().trim(),any=false;
  C.forEach(function(ch){
    var inCur=cur&&cur.ch===ch,items="",vis=0,cv=CV(ch);
    ch.lessons.forEach(function(l){
      var v=V(l);
      var match=!q||(v.title+" "+v.intro+" "+v.secs.map(function(s){return s[0]+" "+s[1]}).join(" ")).toLowerCase().indexOf(q)>-1;
      if(!match)return;vis++;
      items+='<a href="'+U(l.id)+'" class="'+(cur&&cur.id===l.id?"on ":"")+(done[l.id]?"done":"")+'"><span class="ck">✓</span><span>'+esc(v.title)+'</span></a>';
    });
    if(!vis)return;any=true;
    var open=q||openCh[ch.id]||inCur;
    h+='<div class="ch'+(open?" open":"")+'" data-c="'+ch.id+'" style="--a:'+acc(ch)+'"><button class="chb" type="button"><span class="n">'+(ICO[ch.id]||"")+'</span><span>'+esc(cv.title)+'</span><span class="c">'+n2(vis)+'</span><span class="ar">▶</span></button><div class="ls">'+items+'</div></div>';
  });
  if(!any)h+='<div class="sres">'+t("nomatch")+'</div>';
  $("side").innerHTML=h;
}
$("side").addEventListener("click",function(e){
  var b=e.target.closest(".chb");
  if(b){var ch=b.parentNode,id=ch.dataset.c;openCh[id]=!ch.classList.contains("open");ch.classList.toggle("open",openCh[id]);return}
  if(e.target.closest("a"))document.body.classList.remove("menu");
});
$("burger").addEventListener("click",function(){var o=document.body.classList.toggle("menu");this.setAttribute("aria-expanded",o)});
$("find").addEventListener("input",function(){query=this.value;side(current)});

function setMeta(title,desc,canon){
  document.title=title;
  var m=document.querySelector('meta[name="description"]');if(m)m.setAttribute("content",desc);
  var og=document.querySelector('meta[property="og:title"]');if(og)og.setAttribute("content",title);
  var od=document.querySelector('meta[property="og:description"]');if(od)od.setAttribute("content",desc);
  var ou=document.querySelector('meta[property="og:url"]');if(ou)ou.setAttribute("content",canon||"https://seocourseinbangladesh.com/");
  var c=document.querySelector('link[rel="canonical"]');if(c)c.setAttribute("href",canon||"https://seocourseinbangladesh.com/");
}

/* site pages */
function flinks(){var P=window.PG;return'<nav class="fl" aria-label="Site pages">'+P.order.map(function(k){return'<a href="'+U(k)+'">'+P.nav[lang][k]+'</a>'}).join("")+'</nav>'}
function page(id){
  document.body.classList.remove("ishome");
  var P=window.PG,pg=P[lang][id],em=window.CONTACT_EMAIL;
  var h='<article class="lesson page" style="--a:#E6B96B"><div class="lhead" data-i="'+pg.i+'"><div class="lhin"><div class="crumb"><a href="/">'+t("home")+'</a> › '+esc(pg.t)+'</div><h1>'+esc(pg.t)+'</h1><div class="meta"><span class="pill t">'+P.upd[lang]+'</span></div></div></div><div class="prose">';
  pg.secs.forEach(function(x,i){h+='<h2><span class="sn">'+n2(i<9?"0"+(i+1):i+1)+'</span>'+esc(x[0])+'</h2><p>'+esc(x[1])+'</p>'});
  h+='</div>';
  if(id==="contact"){
    if(em){h+='<div class="ex"><div class="ex-h"><span>'+(lang==="bn"?"ইমেইল":"Email")+'</span></div><p><a href="mailto:'+esc(em)+'">'+esc(em)+'</a></p></div>'}
    else{h+='<p class="expl">'+(lang==="bn"?"যোগাযোগের ইমেইল ঠিকানা শিগগিরই এখানে যোগ হবে।":"Our contact email address will be added here soon.")+'</p>'}
  }
  h+=flinks()+'</article>';
  $("view").innerHTML=h;$("toc").innerHTML="";
  setMeta(pg.t,pg.d,SITE+"/"+id);
}

/* home */
function home(){
  document.body.classList.add("ishome");
  var h='<section class="hero"><div class="hl"><p class="eb">'+t("eb")+'</p><h1>'+t("h1")+'</h1><p>'+t("lead")+'</p><div class="btns"><a class="btn gold" href="'+U(L[0].id)+'">'+t("go")+'</a><a class="btn ghost" href="/#curriculum">'+t("all")+'</a></div></div><div class="hvis" aria-hidden="true"><div class="serp"><div class="sbar"><i></i><i></i><i></i><span>seo course in bangladesh</span></div><div class="sr top"><small>seocourseinbangladesh.com</small><b>SEO Course in Bangladesh | Free Online SEO Training</b><span>Learn SEO from basic to advanced in English or Bangla. 66 lessons, quizzes and real practice.</span></div><div class="sr"><i class="l1"></i><i class="l2"></i></div><div class="sr"><i class="l1"></i><i class="l2"></i></div></div><span class="chip c1">#1 Ranking</span><span class="chip c2">AEO</span><span class="chip c3">GEO</span><span class="chip c4">E-E-A-T</span></div><div class="hstats"><div><b>'+n2(C.length)+'</b><span>'+t("sCh")+'</span></div><div><b>'+n2(L.length)+'</b><span>'+t("sLe")+'</span></div><div><b>'+n2(Math.round(mins/60))+'+</b><span>'+t("sHr")+'</span></div><div><b>'+n2(0)+'</b><span>'+t("sTk")+'</span></div></div></section>';
  h+='<h2 class="hsec" id="curriculum">'+t("pick")+'</h2><p class="hsub">'+t("pickSub")+'</p><div class="chgrid">';
  C.forEach(function(ch){
    var tt=0,cv=CV(ch);ch.lessons.forEach(function(l){tt+=l.time||6});
    var dn=0;ch.lessons.forEach(function(l){if(done[l.id])dn++});
    h+='<a class="chcard" style="--a:'+acc(ch)+'" href="'+U(ch.lessons[0].id)+'"><span class="big" aria-hidden="true">'+n2(ch.num)+'</span><span class="ic">'+(ICO[ch.id]||"")+'</span><span class="k">'+t("chap")+' '+n2(ch.num)+'</span><h3>'+esc(cv.title)+'</h3><p>'+esc(cv.desc)+'</p><span class="m">'+n2(ch.lessons.length)+' '+t("lessons")+' · '+t("about")+' '+n2(tt)+' '+t("min")+'</span><span class="cbar"><i style="width:'+(dn/ch.lessons.length*100)+'%"></i></span><span class="go" aria-hidden="true">→</span></a>';
  });
  h+='</div><h2 class="hsec">'+t("whoH")+'</h2><ul class="who">'+t("who").map(function(x){return'<li>'+esc(x)+'</li>'}).join("")+'</ul>';
  h+='<h2 class="hsec">'+t("howH")+'</h2><div class="how">'+t("how").map(function(x){return'<div><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></div>'}).join("")+'</div>';
  h+='<h2 class="hsec">'+t("whyH")+'</h2><p class="seotext">'+esc(t("why"))+'</p>';
  h+='<h2 class="hsec">'+t("faqH")+'</h2><div class="faq">'+t("faq").map(function(x){return'<details><summary>'+esc(x[0])+'</summary><p>'+esc(x[1])+'</p></details>'}).join("")+'</div>';
  h+=flinks()+'<footer class="ft">'+t("foot")+'</footer>';
  $("view").innerHTML=h;$("toc").innerHTML="";
  setMeta(t("homeTitle"),t("homeDesc"),SITE+"/");
}

/* lesson */
function lesson(l){
  document.body.classList.remove("ishome");
  var v=V(l),cv=CV(l.ch);
  var h='<article class="lesson" style="--a:'+acc(l.ch)+'"><div class="lhead" data-i="'+(ICO[l.ch.id]||"")+'"><div class="lhin"><div class="crumb"><a href="/">'+t("home")+'</a> › <a href="'+U(l.ch.lessons[0].id)+'">'+t("level")+' '+n2(l.ch.num)+': '+esc(cv.title)+'</a> › '+esc(v.title)+'</div>';
  h+='<h1>'+esc(v.title)+'</h1><div class="meta"><span class="pill">'+t("level")+' '+n2(l.ch.num)+'</span><span class="pill t">'+n2(l.time||6)+' '+t("read")+'</span><span class="pill t">'+t("lessonOf").replace("{a}",n2(l.i+1)).replace("{b}",n2(L.length))+'</span></div></div></div>';
  if(v.fallback)h+='<p class="expl">'+t("missing")+'</p>';
  h+='<p class="intro">'+v.intro+'</p><div class="prose">';
  var toc='<h4>'+t("toc")+'</h4>';
  v.secs.forEach(function(s,i){h+='<h2 id="s'+i+'"><span class="sn">'+n2(i+1<10?"0"+(i+1):i+1)+'</span>'+esc(s[0])+'</h2><p>'+s[1]+'</p>';toc+='<a href="#s'+i+'">'+esc(s[0])+'</a>'});
  h+='</div>';
  if(v.ex){h+='<div class="ex"><div class="ex-h"><span>'+esc(v.ex.t)+'</span>'+(v.ex.c?'<button class="cp" type="button">'+t("copy")+'</button>':'')+'</div>'+(v.ex.c?'<pre><code>'+esc(v.ex.c)+'</code></pre>':'')+(v.ex.n?'<p>'+v.ex.n+'</p>':'')+'</div>'}
  if(v.tips){h+='<div class="tips" id="tips"><h3>'+t("tips")+'</h3><ul>'+v.tips.map(function(x){return'<li>'+x+'</li>'}).join("")+'</ul></div>';toc+='<a href="#tips">'+t("tips")+'</a>'}
  if(v.quiz){h+='<div class="quiz" id="quiz"><span class="qk">'+t("quiz")+'</span><h3>'+esc(v.quiz[0])+'</h3>'+v.quiz[1].map(function(o,i){return'<button type="button" class="opt" data-i="'+i+'">'+esc(o)+'</button>'}).join("")+'<p class="expl hide"></p></div>'}
  h+='<div class="actions"><button type="button" class="mark" id="mark" aria-pressed="'+(!!done[l.id])+'">'+(done[l.id]?t("doneT"):t("mark"))+'</button></div>';
  var p=L[l.i-1],n=L[l.i+1];
  h+='<div class="pn">'+(p?'<a href="'+U(p.id)+'"><small>'+t("prev")+'</small><b>'+esc(V(p).title)+'</b></a>':'<span></span>')+(n?'<a class="nx" href="'+U(n.id)+'"><small>'+t("next")+'</small><b>'+esc(V(n).title)+'</b></a>':'<a class="nx" href="/"><small>'+t("finish")+'</small><b>'+t("back")+'</b></a>')+'</div>';
  h+=flinks()+'<footer class="ft">'+t("lessonFoot")+'</footer></article>';
  $("view").innerHTML=h;$("toc").innerHTML=toc;
  $("mark").onclick=function(){
    if(done[l.id])delete done[l.id];else done[l.id]=1;save();
    this.setAttribute("aria-pressed",!!done[l.id]);this.textContent=done[l.id]?t("doneT"):t("mark");side(l);
  };
  var q=$("quiz");
  if(q)q.onclick=function(e){
    var b=e.target.closest(".opt");if(!b||q.dataset.done)return;
    q.dataset.done=1;var i=+b.dataset.i;
    q.querySelectorAll(".opt").forEach(function(o,k){o.disabled=true;if(k===v.quiz[2])o.classList.add("ok");else if(k===i)o.classList.add("no")});
    var ex=q.querySelector(".expl");ex.textContent=(i===v.quiz[2]?t("ok"):t("no"))+v.quiz[3];ex.classList.remove("hide");
  };
  var cp=document.querySelector(".cp");
  if(cp)cp.onclick=function(){try{navigator.clipboard.writeText(v.ex.c).then(function(){cp.textContent=t("copied")},function(){cp.textContent=t("sel")})}catch(e){cp.textContent=t("sel")}setTimeout(function(){cp.textContent=t("copy")},1600)};
  var plain=String(v.intro).replace(/<[^>]+>/g,"");
  setMeta(v.title+t("titleSuffix"),plain.length>155?plain.slice(0,152)+"…":plain,SITE+"/");
}

var rp=document.getElementById("rp");
window.addEventListener("scroll",function(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;if(rp)rp.style.width=(m>0?h.scrollTop/m*100:0)+"%"},{passive:true});
/* router */
function route(keepScroll){
  if(curPath()==="/"&&/^#(s\d+|tips|quiz|curriculum)$/.test(location.hash)){var el0=$(location.hash.slice(1));if(el0){el0.scrollIntoView();return}}
  var id=curId();
  document.body.classList.remove("menu");
  var l=byId[id],ispage=!!(window.PG&&window.PG.en[id]);
  if(ispage){current=null;page(id);side(null)}
  else if(l&&curPath()==="/"){current=l;lesson(l);side(l)}
  else if(curPath()==="/"){current=null;home();side(null)}
  else{current=null;nf();side(null)}
  if(location.hash&&/^#(s\d+|tips|quiz|curriculum)$/.test(location.hash)){var el=$(location.hash.slice(1));if(el){el.scrollIntoView();return}}
  if(keepScroll!==true)window.scrollTo(0,0);
  var on=document.querySelector(".ls a.on");if(on&&on.scrollIntoView)on.scrollIntoView({block:"nearest"});
}
function nf(){
  document.body.classList.remove("ishome");
  $("view").innerHTML='<article class="lesson page"><div class="prose"><h1>'+(lang==="bn"?"পেজটি পাওয়া যায়নি":"Page not found")+'</h1><p><a href="/">'+t("home")+'</a></p></div></article>';$("toc").innerHTML="";
  setMeta(lang==="bn"?"পেজটি পাওয়া যায়নি":"Page not found","",SITE+"/");
}
function setLang(x){
  lang=x;try{localStorage.setItem("seocourse-lang",x)}catch(e){}
  chrome();route(true);
}
document.addEventListener("click",function(e){
  if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;
  var h=a.getAttribute("href");if(!h||h.charAt(0)!=="/"||h.slice(0,2)==="//")return;
  if(h.charAt(1)==="#"&&curPath()==="/")return; /* same page: let the hash change handle it */
  e.preventDefault();history.pushState(null,"",h);route();
});
window.addEventListener("popstate",function(){route()});
window.addEventListener("hashchange",function(){route()});
var st=document.getElementById("lessons-static");if(st)st.parentNode.removeChild(st);
$("lEn").addEventListener("click",function(){setLang("en")});
$("lBn").addEventListener("click",function(){setLang("bn")});
chrome();route();
})();
