/* ===== Chapter 3: Advanced SEO additions ===== */
addL("c3","semantic-seo-and-eeat",{id:"algorithm-history",title:"Algorithm History and Update Literacy",time:9,
intro:`Google changes constantly. Knowing the history shows you why today's rules exist, and a calm method for reading new updates stops you from panicking at every ranking move.`,
secs:[
["A short timeline",`<b>2011 Panda</b> targeted thin, low-quality content. <b>2012 Penguin</b> targeted manipulative links. <b>2013 Hummingbird</b> improved understanding of whole queries. <b>2015</b> brought mobile-friendly ranking and <b>RankBrain</b>. <b>2018 Medic</b> shifted health and finance results toward trust. <b>2019 BERT</b> improved language understanding. <b>2021</b> introduced the page experience system. <b>2022</b> brought the helpful content system, which joined core ranking in 2024.`],
["Recent years",`In <b>March 2024</b> Google launched a major core update with three spam policies: scaled content abuse, expired domain abuse and site reputation abuse, and made Interaction to Next Paint a Core Web Vital. In <b>2025 and 2026</b> core updates continued, and in March 2026 a very fast spam update was followed by a broad core update. Google also trimmed several rich result types from the results page.`],
["Types of update",`<b>Core updates</b> re-evaluate how Google assesses content overall. <b>Spam updates</b> improve detection of policy-breaking tactics. <b>Product reviews, Discover and other targeted updates</b> change specific features. Google lists them on the Search Status Dashboard.`],
["How to respond to a drop",`Do not change things in the first days of a rollout. Wait until it finishes, compare Search Console data before and after, find which pages and queries changed, and check intent and quality against better results. Core updates do not penalize a single mistake; improvement often shows after later updates.`],
["Keep a change log",`Record your site changes, publishing dates and Google update dates in one timeline. When traffic moves, you can see whether the cause was your change, an update or seasonality.`],
["Sources to follow",`Google Search Central blog, the Search Status Dashboard and trusted industry news sites. Prefer Google's own statements, and treat tool volatility charts as hints.`]
],
tips:[`Wait for the rollout to finish before acting.`,`Compare before and after in Search Console.`,`Keep your own change log.`],
quiz:["When should you judge impact of a core update?",["After the rollout is complete","In the first hour","Before it starts","Never"],0,"Rankings move during the rollout, so wait until it is done and compare data."]});

addL("c3","advanced-technical-seo",{id:"google-search-console-mastery",title:"Google Search Console Mastery",time:10,
intro:`Search Console is Google's own report on your site. Most people only open the Performance report. Learning every report turns it into your best diagnostic tool.`,
secs:[
["Performance and Insights",`The <b>Performance</b> report shows clicks, impressions, click-through rate and average position by query, page, country and device. Use filters and comparisons, such as the last three months against the previous period. The simpler <b>Insights</b> report gives a quick overview of trends and top content.`],
["Page indexing and URL Inspection",`The <b>Page indexing</b> report lists indexed pages and the reasons pages are not indexed, such as 'Crawled, currently not indexed', 'Duplicate without user-selected canonical' or 'Blocked by robots.txt'. <b>URL Inspection</b> shows how Google sees a single URL, the rendered HTML and the canonical it chose, and lets you request indexing.`],
["Sitemaps, Removals and Change of Address",`The <b>Sitemaps</b> report shows submitted sitemaps and errors. <b>Removals</b> temporarily hides URLs from results. The <b>Change of Address</b> tool helps when you move a whole domain.`],
["Experience and enhancement reports",`<b>Core Web Vitals</b> and <b>HTTPS</b> reports show page experience at scale. Rich result reports show structured data errors for supported types. Not every type is reported, and Google retires some over time.`],
["Links report",`The <b>Links</b> report shows which sites link to you, the most linked pages, the anchor text and your internal links. Use it to check internal link balance and discover who mentions you.`],
["Crawl Stats",`Open Settings and then Crawl stats. It shows Googlebot requests, response codes, file types, average response time and host problems over the last 90 days. It matters most for large sites, and for spotting server errors and slow responses.`],
["Safety reports and alerts",`<b>Manual actions</b> and <b>Security issues</b> must be empty. Add the right people as users so email alerts are not missed.`]
],
tips:[`Learn each report's question: what does it answer?`,`Crawl Stats is hidden under Settings.`,`Average position is an average, not a fixed rank.`],
quiz:["Where do you find the Crawl Stats report?",["Settings","Performance","Sitemaps","Links"],0,"Crawl stats sits under Settings in Search Console."]});

