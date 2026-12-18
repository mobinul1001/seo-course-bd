function addL(cid,after,l){var ch=COURSE.filter(function(x){return x.id===cid})[0],i=0;ch.lessons.forEach(function(x,k){if(x.id===after)i=k});ch.lessons.splice(i+1,0,l)}

/* ===== Chapter 1: Basic SEO additions ===== */
addL("c1","what-is-seo",{id:"google-ranking-systems",title:"How Google Ranks Pages",time:8,
intro:`Google does not use one formula. It uses many automated systems that work together. Knowing the main ones helps you understand why some pages win and what Google's own documentation says you can influence.`,
secs:[
["Five broad factors",`Google describes ranking around five ideas: the <b>meaning</b> of the query, the <b>relevance</b> of a page, the <b>quality</b> of the content, the <b>usability</b> of the page, and <b>context</b> such as location and settings. The weight of each changes by query. A search for 'news today' values freshness more than a search for 'what is a domain name'.`],
["Core systems in Google's own guide",`Google's guide to ranking systems names <b>PageRank</b> and link analysis (how links pass importance), <b>RankBrain</b> and <b>neural matching</b> (connecting words to concepts), <b>BERT</b> (understanding word combinations), <b>passage ranking</b> (judging sections of a page), <b>deduplication</b>, <b>freshness</b>, <b>reliable information</b> systems, <b>site diversity</b> (limiting many results from one site) and <b>spam detection</b> (SpamBrain). Some systems apply only to special cases, such as crisis information or local news.`],
["Helpful content and quality",`The helpful content system was folded into Google's core ranking in 2024. The idea stays: reward content made for people and demote content made mainly to rank. Quality is judged across the whole site and at page level, which is why a few weak sections can drag down strong ones.`],
["What about click data?",`Testimony from the United States antitrust trial and a 2024 leak of internal documentation suggested that Google uses user interaction signals, often discussed under the name <b>Navboost</b>. Google has not published how such signals are weighted. Treat this as evidence that satisfying users matters, not as a recipe you can game.`],
["What you can actually influence",`You cannot control the systems, but you can supply what they look for: clear titles, answers that match intent, accurate and original content, trustworthy authorship, a fast mobile experience, and links earned from real mentions. Everything later in this course is a way to supply one of these.`]
],
tips:[`Ranking is many systems, not one formula.`,`Quality is judged across the whole site.`,`Treat leaked or tested claims as clues, not rules.`],
quiz:["Which system helps Google understand how combinations of words express meaning?",["BERT","Deduplication","Site diversity","Freshness"],0,"BERT is an AI system that helps interpret word combinations and intent."]});

addL("c1","rules-and-ethics",{id:"seo-myths",title:"SEO Myths and Misunderstandings",time:7,
intro:`SEO is full of confident claims that are old, unproven or simply wrong. Learning the common myths saves you months of wasted work and keeps you from repeating them to clients.`,
secs:[
["Myths about on-page elements",`<b>Meta keywords</b> are ignored by Google. There is no ideal <b>keyword density</b> percentage; write naturally and cover the topic. There is no magic <b>word count</b>; pages should be as long as the question needs. 'LSI keywords' are a myth too, since Google has said it does not use LSI. Use related terms because readers expect them, not to hit a list.`],
["Myths about authority and age",`<b>Domain Authority</b>, <b>Domain Rating</b> and similar scores are third-party estimates from tool vendors. Google does not use them. Google staff have also said domain age is not a ranking factor. An older domain can look better only because it has had time to earn links and trust.`],
["Myths about process",`Submitting a sitemap does not guarantee indexing. Duplicate content is usually filtered, not 'penalized'. Social shares are not a direct ranking signal. Publishing daily does not help if the pages are weak. And no one can honestly guarantee a first-page ranking.`],
["Myths about AI and the future",`'SEO is dead' has been claimed for twenty years. Search is changing, and AI answers matter, but searchers still need sources, products and services. Likewise, Google does not ban AI content by itself; it acts on content made mainly to manipulate rankings.`],
["How to test a claim",`Ask four questions: Who says it, and do they have evidence? Did Google say it in official documentation? Can I test it on a small scale? Does it still help the reader if it turns out to be false? If the answers are weak, treat it as opinion.`]
],
tips:[`Check claims against Google's own documentation.`,`Third-party scores are estimates.`,`Beware anyone who guarantees rankings.`],
quiz:["Does Google use Domain Authority as a ranking factor?",["Yes, it is the main factor","No, it is a third-party tool metric","Only for new sites","Only for local sites"],1,"Domain Authority is a score invented by a tool vendor. Google does not use it."]});

