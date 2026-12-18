COURSE.push({
id:"c2",num:"2",title:"Intermediate SEO",desc:"The full working toolkit of a competent SEO specialist.",
lessons:[
{id:"research-and-strategy",title:"Niche, Keyword and Competitor Research",time:9,
intro:`Good SEO starts with choosing the right topic and the right fights. Research tells you where you can win before you spend time writing.`,
secs:[
["Choosing a niche",`A niche is your topic area. Choose one where you have knowledge or access to experts, where people have real needs and where money can be earned (services, affiliate products, ads or leads). Validate demand by checking search volume, Google Trends and how many sites already serve the topic well.`],
["Business models",`Common models are: a <b>service</b> site (you sell your work), a <b>blog</b> (ads and sponsorships), an <b>affiliate</b> site (you earn commission on referred sales) and an <b>e-commerce</b> store. Your model decides which keywords matter, such as commercial and transactional intent.`],
["Clustering and mapping",`Group keywords that mean the same thing into a <b>cluster</b>, then map each cluster to one page. If several keywords show the same results on Google, they belong on the same page.`],
["Keyword cannibalization",`Cannibalization happens when two of your pages compete for the same query, so neither ranks well. Fix it by merging pages, redirecting one to the other or giving each page a clearly different purpose.`],
["SERP and competitor analysis",`Search your keyword and study the top results. What type of page ranks (guide, list, product, tool)? How long and detailed is it? Which headings do they use? Then look for a <b>keyword gap</b>: terms your competitors rank for and you do not.`]
],
ex:{t:"Example: keyword to page map",c:`Page                          Primary keyword                       Cluster
/seo-course-bangladesh        seo course in bangladesh              seo training dhaka, learn seo bangla
/what-is-seo                  what is seo                           seo meaning, seo explained
/keyword-research-guide       how to do keyword research            keyword research steps, find keywords`,n:`One page per cluster. Never create two pages for the same intent.`},
tips:[`Validate demand before building.`,`One cluster, one page.`,`Study the results page: it shows what Google believes people want.`],
quiz:["What is keyword cannibalization?",["Two of your pages competing for the same query","A competitor copying your keywords","Using too many images","Buying backlinks"],0,"Competing pages split signals and confuse search engines about which one to rank."]},

{id:"on-page-in-depth",title:"On-Page SEO in Depth",time:8,
intro:`Basic on-page SEO gets you started. Depth means covering a topic completely and presenting it in ways that earn special results features.`,
secs:[
["Topical coverage and content briefs",`Before writing, create a brief: target keyword, search intent, questions to answer, headings, internal links and the page's single goal. A brief keeps writers focused on what the reader needs.`],
["Readability",`Use short sentences, short paragraphs, bullet lists and descriptive headings. Explain jargon. Readable pages keep visitors longer and are easier for search engines and AI systems to understand.`],
["Featured snippet formatting",`Featured snippets answer a question at the top of results. To compete, place a clear 40 to 60 word answer directly under a question heading, or use a numbered list for steps and a table for comparisons.`],
["Internal linking strategy",`Link from strong pages to important pages with descriptive anchor text. Group related pages in clusters that link to each other. Avoid vague anchors like 'click here'.`],
["Schema markup basics",`Schema (structured data) is code that labels what a page is, such as an article, product or local business. It helps search engines understand content and can enable rich results. The Advanced chapter covers it in depth.`]
],
ex:{t:"Example: a snippet-ready answer",c:`<h2>What is keyword cannibalization?</h2>
<p>Keyword cannibalization happens when two or more pages on the same site
target the same search query, so they compete with each other and neither
ranks as well as one strong page would.</p>`,n:`A direct answer right under the question heading is easy for search engines to lift.`},
tips:[`Write a brief before every article.`,`Answer the question first, then explain.`,`Use descriptive anchor text.`],
quiz:["Where should a direct answer for a featured snippet go?",["At the end of the page","Right under the question heading","Only in the meta description","In an image"],1,"A concise answer immediately after the question heading is easiest to extract."]},

{id:"content-strategy",title:"Content Strategy",time:7,
intro:`Content is what search engines index and people read. A strategy decides what to publish, in what order, and how to keep it fresh.`,
secs:[
["Topic clusters and pillar pages",`A <b>pillar page</b> covers a broad topic (for example 'SEO for beginners'). Several <b>cluster pages</b> go deep on subtopics (keyword research, on-page SEO) and link to and from the pillar. This shows depth and helps visitors explore.`],
["Editorial calendar",`Plan what to publish and when, who writes it and which keyword it targets. Consistency matters more than volume.`],
["Refresh and prune",`Update old pages with new facts, better examples and fixed links. Merge or remove thin pages that nobody reads and that match no search need. Refreshing winners is often faster than writing new pages.`],
["Repurposing",`Turn one strong article into a video, a short social post, a checklist and an email. This extends reach without new research.`]
],
tips:[`Build clusters, not random posts.`,`Refresh content that already ranks.`,`Delete or merge thin pages.`],
quiz:["What links to and from a pillar page?",["Cluster pages on subtopics","Random pages","Only external sites","Ads"],0,"Cluster pages go deep on subtopics and connect with the pillar to show topical depth."]},

{id:"technical-seo",title:"Technical SEO",time:12,
intro:`Technical SEO makes sure search engines can find, crawl, render and index your pages. The best content cannot rank if the site is broken behind the scenes.`,
secs:[
["Crawl and index diagnosis",`In Google Search Console, use the Pages report to see which URLs are indexed and why others are not. The URL Inspection tool shows how Google sees a single page. Fix 'Crawled, currently not indexed' by improving content quality and internal links, and fix 'Blocked' pages by checking robots rules and noindex tags.`],
["Status codes and redirects",`<b>200</b> means OK. <b>301</b> is a permanent redirect and passes signals to the new URL. <b>302</b> is temporary. <b>404</b> means not found. <b>410</b> means gone. <b>500</b> is a server error. Use 301 when you move a page permanently.`],
["Canonical tags and duplicates",`When similar content exists at several URLs, a <code>rel="canonical"</code> tag tells search engines which one is the main version. Duplicate content is common with URL parameters, www and non-www versions and printer pages.`],
["Pagination, sitemaps and robots",`Make paginated pages crawlable with normal links. Keep sitemaps clean, listing only indexable, canonical URLs. Do not block CSS or JavaScript files that Google needs to render the page.`],
["Core Web Vitals",`Google measures real user experience with three metrics: <b>Largest Contentful Paint</b> (loading, good is 2.5 seconds or less), <b>Interaction to Next Paint</b> (responsiveness, good is 200 milliseconds or less) and <b>Cumulative Layout Shift</b> (visual stability, good is 0.1 or less). Compress images, reduce heavy scripts, use caching and reserve space for images.`],
["Images and mobile-first indexing",`Use modern formats such as WebP, set width and height, and lazy-load images below the fold. Google indexes the mobile version first, so mobile pages must contain the same important content and links as desktop.`]
],
ex:{t:"Example: canonical and redirect",c:`<!-- In the <head> of a duplicate or parameter URL -->
<link rel="canonical" href="https://www.example.com/seo-course/">

# Apache .htaccess permanent redirect
Redirect 301 /old-seo-page https://www.example.com/seo-course/`,n:`Always redirect old URLs to the closest matching new page, not to the homepage.`},
tips:[`Check indexing in Search Console regularly.`,`Use 301 for permanent moves.`,`Pass Core Web Vitals on mobile.`],
quiz:["Which status code marks a permanent redirect?",["200","301","404","500"],1,"301 tells browsers and search engines that the page has moved for good."]},

{id:"off-page-seo",title:"Off-Page SEO and Link Building",time:9,
intro:`Search engines treat links from other websites as a signal of trust and relevance. Off-page SEO is about earning those signals the right way.`,
secs:[
["What backlinks are",`A <b>backlink</b> is a link from another site to yours. Quality matters more than quantity: one link from a respected, relevant site is worth more than hundreds from low-quality pages.`],
["Link earning versus link building",`The best links are <b>earned</b> because your content is useful: original research, free tools, strong guides and expert opinions. <b>Building</b> means actively asking for links through outreach.`],
["Safe tactics",`<b>Guest posting</b> on relevant sites for real audiences, <b>broken link building</b> (suggesting your page to replace a dead link), <b>resource pages</b> that list helpful sites, and <b>digital PR</b> (newsworthy stories that journalists cover). Unlinked brand mentions can be turned into links with a polite request.`],
["Toxic links and disavow",`Links bought, exchanged at scale or placed on spam sites violate Google's spam policies. Google mostly ignores spammy links, so the disavow tool is for rare serious cases only. Focus on earning good links instead.`],
["Why legacy tactics fail",`Directory submission, social bookmarking, blog comment links, classified posting and mass article or press release submission were once popular. Today they give little or no value and can look manipulative. Use them only for genuine business visibility, never as a ranking plan.`]
],
tips:[`Quality beats quantity.`,`Create content worth linking to.`,`Never buy links or run link schemes.`],
quiz:["Which approach is the safest way to get links?",["Buying 1000 links","Publishing original research others cite","Commenting on many blogs","Using link exchange networks"],1,"Useful, original resources earn links naturally and keep you within the guidelines."]},

{id:"local-seo",title:"Local SEO",time:9,
intro:`Local SEO helps businesses appear when people search for services near them. For shops, clinics, restaurants, taxis and coaching centers, it often brings the most customers.`,
secs:[
["Google Business Profile",`Create and verify your <b>Google Business Profile</b>. Choose the right primary category, add accurate hours, services, photos and a description. Keep information current.`],
["Name, address and phone consistency",`Use the same business name, address and phone number everywhere online. Inconsistent details confuse search engines and customers.`],
["Citations and reviews",`A <b>citation</b> is a mention of your business details on another site or directory. <b>Reviews</b> influence both rankings and trust. Ask real customers for reviews and reply to all of them, including the negative ones.`],
["Map pack ranking",`Google's local results (the map pack) consider relevance, distance and prominence. You cannot change distance, but you can improve relevance (categories, services) and prominence (reviews, links, mentions).`],
["Service-area businesses and local pages",`If you travel to customers, set your service areas. For several locations, build a unique page for each with real local details, not copied text.`],
["Bing Places",`Add your business to Bing Places as well. It is free and feeds Bing and other services.`]
],
tips:[`Verify and complete your Google Business Profile.`,`Keep name, address and phone identical everywhere.`,`Earn real reviews.`],
quiz:["Which is a local ranking factor you can improve?",["Searcher's exact distance","Review quality and quantity","The searcher's phone model","Number of social followers only"],1,"Reviews help prominence and trust. Distance depends on the searcher's location."]},

{id:"platforms-and-delivery",title:"Platforms, Audits and Reporting",time:9,
intro:`Knowing the theory is not enough. You must apply it on real platforms, audit sites and explain results clearly to clients or your boss.`,
secs:[
["WordPress SEO",`WordPress with Yoast SEO or Rank Math handles titles, descriptions, sitemaps and schema. Check permalink settings, avoid heavy themes and keep plugins updated.`],
["Other platforms",`<b>Shopify</b> and <b>WooCommerce</b> need careful product page and category optimization. <b>Wix</b> and <b>Webflow</b> offer built-in SEO settings but fewer technical controls. Learn each platform's limits.`],
["Running an SEO audit",`An audit has four parts: <b>crawl</b> the site with a tool, <b>check indexing</b> in Search Console, <b>review content</b> and intent match, and <b>check links</b> and speed. Finish with a prioritized list: fix high-impact, low-effort items first.`],
["Reporting",`Use Google Looker Studio to build a clear dashboard from Search Console and Google Analytics. Report what matters to the business: organic visitors, leads or sales, top pages and next steps. Avoid dumping numbers without explanation.`],
["Algorithm updates",`Google changes its systems constantly, with larger core updates several times a year. If traffic drops, compare dates with known updates, check for technical issues and review content quality before making changes.`]
],
ex:{t:"Example: audit priority list",c:`Priority  Issue                                   Effort   Impact
High      Key service pages not indexed           Low      High
High      Mobile LCP is 4.8 seconds                Medium   High
Medium    Duplicate titles on 40 pages            Low      Medium
Low       Missing alt text on blog images         Medium   Low`,n:`A prioritized plan is far more useful than a 100-page list of problems.`},
tips:[`Use one SEO plugin on WordPress.`,`Prioritize audit findings by impact and effort.`,`Report business results, not only rankings.`],
quiz:["What should an audit end with?",["A list of every minor issue","A prioritized action list","A guaranteed ranking promise","Only screenshots"],1,"Clients and teams need to know what to fix first and why."]}
]});
