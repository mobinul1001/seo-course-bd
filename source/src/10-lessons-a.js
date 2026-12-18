COURSE.push({
id:"c0",num:"0",title:"Foundations",desc:"The web basics and tools you need before your first SEO lesson.",
lessons:[
{id:"how-the-web-works",title:"How the Web Works",time:6,
intro:`Search Engine Optimization (SEO) is the work of helping people find your website through search. Before you can optimize a site, you need to know what a website is made of and how a visitor reaches it.`,
secs:[
["Domains and hosting",`A <b>domain</b> is the address people type, such as <code>example.com.bd</code>. <b>Hosting</b> is the computer (server) that stores your site's files and sends them to visitors. The <b>Domain Name System (DNS)</b> works like a phone book: it turns the domain name into the server's numeric address.`],
["HTTPS and security",`HTTPS encrypts the connection between the visitor's browser and your server. Browsers warn people when a site is not secure, and Google has described HTTPS as a small ranking signal. Always install a security certificate (most hosts offer one free) and make every page load over HTTPS.`],
["HTML you should be able to read",`Every web page is built from <b>HTML</b>, styled with <b>CSS</b>. You do not need to be a developer, but you must be able to find the title, headings, links and images in a page's code. Right-click any page and choose <b>View page source</b>, or <b>Inspect</b> to open the browser developer tools.`],
["Browsers, requests and responses",`When you open a page, your browser sends a request and the server answers with a status code and the page. Search engine crawlers do the same thing. Understanding this request and response cycle will help you in the technical SEO lessons later.`]
],
ex:{t:"Example: the head of a simple page",c:`<!DOCTYPE html>
<html lang="en">
<head>
  <title>Best Laptops in Bangladesh 2026 | Example Shop</title>
  <meta name="description" content="Compare laptop prices in Bangladesh.">
</head>
<body>
  <h1>Best Laptops in Bangladesh</h1>
</body>
</html>`,n:`Open any website, view the source and find its <code>&lt;title&gt;</code>. That text is usually what you see as the blue link in Google results.`},
tips:[`A domain is the address, hosting is the house, DNS connects the two.`,`Use HTTPS on every page.`,`Learn to use View page source and Inspect. You will use them every day in SEO.`],
quiz:["What does the Domain Name System do?",["Stores your website files","Turns a domain name into a server address","Encrypts the connection","Ranks your page in Google"],1,"DNS translates a human-friendly domain name into the numeric address of the server."]},

{id:"tools-and-practice-site",title:"Tools and Your Practice Site",time:6,
intro:`SEO is a practical skill. You learn it fastest by building a real website and using the same free tools that professionals use. This lesson sets up your lab.`,
secs:[
["Build a practice website",`Install WordPress on your own computer with a local server tool such as Local or XAMPP, or buy a cheap domain and hosting. A local site is free and safe for experiments. A live site on a real domain is better because Google can only index public sites.`],
["Themes and plugins",`A <b>theme</b> controls how the site looks. <b>Plugins</b> add features. Choose a fast, lightweight theme and install an SEO plugin such as Yoast SEO or Rank Math. Too many plugins slow a site down, so install only what you need.`],
["The free tool stack",`<b>Google Search Console</b> shows how Google sees your site. <b>Google Analytics</b> shows what visitors do. <b>Google Trends</b> shows how interest changes over time. <b>Google Keyword Planner</b> estimates search volume and needs a free Google Ads account. <b>PageSpeed Insights</b> tests speed and Core Web Vitals.`],
["Keep a learning log",`Write down every change you make and what happened afterward. SEO results take weeks, so a log is how you connect cause and effect.`]
],
ex:{t:"Activity: set up your lab",n:`1. Create a Google account for your projects. 2. Build a WordPress site on any topic you enjoy. 3. Add it to Google Search Console and Google Analytics (lesson 'First Setup' shows how). 4. Start a spreadsheet called 'SEO log'.`},
tips:[`Learn on a real site, not only from videos.`,`One SEO plugin is enough.`,`Google Search Console and Google Analytics are free and essential.`],
quiz:["Which free tool shows how Google sees and indexes your site?",["Google Trends","Google Search Console","PageSpeed Insights","Google Slides"],1,"Google Search Console reports indexing, queries, clicks and errors for your site."]},

{id:"how-people-search",title:"How People Search in Bangladesh",time:6,
intro:`SEO always starts with people. To rank for the right searches, you must know how your audience actually types, speaks and decides, and where search fits among other marketing channels.`,
secs:[
["Where SEO fits in digital marketing",`Digital marketing includes SEO, paid ads, social media, email and content marketing. SEO earns free (organic) visitors from search results. Paid ads buy visitors. Social media builds attention. The channels work best together.`],
["Bangla, English and mixed queries",`Many Bangladeshi users search in Bangla, in English, or in a mix of both in one query. Some type Bangla words using English letters (often called Banglish). A good SEO plan researches all three styles instead of only English keywords.`],
["Mobile-first behaviour",`Most people in Bangladesh browse on phones, often on mobile data. That makes page speed, readable text and simple layouts even more important.`],
["Local intent",`People often search for things near them: shops, clinics, taxis, coaching centers. Google Maps and local results matter a lot for these searches, which you will study in the local SEO lesson.`],
["Writing for the web",`Write short paragraphs, clear headings and plain words. Use Bangla or English (or both) based on your audience, and keep one language per page unless the page is truly bilingual.`]
],
ex:{t:"Activity: compare three searches",n:`Search for the same need in three ways, for example 'doctor in Dhaka', 'ঢাকায় ডাক্তার' and 'dhakay doctor'. Compare the results page: which results appear, which have maps, which have ads. Write down what you notice.`},
tips:[`SEO is one of several marketing channels.`,`Research Bangla, English and Banglish keywords.`,`Design for mobile first.`],
quiz:["Why should a Bangladeshi SEO plan include mixed-language keywords?",["Google ignores Bangla","Many users search in Bangla, English or both","It makes pages load faster","Mixed keywords are required by law"],1,"Users mix languages, so researching all styles finds searches that English-only research misses."]}
]});