addL("c1","keyword-research-basics",{id:"search-operators",title:"Search Operators and Research Shortcuts",time:7,
intro:`Search operators are small commands that make Google return precise results. They are free, fast and useful for checking your own site, studying competitors and finding content ideas.`,
secs:[
["Core operators",`<code>"exact phrase"</code> matches words in order. <code>-word</code> excludes a word. <code>OR</code> allows alternatives. <code>site:example.com</code> limits results to one site. <code>intitle:</code> and <code>inurl:</code> search the title and the address. <code>filetype:pdf</code> finds a file type. Combine them, such as <code>site:example.com intitle:seo</code>.`],
["Check your own site",`<code>site:yourdomain.com</code> shows pages Google can show for your site, but the result count is a rough estimate and not an exact index count. For reliable data use the Page indexing report in Google Search Console. Searching a unique sentence from a page in quotes tells you quickly if that page is indexed and if others copy it.`],
["Competitor and content research",`Use <code>site:competitor.com "keyword"</code> to see how a competitor covers a topic. Use <code>intitle:"best" keyword</code> to see which listicles exist. Use <code>"keyword" inurl:blog</code> to find blog content on a theme. This reveals the formats Google already rewards.`],
["Query helpers",`Autocomplete, 'People also ask' and 'Related searches' are free keyword research. Tools such as AnswerThePublic and AlsoAsked turn these into question maps. Google removed the cached page link in 2024, so do not rely on <code>cache:</code> any more.`],
["Use them ethically",`Operators are for research. Do not use them to scrape private data or to find sites to spam. Use what you learn to make something better, not to copy.`]
],
ex:{t:"Example: operator cheat sheet",c:`"seo course in bangladesh"      exact phrase
seo course -paid                 exclude the word paid
site:seocourseinbangladesh.com   one site only
intitle:"seo course" bangladesh  word in the title
inurl:tutorial seo               word in the address
filetype:pdf seo checklist       PDF files only`,n:`Try each line in Google and note how the results change.`},
tips:[`site: counts are estimates, not exact.`,`Use Search Console for real index data.`,`Operators help research, not shortcuts to spam.`],
quiz:["What does site:example.com do?",["Shows pages Google can show for that site","Blocks the site","Ranks the site higher","Deletes the site from Google"],0,"It limits results to one domain, which is useful for rough checks."]});

addL("c1","on-page-basics",{id:"indexing-controls-and-links",title:"Indexing Controls, Link Attributes and URLs",time:9,
intro:`You decide which pages should appear in search and how your links and addresses look. These small controls prevent big mistakes such as hiding a money page or letting thousands of junk URLs get indexed.`,
secs:[
["noindex and robots.txt are different",`<code>robots.txt</code> controls <b>crawling</b>. A <code>noindex</code> rule controls <b>indexing</b>. Use a meta robots tag in the page (<code>&lt;meta name="robots" content="noindex"&gt;</code>) or an <code>X-Robots-Tag</code> HTTP header for non-HTML files such as PDFs. Never block a page in robots.txt and expect noindex to work, because Google must crawl the page to see the tag.`],
["Link attributes",`Add <code>rel="nofollow"</code> to links you do not endorse, <code>rel="sponsored"</code> to paid or affiliate links and <code>rel="ugc"</code> to user-generated links such as comments. Google treats these as hints. Paid links without these attributes can break Google's link spam policy.`],
["Clean URL structure",`Keep URLs short, readable and lowercase, with hyphens between words. Pick one version of the site (https, with or without www) and redirect the others. Be consistent about a trailing slash. Avoid session IDs and endless parameters. A good URL tells a human what the page is.`],
["Navigation helpers",`<b>Breadcrumbs</b> show where a page sits and can be marked up with BreadcrumbList structured data. A <b>favicon</b> (the small site icon) appears in mobile results; Google asks for a square image with a size that is a multiple of 48 pixels. A <code>WebSite</code> markup with a <code>name</code> can help Google show the right site name.`],
["404 pages and soft 404s",`A deleted page should return a real <b>404</b> or <b>410</b> status. A <b>soft 404</b> is an error page that returns status 200, which confuses crawlers. Build a helpful 404 page with search and links, and redirect a removed page only to a truly equivalent one.`]
],
ex:{t:"Example: indexing and link controls",c:`<meta name="robots" content="noindex, follow">
<a href="https://example.com" rel="sponsored">Partner offer</a>
<a href="https://example.com" rel="nofollow ugc">User link</a>
X-Robots-Tag: noindex   (HTTP header for a PDF)`,n:`Check Google Search Console's Page indexing report after any noindex change.`},
tips:[`noindex needs the page to be crawlable.`,`Mark paid links as sponsored.`,`One canonical, readable URL per page.`],
quiz:["Why does blocking a page in robots.txt stop noindex from working?",["Google cannot crawl the page to see the tag","noindex only works on images","robots.txt deletes the page","noindex needs a sitemap"],0,"If the page cannot be crawled, Google never reads the noindex instruction."]});