addL("c3","google-search-console-mastery",{id:"site-architecture",title:"Site Architecture and Internal Link Flow",time:9,
intro:`Architecture is how pages are organized and linked. A clear structure helps people navigate and helps Google find, understand and prioritize your pages.`,
secs:[
["Plan the hierarchy",`Home, then main categories, then subcategories, then detail pages. Design it around how people think about the topic. Google says there is no ideal number of clicks, yet pages closer to the home page usually get more attention, and very deep pages are often discovered late.`],
["Hubs and clusters",`A <b>hub page</b> summarizes a topic and links to detailed pages, which link back. This builds clear topic groups and is the technical side of topic clusters. 'Silo' is a practical word for strict topic groups; it organizes the site but is not a ranking trick.`],
["Find orphan pages",`An <b>orphan page</b> has no internal links, so crawlers and visitors may never reach it. Compare a crawl with your sitemap and Search Console to find them, then link to the useful ones or remove the rest.`],
["Navigation and breadcrumbs",`Keep the main menu short and meaningful. Use descriptive link text. Add breadcrumbs for hierarchy. Footer links should help users, not stuff keywords.`],
["Internal link audits",`With a crawler, list pages with few internal links, broken links, redirect links and links with vague anchors. Link from strong, relevant pages to pages you want to grow.`],
["Pagination and infinite scroll",`Give paginated or scrolling lists real links (<code>a href</code>) to each page so Google can reach all items. Avoid relying on scroll events or buttons that do not use links.`],
["E-commerce and large sites",`Keep important categories within a few levels, control faceted filters and keep out-of-stock pages useful or redirected. Consider an HTML sitemap for users on large sites.`]
],
tips:[`Design for people first.`,`Find and fix orphan pages.`,`Use real links for pagination.`],
quiz:["What is an orphan page?",["A page with no internal links to it","A page with too many links","A page with no images","A page on another domain"],0,"Without internal links, crawlers may not discover the page."]});

addL("c3","site-architecture",{id:"rendering-and-frameworks",title:"Rendering Strategies and JavaScript Frameworks",time:10,
intro:`Modern sites often use JavaScript frameworks. How the page is rendered decides whether search engines and AI crawlers can see your content quickly and reliably.`,
secs:[
["Four rendering approaches",`<b>Client-side rendering</b> builds the page in the browser. <b>Server-side rendering</b> builds HTML on the server for each request. <b>Static generation</b> builds pages ahead of time. <b>Incremental or hybrid rendering</b> mixes them. Google recommends server-side rendering, static rendering or hydration over the old 'dynamic rendering' workaround.`],
["What Google does",`Googlebot fetches the HTML, queues the page for rendering with a recent version of Chromium, then indexes the rendered result. Rendering can be delayed, and other crawlers, including many AI crawlers, may not run JavaScript at all, so key content in the first HTML is safer.`],
["Common JavaScript problems",`Links built with click handlers instead of <code>a href</code>. URLs that only change after a <code>#</code>. Titles and meta tags added late. Content that loads only after a scroll or click. Blocked JavaScript or CSS files. Single-page apps that show a soft 404 instead of a real error.`],
["Popular frameworks",`<b>Next.js</b> (React), <b>Nuxt</b> (Vue), <b>Astro</b> and others support server-side rendering or static output. Pick one that gives each route a real URL, unique title and meta description in the HTML.`],
["How to test",`Use URL Inspection to view the rendered HTML, compare 'View page source' with 'Inspect', and turn JavaScript off to see what remains. Crawl with a tool that renders JavaScript.`],
["Performance and lazy loading",`Lazy-load images below the fold, but not the main hero image. Split large scripts and watch Interaction to Next Paint.`]
],
tips:[`Put key content in the first HTML.`,`Use real links and real URLs.`,`Test with URL Inspection.`],
quiz:["What does Google recommend instead of dynamic rendering?",["Server-side rendering, static rendering or hydration","Blocking JavaScript","Using only images","Using iframes"],0,"Dynamic rendering is a workaround, not a recommended long-term solution."]});

