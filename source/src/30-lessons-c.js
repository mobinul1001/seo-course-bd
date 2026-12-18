COURSE.push({
id:"c3",num:"3",title:"Advanced SEO",desc:"Technical, semantic, scale and data skills that most courses skip.",
lessons:[
{id:"semantic-seo-and-eeat",title:"Semantic SEO, Entities and E-E-A-T",time:10,
intro:`Modern search engines understand meaning, not just words. Semantic SEO means helping them understand who and what your content is about, and why you can be trusted.`,
secs:[
["Entities and the knowledge graph",`An <b>entity</b> is a clearly defined thing: a person, company, place, product or idea. Google's <b>Knowledge Graph</b> stores entities and the relationships between them. Make your brand and topics clear: consistent names, an About page, links to official profiles and clear descriptions.`],
["Topical maps and topical authority",`A <b>topical map</b> is a plan of all the subtopics, questions and page types needed to cover a subject. <b>Topical authority</b> is the idea that a site covering a topic completely and accurately becomes a trusted source for it. It is a practical concept, not an official Google metric.`],
["Search intent modeling",`Group queries by what the searcher needs at each stage: learn, compare, decide, act. Plan a page type for each stage so the whole journey is covered.`],
["E-E-A-T",`Google's quality guidelines talk about <b>Experience, Expertise, Authoritativeness and Trustworthiness</b>. Trust is the most important. Show real experience (photos, tests, case studies), name real authors with credentials, cite sources and be transparent about who runs the site.`],
["Your Money or Your Life topics",`Topics that can affect health, finances, safety or major life decisions need extra care. Use qualified authors or reviewers, cite reliable sources and keep content accurate and up to date.`]
],
tips:[`Define your entities clearly and consistently.`,`Cover a topic completely, then go deeper.`,`Trust is the core of E-E-A-T.`],
quiz:["What is an entity in SEO?",["A keyword with high volume","A clearly defined person, place, thing or idea","A backlink","A type of redirect"],1,"Search engines connect entities and their relationships to understand meaning."]},

{id:"advanced-technical-seo",title:"Advanced Technical SEO",time:13,
intro:`On large or complex sites, small technical choices decide whether thousands of pages get indexed. This lesson covers the topics most beginner courses never reach.`,
secs:[
["Crawl budget",`Crawl budget is how many URLs a search engine will crawl on your site in a period. It matters mainly for very large or frequently changing sites. Save it by removing duplicate and low-value URLs, fixing redirect chains and keeping the server fast.`],
["Server log file analysis",`Your server records every request, including those from Googlebot. Analyzing these logs shows which pages bots visit, how often, what errors they meet and where crawl effort is wasted on useless URLs.`],
["JavaScript SEO and rendering",`Google can render JavaScript, but rendering can be delayed and fragile. Put critical content and links in the initial HTML where possible, using server-side rendering or pre-rendering for important pages. Use normal <code>&lt;a href&gt;</code> links so crawlers can follow them.`],
["Faceted navigation and parameters",`Filters on online shops (colour, size, price) can create millions of near-duplicate URLs. Control them with canonical tags, selective noindex, clean internal linking and robots rules for useless combinations.`],
["Site migrations",`When you change domain, platform or structure, map every old URL to its new URL with 301 redirects, keep content equivalent, update internal links and the sitemap, and monitor Search Console closely for weeks.`],
["Hreflang and international structure",`For several languages or countries, <code>hreflang</code> annotations tell search engines which version to show to which audience. Each version must point to the others and to itself.`],
["CDN and caching",`A content delivery network serves files from servers near your visitors, improving speed. Good caching reduces server load and helps Core Web Vitals.`],
["Interaction to Next Paint",`Interaction to Next Paint (INP) replaced First Input Delay as a Core Web Vital in March 2024. It measures how quickly a page responds to clicks, taps and key presses. Reduce long JavaScript tasks to improve it.`]
],
ex:{t:"Example: hreflang tags",c:`<link rel="alternate" hreflang="en" href="https://example.com/en/">
<link rel="alternate" hreflang="bn" href="https://example.com/bn/">
<link rel="alternate" hreflang="x-default" href="https://example.com/">`,n:`Every language version must list all versions, including itself.`},
tips:[`Crawl budget matters most for big sites.`,`Logs show what bots really do.`,`Do not hide key content behind JavaScript.`],
quiz:["Which Core Web Vital replaced First Input Delay?",["Largest Contentful Paint","Interaction to Next Paint","Cumulative Layout Shift","Time to First Byte"],1,"Interaction to Next Paint became the responsiveness metric in March 2024."]},

{id:"structured-data",title:"Structured Data and Schema",time:8,
intro:`Structured data is code that tells search engines exactly what is on a page. It does not guarantee special results, but it removes guessing.`,
secs:[
["JSON-LD",`Google recommends the JSON-LD format. It lives in a script tag and uses the Schema.org vocabulary. Common types: <b>Organization</b>, <b>Article</b>, <b>Product</b>, <b>LocalBusiness</b>, <b>BreadcrumbList</b>, <b>VideoObject</b>. Google retires some rich result types over time, so always check the current Search Gallery before you plan markup.`],
["What it can and cannot do",`Valid markup can make a page eligible for rich results such as product ratings and prices. Eligibility is not a promise. Google keeps simplifying the results page: for example, FAQ rich results stopped appearing in Google Search in 2026, so FAQ markup no longer earns a visible result there. Clear question and answer content still helps readers and answer engines.`],
["Rules",`Markup must match visible content on the page. Do not mark up content users cannot see. Use accurate, complete properties.`],
["Validate and monitor",`Test markup with Google's Rich Results Test and the Schema Markup Validator. Watch the Enhancements reports in Search Console for errors after changes.`]
],
ex:{t:"Example: Organization markup",c:`<scr\ipt type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Example Academy",
  "url": "https://www.example.com/",
  "logo": "https://www.example.com/logo.png",
  "sameAs": ["https://www.facebook.com/exampleacademy"]
}
<\/script>`},
tips:[`Use JSON-LD.`,`Markup must match visible content.`,`Validate every time you change it.`],
quiz:["What must structured data match?",["Visible page content","Competitor pages","Your meta keywords","Your sitemap"],0,"Markup that describes things users cannot see can violate the guidelines."]},

{id:"scale-and-commerce",title:"E-commerce, Programmatic and Enterprise SEO",time:10,
intro:`Large sites and online shops need systems, not one-page tweaks. Here you learn how to scale SEO safely.`,
secs:[
["E-commerce pages",`Optimize category pages (they usually target the highest-volume keywords) and product pages (unique descriptions, clear price and availability, reviews, images, product schema). Avoid copying manufacturer text.`],
["Merchant feeds",`Google Merchant Center lets you submit product data so products can appear in free shopping listings and ads. Keep feed data identical to what is on the page.`],
["Marketplace listings",`On Amazon, Daraz and similar marketplaces, optimization means a clear title, accurate attributes, quality images, competitive price, fast delivery and good reviews, following each platform's own rules.`],
["Programmatic SEO",`Programmatic SEO generates many pages from structured data and a template, for example a page per city or product. It works only when each page has unique, genuinely useful information.`],
["Scaled content abuse",`Google's spam policy forbids producing large amounts of low-value content mainly to manipulate rankings, whether made by people, automation or AI. Quality thresholds and indexing controls protect you.`],
["Enterprise SEO",`In big organizations, SEO is a team sport. You need documentation, governance, release checks and clear priorities so developers, editors and designers can work together.`]
],
tips:[`Category pages are the e-commerce SEO engine.`,`Feed data must match page data.`,`Scale only what is genuinely useful.`],
quiz:["When does programmatic SEO work?",["When pages are copies with a changed word","When each page has unique, useful data","When it creates the most URLs","When it hides content"],1,"Templates are fine if each page truly helps the visitor with unique information."]},

{id:"media-and-channels",title:"Video, Image, Voice and Other Engines",time:9,
intro:`Search is bigger than a Google text box. People search on YouTube, in images, by voice, on Bing and inside social platforms.`,
secs:[
["YouTube and video SEO",`YouTube is a major search destination for many audiences. Use keyword-rich but honest titles, strong thumbnails, clear descriptions, chapters and captions. On your own site, add video structured data and a video sitemap.`],
["Image and podcast SEO",`Use descriptive file names, alt text, compressed modern formats and image sitemaps where helpful. For podcasts, publish transcripts and show notes.`],
["Google Discover and Google News",`Discover shows articles in a feed without a search. It favors fresh, high-quality content with strong images. Google News has publisher policies for news sites.`],
["App store optimization",`If you have a mobile app, optimize its title, description, keywords, screenshots and ratings in each app store.`],
["Voice and visual search",`Voice searches are often full questions. Clear answers and local information help. Google Lens searches by image, so clear product photos help.`],
["Bing, IndexNow and other engines",`Bing powers other services too. Register in Bing Webmaster Tools. IndexNow is an open protocol that lets you notify participating engines such as Bing when URLs change; Google does not currently use it. Also be aware of DuckDuckGo, Yandex and Baidu for specific markets.`],
["Search inside social platforms",`Many people search Reddit, TikTok and YouTube for real opinions. Being present and helpful in those communities can lead to brand discovery.`]
],
tips:[`Treat YouTube as a search engine.`,`Register in Bing Webmaster Tools.`,`Use real captions and transcripts.`],
quiz:["Which protocol notifies participating engines about changed URLs?",["IndexNow","robots.txt","hreflang","canonical"],0,"IndexNow is supported by Bing and some other engines. Google does not use it."]},

{id:"authority-at-scale",title:"Advanced Link Building and Digital PR",time:7,
intro:`At an advanced level, links come from reputation, data and relationships, not from submissions.`,
secs:[
["Data-led link assets",`Original surveys, datasets, calculators and free tools give journalists and bloggers something unique to cite.`],
["Digital PR",`Create a story with a clear angle, a spokesperson and data. Pitch it to reporters who cover that topic. Newsworthy campaigns earn high-quality links and brand mentions.`],
["Competitor backlink analysis",`Use a backlink tool to see which sites link to your competitors but not to you. Many of those sites would link to you if you provided something similar or better.`],
["Link risk management",`Audit your backlink profile for paid, hacked or irrelevant links. Never rely on one tactic. Keep records of outreach and agreements.`]
],
tips:[`Unique data earns links.`,`Pitch journalists a story, not a favor.`,`Audit your links regularly.`],
quiz:["What attracts links best?",["Copying a competitor","Original data or tools","Hidden text","Automated comments"],1,"Unique assets give others a reason to cite you."]},

{id:"data-and-automation",title:"Data, Experiments and Automation",time:11,
intro:`Advanced SEOs make decisions from data and automate repetitive work. You do not have to become a programmer, but you should be able to use data tools.`,
secs:[
["Search Console bulk export",`Search Console can export your data daily to BigQuery, Google's data warehouse, without the usual row limits. You can then query it with SQL to answer questions like 'which queries lost clicks last month?'.`],
["Attribution and business case",`Connect organic traffic to leads or sales in Google Analytics. Estimate return on investment: expected extra visits, conversion rate and value per conversion, compared with cost.`],
["SEO experiments",`Test changes on a group of similar pages while keeping a control group unchanged. Compare results over several weeks to see whether the change really helped, because SEO has many outside influences.`],
["Python and application programming interfaces",`Python can pull data from the Search Console and other services, merge it with crawl data and find cannibalization or internal link opportunities in seconds.`],
["Google Apps Script and no-code tools",`Apps Script automates Google Sheets. No-code tools can send alerts, collect rankings and schedule reports.`],
["Scheduled checks",`Automate weekly checks of robots.txt, sitemap status, redirects and key page titles so mistakes are caught quickly.`]
],
ex:{t:"Example: a BigQuery question",c:`SELECT query, SUM(clicks) AS clicks, SUM(impressions) AS impressions
FROM searchconsole.searchdata_url_impression
WHERE data_date BETWEEN '2026-11-01' AND '2026-11-30'
GROUP BY query
ORDER BY clicks DESC
LIMIT 20;`,n:`Table and dataset names depend on your own export setup. Check the Search Console documentation for the current schema.`},
tips:[`Data beats opinion.`,`Use control groups for experiments.`,`Automate checks you repeat every week.`],
quiz:["Why use a control group in an SEO experiment?",["To look professional","To separate your change from outside effects","To avoid using data","To speed up indexing"],1,"A control shows what would have happened without your change."]},

{id:"ai-in-workflows",title:"Using AI in Your SEO Workflow",time:7,
intro:`AI tools can speed up research and drafting, but they also create new risks. Use them as assistants, not as replacements for judgment.`,
secs:[
["Good uses",`AI can help cluster keywords, summarize competitor pages, suggest outlines, draft titles and descriptions, write scripts and explain data.`],
["Human review",`Always review for accuracy, add real experience and examples and rewrite so it sounds like a person who knows the subject. AI can invent facts, sources and statistics, so check every claim.`],
["Quality control",`Create a checklist: facts verified, original insight added, sources cited, no copied text, readable and useful. Publish fewer, better pages.`],
["Google's position on AI content",`Google says that using AI is not against the rules by itself. Content made mainly to manipulate rankings, whatever the method, can break the spam policies. What matters is whether the content is helpful.`]
],
tips:[`AI assists, you decide.`,`Verify every fact.`,`Do not mass-publish untested content.`],
quiz:["Does Google ban AI-generated content by itself?",["Yes, always","No, but content made to manipulate rankings can break policy","Only in Bangla","Only on blogs"],1,"The method is not the issue. Unhelpful, manipulative content is."]},

{id:"recovery-and-operations",title:"Penalties, Recovery and Team Operations",time:8,
intro:`Sooner or later a site loses traffic or gets hacked. Knowing the recovery process, and how to work with developers, protects clients and your own sites.`,
secs:[
["Manual actions",`If Search Console shows a manual action, read the description, fix every instance of the problem, then submit a reconsideration request explaining what you did.`],
["Spam and core updates",`After a core update, a drop does not always mean a penalty. Review whether competitors now answer the query better, then improve content quality and trust. Recovery can take months.`],
["Hacked sites",`Signs include strange pages, spammy redirects and security warnings. Take the site offline if needed, clean it, update everything, change passwords, and request a review in Search Console.`],
["Negative SEO",`Attacks with spam links are rare and mostly ignored by Google. Monitor your links and Search Console, and only act if something clearly harms the site.`],
["Working with developers",`Write tickets with a clear problem, the exact change, where to make it, acceptance criteria and how to verify it. Check results after each release.`]
],
ex:{t:"Example: a developer ticket",c:`Title: Add canonical tags to filtered product pages
Problem: Filter URLs (?color=red) are indexed as duplicates.
Change: Output rel="canonical" pointing to the unfiltered category URL.
Where: category.php template, head section.
Acceptance: View source on /laptops/?color=red shows canonical to /laptops/.
Verify: URL Inspection in Search Console after release.`},
tips:[`Fix the cause, not just the symptom.`,`Document every action.`,`Clear tickets get fixed faster.`],
quiz:["What is the first step for a manual action?",["Ignore it","Read the report and fix the cause","Buy links","Delete the site"],1,"Understand the exact issue, fix all instances, then request a review."]}
]});