/* ===== Chapter 2: Intermediate additions ===== */
addL("c2","research-and-strategy",{id:"advanced-keyword-research",title:"Advanced Keyword Research",time:9,
intro:`Basic research finds terms. Advanced research finds the best opportunities: gaps competitors left open, seasonal waves, questions with no tool volume and queries where you are already close to page one.`,
secs:[
["Mine Search Console first",`Your own Performance report shows what you already rank for. Filter queries with average position about 8 to 20, often called <b>striking distance</b>, and improve those pages first. They need less work than new rankings. Remember that average position is an average across impressions, not a fixed rank.`],
["Keyword gaps",`A <b>keyword gap</b> shows terms competitors rank for and you do not. Tools such as Ahrefs and Semrush export this. Filter by relevance and intent, then check whether you have no page, a weak page or a page that needs a better angle.`],
["Seasonality and trends",`Use Google Trends to see when interest rises, such as Eid shopping, exam results or tourist season. Publish and update ahead of the peak, because pages need weeks to be indexed and earn trust.`],
["Zero-volume and question keywords",`Tools show low or zero volume for new or niche topics, yet real people still search. If the intent fits your business, a page can win a tiny but highly qualified audience. Look at People Also Ask, forums and customer questions.`],
["SERP-based clustering and funnel mapping",`Group keywords by overlapping top results: if the same pages rank for two queries, one page can target both. Then map clusters to the funnel: awareness (learn), consideration (compare) and decision (buy or contact). Each stage needs a different page type.`],
["Branded and non-branded demand",`Separate searches that include your brand name from those that do not. Growing branded searches shows awareness. Non-branded searches show how well you reach new people.`]
],
tips:[`Start with queries you already rank for.`,`Cluster by SERP overlap, not by wording.`,`Zero-volume does not mean zero demand.`],
quiz:["What are striking-distance keywords?",["Queries ranking roughly in positions 8 to 20","Queries with zero impressions","Branded queries only","Queries from paid ads"],0,"They are close to page one, so improving the page often gives quick gains."]});

addL("c2","on-page-in-depth",{id:"seo-copywriting-and-ctr",title:"SEO Copywriting and Click-Through Rate",time:8,
intro:`Ranking is only half the job. People must choose your result and then keep reading. Good copywriting raises click-through rate (CTR) and satisfaction without clickbait.`,
secs:[
["Write titles that win the click",`Put the main topic near the start, state a clear benefit, and keep the title short enough to avoid truncation (around 50 to 60 characters is a common guide, but pixel width decides). Numbers, a year and a specific promise can help. Match the search intent: a 'how to' query wants a guide, not a sales page.`],
["Meta descriptions as ad copy",`Google often rewrites titles and descriptions to match the query. Still, write a clear 120 to 155 character summary with the benefit and a gentle call to action. A good description sets honest expectations.`],
["Copy frameworks",`<b>AIDA</b> (Attention, Interest, Desire, Action) and <b>PAS</b> (Problem, Agitate, Solution) give structure to intros and landing pages. Open with the reader's problem, not your company history. Keep paragraphs short and use specific facts instead of vague praise.`],
["SERP features and CTR",`Rich results, images, ratings, sitelinks, dates and a trusted brand name change CTR. A result below an AI Overview or ads may get fewer clicks. Study your own results in Search Console and improve pages with many impressions but a low CTR.`],
["Test one change at a time",`Change a title, wait several weeks, and compare clicks and CTR for the same query set. Seasonality and ranking changes can mislead you, so record dates in your learning log.`],
["Avoid clickbait",`A title that promises more than the page delivers raises bounce and damages trust. Honest, specific copy wins over time.`]
],
tips:[`Match title to intent.`,`Fix pages with many impressions and low CTR.`,`Test one change at a time.`],
quiz:["What should you improve first?",["Pages with high impressions and low CTR","Pages with no impressions","Pages that are blocked","Pages with no content"],0,"Those pages are already visible, so better titles and descriptions can add clicks quickly."]});