COURSE.push({
id:"c1",num:"1",title:"Basic SEO",desc:"What SEO is, how search engines work and your first practical skills.",
lessons:[
{id:"what-is-seo",title:"What Is SEO and How Search Works",time:8,
intro:`SEO is the practice of improving a website so that search engines can understand it and show it to the right people. The goal is more relevant visitors, not tricks.`,
secs:[
["What SEO is and why it matters",`Billions of searches happen every day, and people trust organic results. Ranking well brings steady, free traffic that can become customers, readers or leads. SEO jobs include SEO specialist, content strategist, technical SEO analyst, local SEO expert and freelance consultant.`],
["Crawling, indexing, ranking",`Search engines work in three main steps. <b>Crawling</b>: automated bots (like Googlebot) follow links to discover pages. <b>Indexing</b>: the engine analyzes a page and stores it in a huge database. <b>Ranking</b>: when someone searches, the engine picks the most relevant, helpful pages from the index. Modern engines also <b>render</b> pages, which means running the code as a browser would.`],
["The results page (SERP)",`A search engine results page contains more than ten blue links. You will see featured snippets, People Also Ask boxes, map results, images, videos, shopping results and, in many searches, AI Overviews. Each feature is another place to earn visibility.`],
["Search intent",`Intent is what the person really wants. <b>Informational</b>: learn something ('what is SEO'). <b>Navigational</b>: reach a site ('Daraz login'). <b>Commercial</b>: compare options ('best laptop under 50000 taka'). <b>Transactional</b>: buy or act ('buy iPhone Dhaka'). A page that does not match intent will not rank, however well optimized.`],
["Types of SEO",`<b>On-page</b> SEO is what you do on the page: content, titles, headings. <b>Off-page</b> SEO is signals from other sites, mainly links and mentions. <b>Technical</b> SEO is how well the site can be crawled, rendered and indexed. <b>Local</b>, <b>e-commerce</b> and <b>international</b> SEO apply these ideas to special situations.`]
],
ex:{t:"Activity: read a results page",n:`Search 'best laptop in Bangladesh'. List every feature you see (ads, snippet, People Also Ask, images, shopping). Then decide which of the four intents the search has.`},
tips:[`SEO helps search engines understand your page and helps people find it.`,`Crawl, index, rank: if a page is not indexed, it cannot rank.`,`Match search intent first, optimize second.`],
quiz:["Which step stores a page in the search engine's database?",["Crawling","Indexing","Ranking","Linking"],1,"Crawling discovers the page; indexing analyzes and stores it; ranking chooses it for a search."]},

{id:"rules-and-ethics",title:"Rules, White Hat and Black Hat",time:5,
intro:`Search engines publish rules. Breaking them can remove your pages from results. Understand the rules before you learn tactics.`,
secs:[
["Google Search Essentials",`Google Search Essentials lists the technical requirements, spam policies and key best practices for appearing in Google. Read it once in full. It is free and the most trustworthy source on what Google wants.`],
["Spam policies",`Google's spam policies cover cloaking, hidden text, keyword stuffing, link spam, scraped content, scaled content abuse (producing many low-value pages mainly to rank) and more. Pages that break them can be demoted or removed.`],
["White hat, grey hat, black hat",`<b>White hat</b> follows the rules and serves users. <b>Black hat</b> breaks rules to manipulate rankings. <b>Grey hat</b> sits in between and carries risk. Black hat may give quick wins, but penalties can destroy a site, so this course teaches white hat only.`],
["Penalties",`A <b>manual action</b> is a human reviewer's decision, reported in Search Console. An <b>algorithmic</b> demotion happens automatically through updates. Both can cost most of your traffic. Prevention is much easier than recovery.`]
],
tips:[`Read Google Search Essentials.`,`Never promise guaranteed rankings to anyone.`,`Quick tricks create long-term risk.`],
quiz:["Where does Google report a manual action against your site?",["Google Trends","Google Search Console","Gmail","YouTube Studio"],1,"Manual actions appear in the Manual actions report in Search Console."]},

{id:"keyword-research-basics",title:"Keyword Research Basics",time:7,
intro:`Keywords are the words people type into search. Keyword research tells you what your audience wants and which topics are realistic to rank for.`,
secs:[
["Seed keywords",`Start with a few simple phrases that describe your topic, such as 'laptop', 'SEO course' or 'dental clinic'. These are your seeds. Expand them using Google autocomplete, 'People Also Ask' and 'Related searches'.`],
["Volume and difficulty",`<b>Search volume</b> estimates how often a keyword is searched per month. <b>Keyword difficulty</b> (a score in most tools) estimates how hard it is to rank. High volume is attractive but usually very competitive. Treat both numbers as estimates, not facts.`],
["Long-tail keywords",`Long-tail keywords are longer, specific phrases like 'best budget laptop for students in Dhaka'. They have lower volume but clearer intent and less competition, so they are the best starting point for a new site.`],
["Free tools",`Use Google Keyword Planner, Google Trends, Google autocomplete and the Queries report in Google Search Console. Paid tools such as Ahrefs and Semrush give more data, but you can learn the skill without them.`]
],
ex:{t:"Example: a small keyword list",c:`Keyword                                  Intent          Difficulty
laptop                                   commercial      very high
best laptop for students bangladesh      commercial      medium
laptop price in bangladesh 2026          commercial      high
how to choose a laptop for programming   informational   low`,n:`Pick the low-difficulty, clear-intent phrases first. Write a page for each one.`},
tips:[`Start with long-tail keywords.`,`Every keyword has an intent. Check it.`,`Volume and difficulty are estimates.`],
quiz:["Why are long-tail keywords good for beginners?",["They have the highest volume","They are specific, with clearer intent and less competition","Google requires them","They need no content"],1,"They are easier to rank for and attract people who know what they want."]},

{id:"on-page-basics",title:"On-Page SEO Basics",time:8,
intro:`On-page SEO means making each page clear to both people and search engines. These basic elements are the foundation of every page you will ever publish.`,
secs:[
["Title tag",`The <code>&lt;title&gt;</code> is the headline shown in results and the browser tab. Put the main topic near the start, make it unique for every page and keep it short enough to avoid being cut off (roughly 50 to 60 characters is a safe guide). Write it for people first.`],
["Meta description",`The meta description is the short summary under the title. It is not a direct ranking factor, but a clear, honest description can earn more clicks. Google may rewrite it.`],
["Headings",`Use one <code>&lt;h1&gt;</code> for the main topic, then <code>&lt;h2&gt;</code> and <code>&lt;h3&gt;</code> for sections. Headings give structure for readers and help search engines understand the page.`],
["URLs",`Keep URLs short, readable and lowercase, such as <code>/seo-course-bangladesh</code>. Avoid long strings of numbers and symbols.`],
["Images and alt text",`Add descriptive <b>alt text</b> to meaningful images. It helps people who use screen readers and helps search engines understand the image. Compress images so pages load fast.`],
["Internal links",`Link to related pages on your own site using descriptive anchor text. Internal links help visitors move around and help crawlers discover pages.`],
["Helpful content first",`Google rewards content that is created to help people. Answer the question fully, show real experience, be accurate and be easy to read. Do not stuff keywords.`]
],
ex:{t:"Example: a well-optimized snippet of HTML",c:`<title>Keyword Research for Beginners: A Simple Guide</title>
<meta name="description" content="Learn how to find keywords people search for, with free tools and a worked example.">
<h1>Keyword Research for Beginners</h1>
<h2>What Is a Keyword?</h2>
<img src="keyword-list.jpg" alt="Spreadsheet listing keywords with difficulty scores">
<a href="/on-page-seo">Learn on-page SEO next</a>`},
tips:[`Unique title and description on every page.`,`One h1, logical h2 and h3.`,`Write for people, not for a keyword count.`],
quiz:["How many h1 headings should a normal page have?",["None","One main h1","At least five","As many as keywords"],1,"One h1 states the main topic, and h2 and h3 organize the sections."]},

{id:"first-setup",title:"Your First SEO Setup",time:7,
intro:`Before you optimize anything, connect your site to the tools that tell you what is working. This lesson walks through the setup every site needs.`,
secs:[
["Google Search Console",`Add your site as a property and verify ownership (for example with a DNS record or an HTML tag). Search Console then shows indexing status, search queries, clicks, impressions and errors.`],
["Google Analytics",`Add the Google Analytics tracking tag (or use a plugin). It shows visitors, pages they view and goals they complete.`],
["Sitemap",`An XML sitemap lists the important pages of your site. SEO plugins create one automatically at an address like <code>/sitemap.xml</code>. Submit it in Search Console.`],
["robots.txt",`The <code>robots.txt</code> file tells crawlers which areas they may visit. It controls crawling, not indexing, so never rely on it to hide private pages.`],
["Mobile-friendliness and speed",`Google primarily uses the mobile version of a page for indexing. Test your site on a phone and with PageSpeed Insights.`],
["Learn the glossary",`Know these terms: <b>SERP</b> (results page), <b>CTR</b> (click-through rate), <b>backlink</b> (a link from another site), <b>anchor text</b> (clickable link words), <b>crawl</b>, <b>index</b>, <b>canonical</b>, <b>AEO</b> (Answer Engine Optimization), <b>GEO</b> (Generative Engine Optimization), <b>AI Overviews</b> (Google's AI-written summaries) and <b>zero-click search</b> (a search answered without a click).`]
],
ex:{t:"Example: a simple robots.txt",c:`User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php

Sitemap: https://www.example.com/sitemap.xml`,n:`This allows crawling of the site, blocks the WordPress admin area and points crawlers to the sitemap.`},
tips:[`Verify your site in Google Search Console first.`,`Submit your sitemap.`,`robots.txt is not a privacy tool.`],
quiz:["What does robots.txt mainly control?",["Which pages crawlers may visit","Your page rankings","Your page speed","Your backlinks"],0,"It guides crawling. It does not guarantee a page stays out of the index."]}
]});