addL("c3","rendering-and-frameworks",{id:"http-server-security",title:"HTTP, Server and Security Essentials",time:9,
intro:`Search visibility depends on a healthy server. Status codes, speed, security and clean staging practices protect your rankings from silent technical failures.`,
secs:[
["Status codes in depth",`<b>301</b> and <b>308</b> are permanent redirects, <b>302</b> and <b>307</b> are temporary. <b>404</b> and <b>410</b> signal a missing page. <b>5xx</b> errors mean server trouble. For planned downtime use <b>503</b> with a <code>Retry-After</code> header, which tells crawlers to come back. Long periods of errors can lead Google to drop pages.`],
["Redirect hygiene",`Avoid redirect chains and loops, update internal links to the final URL and keep redirects for as long as the old URLs still receive links or traffic.`],
["Speed at the server",`Time to First Byte (TTFB) measures how fast the server starts to answer. Improve it with good hosting, caching, a content delivery network, efficient database queries and current software. Modern protocols such as HTTP/2 help load many files efficiently.`],
["Security basics",`Use HTTPS everywhere and redirect HTTP to it. HTTP Strict Transport Security (HSTS) tells browsers to always use HTTPS. Keep software updated, use strong passwords and two-step login, and back up regularly. Hacked sites lose trust and traffic quickly.`],
["Staging and development sites",`Protect staging sites with a password. Relying only on noindex is risky; accidentally copying a noindex tag to the live site can remove pages from Google. Check robots and meta tags after every release.`],
["Verify Googlebot and control crawl rate",`Anyone can fake a user agent. Verify Googlebot with a reverse DNS lookup or Google's published IP ranges. Google ignores the <code>crawl-delay</code> rule in robots.txt; a server that is overloaded should return 503 or 429 instead.`]
],
ex:{t:"Example: maintenance response",c:`HTTP/1.1 503 Service Unavailable
Retry-After: 3600`,n:`This tells crawlers the outage is temporary.`},
tips:[`Use 503 for planned downtime.`,`Check noindex after every release.`,`Verify Googlebot, never trust the user agent alone.`],
quiz:["Which status fits planned maintenance?",["503 with Retry-After","404","301","200"],0,"503 signals a temporary outage and lets crawlers retry later."]});

addL("c3","structured-data",{id:"schema-cookbook",title:"Schema Cookbook: Types That Matter",time:10,
intro:`Structured data comes in many types. This lesson explains the most useful ones, what each describes, and how Google's support keeps changing.`,
secs:[
["Always useful",`<b>Organization</b> (name, logo, links to official profiles with <code>sameAs</code>), <b>WebSite</b> (site name), <b>BreadcrumbList</b> (page position) and <b>Person</b> for authors. They help Google understand who is behind a site.`],
["Content types",`<b>Article</b> or <b>BlogPosting</b> with headline, dates, author and image. <b>VideoObject</b> for videos. <b>Event</b> for dated events. <b>Recipe</b> for recipes. <b>JobPosting</b> for jobs. <b>ProfilePage</b> for author pages.`],
["Commerce and local",`<b>Product</b> with price, availability and reviews. <b>Review</b> and <b>AggregateRating</b> only for real, visible reviews. <b>LocalBusiness</b> and its subtypes such as <b>Restaurant</b> or <b>TaxiService</b> with address, hours and phone. <b>OfferCatalog</b> and <b>Service</b> can describe what you sell.`],
["Support changes over time",`Google removed HowTo rich results in 2023 and FAQ rich results in 2026, and in 2025 phased out types such as Course Info, Claim Review, Estimated Salary, Learning Video, Special Announcement and Vehicle Listing. Markup can still help other systems understand the page, but plan with the current Search Gallery, not an old blog post.`],
["Quality rules",`Mark up only what users can see. Do not add fake reviews or ratings. Keep dates, prices and availability accurate. Violating these rules can trigger a manual action for structured data.`],
["Validate and maintain",`Test with the Rich Results Test and the Schema Markup Validator, and monitor Search Console. Generate markup from your CMS data so it stays accurate.`]
],
ex:{t:"Example: BreadcrumbList",c:`{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
{"@type":"ListItem","position":1,"name":"Home","item":"https://example.com/"},
{"@type":"ListItem","position":2,"name":"SEO Course","item":"https://example.com/seo-course/"}]}`,n:`Place this JSON inside a script tag of type application/ld+json.`},
tips:[`Markup must match what users see.`,`Check Search Gallery for current support.`,`Never fake reviews.`],
quiz:["What is required for review markup?",["Real reviews visible on the page","Any star rating","Hidden text","Competitor reviews"],0,"Fake or invisible reviews break structured data rules."]});