addL("c2","content-strategy",{id:"content-audit-and-decay",title:"Content Audits and Content Decay",time:8,
intro:`Content ages. Facts change, competitors improve and clicks slowly fall. A content audit tells you what to keep, update, merge or remove, so your site stays strong instead of bloated.`,
secs:[
["Build the inventory",`Crawl the site to list every URL, then add clicks and impressions from Google Search Console and visits and conversions from Google Analytics. One spreadsheet with title, URL, topic, traffic, links and last update date is enough.`],
["Spot content decay",`Content decay is a steady fall in clicks or rankings over months. Compare the last three months with the same months a year ago to avoid seasonal errors. Causes include outdated facts, better competitor pages, changed intent and lost links.`],
["Decide: keep, update, merge or remove",`<b>Keep</b> pages that perform. <b>Update</b> pages with potential: add new facts, examples and better structure. <b>Merge</b> overlapping pages into one stronger page and 301 redirect the others. <b>Remove</b> pages with no value, and return 404 or 410 or redirect to a close match.`],
["Update honestly",`Show a visible date and change it only when the update is real. Faking freshness by changing dates does not help readers and can harm trust.`],
["Thin and duplicate content",`Thin pages give little unique value. Duplicate or near-duplicate pages split signals. Fix by expanding, consolidating or using canonical tags. Do this on a schedule, such as every quarter.`]
],
tips:[`Compare year-over-year to avoid seasonal traps.`,`Merge overlapping pages, redirect the old ones.`,`Never fake update dates.`],
quiz:["What is the best fix for two pages that target the same intent?",["Merge them and redirect the weaker one","Delete both","Add more keywords to both","Block both in robots.txt"],0,"One stronger page avoids splitting signals."]});

addL("c2","off-page-seo",{id:"link-building-playbook",title:"Link Building Playbook",time:9,
intro:`The off-page lesson explained what links are and which tactics are safe. This playbook shows how to run a repeatable, ethical link program: choose targets, write outreach and measure results.`,
secs:[
["Know what a good link is",`A good link is relevant to your topic, placed in useful editorial content, on a site with real readers, and earned for a reason. Traffic that the linking page sends is a good sign. Judge by relevance and trust, not only by a tool's score.`],
["Anchor text",`Anchor text is the clickable words. Natural profiles mix <b>branded</b> (your name), <b>URL</b>, <b>generic</b> ('this guide') and <b>descriptive</b> anchors. Repeating one exact-match anchor many times looks manipulative.`],
["Proven tactics",`<b>Broken link building</b>: find dead links on relevant pages and suggest your page. <b>Link reclamation</b>: find unlinked brand mentions and ask for a link. <b>Resource pages</b>: be included in curated lists. <b>Original data and tools</b>: publish something others cite. <b>Digital PR and expert quotes</b> through journalist-request services. <b>Partnerships, sponsorships and testimonials</b> with real relationships.`],
["Skyscraper, guest posts and risks",`The skyscraper technique (make a better version of a linked page, then ask for links) works only if the new page is truly better. Guest posts are fine when you write for a real audience, not for a link farm. <b>Private blog networks</b>, paid links without sponsored attributes and link exchanges at scale break Google's link spam policy.`],
["Outreach that gets replies",`Keep emails short, personal and useful. Say who you are, why their audience will benefit, and what you suggest. Do not send the same message to hundreds of people. Follow up once, then stop.`],
["Measure",`Track new referring domains, relevance, referral traffic and the ranking of the target pages. Link effects take weeks to months. Keep a log of every outreach and result.`]
],
tips:[`Relevance beats raw numbers.`,`Vary anchor text naturally.`,`Short, personal outreach works best.`],
quiz:["Which is a risky link tactic?",["Private blog networks","Publishing original research","Broken link building","Link reclamation"],0,"Private blog networks exist only to pass ranking value and violate link spam policies."]});

addL("c2","platforms-and-delivery",{id:"seo-tools-guide",title:"The SEO Tool Stack",time:7,
intro:`Tools do not do SEO for you, but the right ones save hours. Start with free tools from Google, add a crawler, then add a paid platform when your work needs it.`,
secs:[
["Free essentials",`<b>Google Search Console</b> and <b>Google Analytics</b> show real performance. <b>Bing Webmaster Tools</b> covers Bing and related engines. <b>PageSpeed Insights</b> and Lighthouse test speed and quality. <b>Google Trends</b> shows demand. <b>Rich Results Test</b> and the Schema Markup Validator check structured data.`],
["Crawlers",`<b>Screaming Frog SEO Spider</b> crawls a site like a search engine and finds broken links, redirects, missing titles and duplicates. Its free version crawls up to 500 URLs. <b>Sitebulb</b> and cloud crawlers in Ahrefs and Semrush do similar work.`],
["All-in-one platforms",`<b>Ahrefs</b>, <b>Semrush</b> and <b>Moz</b> offer keyword research, backlink data, rank tracking and audits. <b>Ubersuggest</b> and similar tools are cheaper entry points. Their numbers are estimates and differ between tools, so use them for direction and compare trends, not single values.`],
["Rank tracking",`Track a chosen set of keywords by country, device and location. Rankings vary by user, so look at the trend over weeks, and combine it with Search Console clicks.`],
["Choosing and learning",`Learn the free stack first. Buy a paid tool only when you can name the task it will do. Many tools offer trials, so test with a real project and cancel what you do not use.`],
["AI assistants as tools",`AI can speed up research, clustering and scripts, but check every output. Do not paste confidential client data into tools you do not trust.`]
],
tips:[`Free Google tools come first.`,`Crawl before you guess.`,`Tool numbers are estimates.`],
quiz:["What do crawlers such as Screaming Frog find?",["Broken links, redirects and missing tags","Your exact Google ranking","Your competitors' passwords","Your ad spend"],0,"A crawler mimics a search engine and reports technical on-page issues."]});

addL("c2","seo-tools-guide",{id:"analytics-and-measurement",title:"Analytics, Tracking and KPIs",time:10,
intro:`SEO that is not measured is guesswork. This lesson shows how to connect Google Analytics 4, Google Tag Manager and Search Console into one clear picture of results.`,
secs:[
["Google Analytics 4 basics",`Google Analytics 4 is event-based: every action, such as a page view, click or form submit, is an event. Mark the events that matter to your business as <b>key events</b> (called conversions until 2024), for example a contact form, a phone click or a purchase. Open the organic search channel to see visits and key events from search.`],
["Google Tag Manager",`Google Tag Manager lets you add and change tracking tags without editing site code. Use it for button clicks, WhatsApp clicks, scroll depth and form submits. Test with Preview mode before you publish a change.`],
["UTM parameters",`UTM tags label campaign links, such as <code>?utm_source=facebook&utm_medium=social&utm_campaign=eid-offer</code>. Use them for social posts, email and partner links so traffic is not mixed with organic search. Never add UTM tags to your own internal links.`],
["Choose the right KPIs",`Rankings are a diagnostic, not a goal. Better goals: organic clicks, organic key events, leads, revenue, share of branded versus non-branded traffic, and indexed useful pages. Define two or three KPIs per project.`],
["Dashboards in Looker Studio",`Connect Search Console and Google Analytics to Looker Studio. Build one page per audience: a short summary for the owner and a detailed page for the SEO team. Add notes for site changes and algorithm updates.`],
["Privacy and consent",`Respect privacy laws and cookie consent where they apply, especially for visitors from regions such as the European Union. Be honest about what you track and use consent tools if required.`],
["Forecasting carefully",`Estimate results from impressions, expected position and click-through rate, but present ranges, not promises. SEO has too many outside factors to forecast exactly.`]
],
ex:{t:"Example: a tagged campaign link",c:`https://example.com/offer?utm_source=newsletter&utm_medium=email&utm_campaign=ramadan-2027`,n:`Keep source, medium and campaign names in a shared sheet so everyone spells them the same.`},
tips:[`Define key events before reporting.`,`Use UTMs for campaigns, never for internal links.`,`Report business outcomes, not only rankings.`],
quiz:["What did Google Analytics 4 rename conversions to in 2024?",["Key events","Goals","Impressions","Sessions"],0,"Marked important events are now called key events."]});