addL("c3","scale-and-commerce",{id:"international-seo-strategy",title:"International SEO Strategy",time:9,
intro:`Reaching people in other countries or languages needs more than translation. You must choose a structure, signal the target correctly and localize the content.`,
secs:[
["Language versus country",`Decide if you target a <b>language</b> (for example English for everyone) or a <b>country</b> (for example Bangladesh). Different countries speaking the same language may need different currency, spelling and examples.`],
["URL structures",`<b>ccTLD</b> (<code>example.bd</code>) is a strong country signal but costs more to run. <b>Subdirectory</b> (<code>example.com/bn/</code>) is simple and shares site strength. <b>Subdomain</b> (<code>bn.example.com</code>) is flexible but is treated more separately. Most small and medium sites do well with subdirectories.`],
["Hreflang done right",`Use <code>hreflang</code> annotations so every version points to all others, including itself, with a fallback <code>x-default</code>. Use correct language and region codes. Errors, such as missing return links, make Google ignore the set.`],
["Translate and localize",`Machine translation published without human review is treated as a spam risk. Localize currency, dates, units, examples, payment methods and legal notes. Research keywords in each language, because direct translations are often not what people type.`],
["Targeting signals",`Google's old Search Console country-targeting setting was retired. Rely on hreflang, a ccTLD or clear local signals such as addresses, phone numbers, currency and local links.`],
["Do not redirect by location",`Automatically redirecting users by IP can block crawlers and annoy people. Offer a visible language switcher and suggest a version instead of forcing it.`]
],
tips:[`Pick language or country targeting first.`,`Subdirectories are a safe default.`,`Human-review translations.`],
quiz:["What is a safe default URL structure for most small sites?",["Subdirectories","A new domain per page","Hash fragments","Session IDs"],0,"Subdirectories are simple and share the main site's strength."]});

addL("c3","recovery-and-operations",{id:"spam-policies-in-depth",title:"Spam Policies in Depth",time:8,
intro:`The basic ethics lesson introduced spam. Here are the specific policies Google lists, so you can recognise them in your own work and in a client's past work.`,
secs:[
["On-page spam",`<b>Cloaking</b> shows different content to crawlers and users. <b>Hidden text and links</b> show text only to search engines. <b>Keyword stuffing</b> repeats words unnaturally. <b>Doorway pages</b> are many near-identical pages that funnel people to one destination. <b>Sneaky redirects</b> send users somewhere unexpected.`],
["Content spam",`<b>Scaled content abuse</b> means many pages made mainly to manipulate rankings, whether by people, automation or AI. <b>Scraped content</b> copies others with little added value. <b>Thin affiliate pages</b> reuse product descriptions with nothing original. <b>Automatically translated text without review</b> can also count.`],
["Link spam",`Buying or selling links that pass ranking value, excessive link exchanges, automated link creation, and large-scale guest posting for links. Use sponsored or nofollow attributes where money is involved.`],
["Reputation and domain abuse",`<b>Expired domain abuse</b> buys an old domain to host low-value content and borrow its reputation. <b>Site reputation abuse</b>, sometimes called parasite SEO, hosts third-party content on a trusted site mainly to exploit its ranking signals, often with little oversight. Having third-party or freelance content alone is not a violation. Google began enforcing this policy in May 2024.`],
["Other policies",`User-generated spam in comments and forums, malware and deceptive behaviors, misleading functionality and scams are also covered. Moderate user content and keep software clean.`],
["Reports and recovery",`Manual actions show in Search Console. Fix the issue, document the changes and submit a reconsideration request. Algorithmic demotions have no request button; improve the site and wait for the next update.`]
],
tips:[`Learn the exact policy names.`,`Third-party content is fine when it is genuine and supervised.`,`Moderate user-generated content.`],
quiz:["What is expired domain abuse?",["Buying an old domain to host low-value content using its reputation","Renewing your own domain","Moving to a new domain with notice","Using a country domain"],0,"The aim is to borrow the old domain's reputation, not to serve users."]});
