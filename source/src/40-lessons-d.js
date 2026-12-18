COURSE.push({
id:"c4",num:"4",title:"AI Search: AEO and GEO",desc:"Answer Engine Optimization, Generative Engine Optimization and visibility in AI answers.",
lessons:[
{id:"ai-search-landscape",title:"The AI Search Landscape",time:8,
intro:`Search is changing. People now get answers from AI summaries and chat tools, often without clicking. This chapter teaches how to stay visible in that world, and how to stay honest about what is proven and what is not.`,
secs:[
["The vocabulary",`<b>AI SEO</b> is a broad name for optimizing in the AI era. <b>Answer Engine Optimization (AEO)</b> focuses on being the direct answer to a question. <b>Generative Engine Optimization (GEO)</b> focuses on being mentioned or cited in AI-generated answers. <b>LLM SEO</b> or <b>Large Language Model Optimization (LLMO)</b> is similar and aimed at chat tools. These names overlap, and different people use them differently.`],
["Google AI Overviews and AI Mode",`<b>AI Overviews</b> are AI-written summaries shown above results for some searches. <b>AI Mode</b> is a conversational search experience. Both use a technique Google calls <b>query fan-out</b>: they run several related searches across subtopics and combine the results into an answer, with links to sources.`],
["Other AI answer engines",`ChatGPT search, Perplexity, Gemini, Microsoft Copilot and Claude can all search the web and cite sources. Each uses different sources and ranking methods, and they change often.`],
["How they find and cite pages",`Most AI answer systems use <b>retrieval</b>: they search an index or the web, pick relevant passages, and then write an answer that can include citations. This means that being crawlable, clear, trusted and relevant still matters for AI search.`]
],
tips:[`AEO, GEO and LLM SEO overlap. Learn the ideas, not only the names.`,`AI Overviews and AI Mode use query fan-out.`,`AI search still starts with retrieval, so strong SEO still matters.`],
quiz:["What is query fan-out?",["Deleting duplicate queries","Running several related searches to build one answer","Blocking AI crawlers","A type of backlink"],1,"AI search systems issue multiple related searches across subtopics and combine what they find."]},

{id:"answer-engine-optimization",title:"Answer Engine Optimization (AEO)",time:9,
intro:`Answer Engine Optimization is the craft of giving clear, correct, quotable answers. It builds on featured snippet and voice search skills.`,
secs:[
["Answer-first writing",`Start each section with the direct answer in one to three sentences, then explain. People, search engines and AI systems can all use a clear first answer.`],
["Question research",`Find real questions from Google's People Also Ask, autocomplete, forums, customer emails and support chats. Turn them into headings. Use natural, conversational phrasing.`],
["Featured snippets and People Also Ask",`Use lists for steps, tables for comparisons and short paragraphs for definitions. Keep answers precise and complete without padding.`],
["Voice answers",`Voice assistants read one short answer. Write simple, direct answers and keep business facts such as address and hours accurate.`],
["FAQ and how-to content",`Add real questions and answers where they help the reader. Note that Google no longer shows FAQ or how-to rich results, but the content itself can still serve readers and answer engines.`]
],
ex:{t:"Example: answer-first section",c:`<h2>How long does SEO take to work?</h2>
<p>Most sites see early movement in 3 to 6 months, but results depend on
competition, site age and how much quality content you publish.</p>
<p>Below we explain the factors that speed it up or slow it down...</p>`,n:`Direct answer first, details after. Avoid exact promises you cannot keep.`},
tips:[`Lead with the answer.`,`Use real questions people ask.`,`Do not stuff pages with thin FAQ text.`],
quiz:["What is the best structure for an AEO section?",["Long story, answer at the end","Direct answer first, then explanation","Only images","Keyword list"],1,"A clear first answer is easy to read, quote and extract."]},

{id:"generative-engine-optimization",title:"Generative Engine Optimization (GEO)",time:10,
intro:`Generative Engine Optimization aims to make your brand and pages part of AI-generated answers. This area is new. Treat tactics as hypotheses and test them.`,
secs:[
["Be citation-ready",`Pages are more likely to be useful to AI systems when they are accessible to crawlers, clearly structured, factual, specific and kept up to date. Give each important claim a clear sentence and a source or evidence.`],
["Entity consistency",`Use the same brand name, descriptions, authors and facts across your site, social profiles, directories and the wider web. Consistency helps systems recognize who you are.`],
["Evidence and sources",`Original data, expert quotes, case studies and clear methods give your content something worth citing. Make it easy to trace each fact back to a source.`],
["Brand mentions and third-party sources",`AI answers often draw on reviews, forums, news articles, wikis and comparison sites. Earning honest mentions on trusted third-party sources can matter as much as your own pages.`],
["Topical depth",`Cover a topic broadly and deeply. Related questions, definitions, comparisons and examples help systems find answers to many follow-up queries.`],
["Stay skeptical",`Nobody outside the AI companies knows all ranking and citation rules. Be careful with claims that any single trick guarantees mentions. Test, record and share results honestly.`]
],
tips:[`Make the page easy to understand and quote.`,`Consistency builds recognition.`,`Third-party mentions matter.`],
quiz:["Why test GEO tactics instead of assuming they work?",["The rules are not fully public and change often","They never work","Because AI ignores websites","Because testing is illegal"],0,"AI citation behaviour varies and is not fully documented, so evidence from your own tests is valuable."]},

{id:"ai-visibility-measurement",title:"Measuring AI Visibility",time:9,
intro:`You cannot improve what you do not measure. Measurement for AI search is young, so use several methods and be careful with the numbers.`,
secs:[
["Build a prompt universe",`List the questions and requests your customers might ask AI tools at every stage of their journey: learn, compare, choose, buy and get help. Include brand and non-brand prompts, in Bangla and English if relevant. This list is your <b>prompt universe</b>.`],
["What to measure",`<b>Mention rate</b>: how often your brand is named. <b>Citation share</b>: how often your pages are linked. <b>Answer accuracy</b>: whether what the AI says about you is right. <b>Competitor comparison</b>: who else appears.`],
["Manual testing",`Run your prompts in several AI tools, record the date and exact wording, and save the answers and citations in a sheet. Repeat each prompt several times, because answers vary.`],
["Tools",`Tools such as Ahrefs Brand Radar and Semrush's AI visibility features track mentions and citations at scale. Compare their methods and sample sizes before trusting a number.`],
["Search Console and Analytics",`In June 2026 Google added generative AI performance reporting to Search Console, with impressions for AI Overviews, AI Mode and Discover AI features. In Google Analytics, look for referral traffic from AI tools, remembering that some visits arrive without a referrer.`],
["Limits",`AI answers differ between runs, users and locations. Treat results as trends, not exact rankings.`]
],
ex:{t:"Example: AI visibility tracking sheet",c:`Date        Tool         Prompt                              Brand mentioned  Cited URL
2026-12-18  AI Mode      best seo course in bangladesh       Yes              /seo-course
2026-12-18  Perplexity   learn seo free online               No               -
2026-12-18  ChatGPT      seo course for beginners dhaka      Yes (wrong fee)  none`,n:`Record accuracy too. A mention with wrong facts needs fixing at the source.`},
tips:[`Repeat prompts. Answers vary.`,`Track accuracy, not only mentions.`,`Use Search Console AI reports.`],
quiz:["Why repeat the same prompt several times?",["AI answers can differ between runs","To get a discount","To increase rankings","Because tools require it"],0,"Variation means a single run is not reliable evidence."]},

{id:"ai-crawlers-and-controls",title:"AI Crawlers, Controls and llms.txt",time:7,
intro:`You decide whether AI systems may use your content. This lesson explains the controls that exist and the claims you should treat carefully.`,
secs:[
["AI crawlers and robots rules",`Several companies run their own crawlers, for example OpenAI (GPTBot and OAI-SearchBot), Anthropic (ClaudeBot) and Perplexity (PerplexityBot). You can allow or block them in robots.txt. Blocking a crawler used for search may reduce your chance of appearing in that tool's answers. Check each company's current documentation.`],
["Google controls",`<b>Google-Extended</b> is a token that lets you control whether your content is used for some of Google's generative AI products. Google says it does not affect your inclusion or ranking in Google Search. Snippet controls such as <code>nosnippet</code>, <code>max-snippet</code> and <code>data-nosnippet</code> limit how much of your text can be shown, including in AI features.`],
["llms.txt",`<code>llms.txt</code> is a proposed plain-text file that summarizes a site for language models. Google has stated that you do not need it for Google's AI features. Treat it as optional and unproven. It is harmless if accurate, but it is not a ranking lever.`],
["Make a business decision",`Decide what you want: visibility, protection of paid content, or both. Document the decision and review it every few months.`]
],
ex:{t:"Example: robots.txt rules for AI crawlers",c:`# Allow a search-focused crawler
User-agent: OAI-SearchBot
Allow: /

# Block a training crawler
User-agent: GPTBot
Disallow: /`,n:`Crawler names and behaviours change. Always confirm with each company's documentation before editing live robots.txt.`},
tips:[`Blocking and allowing are business choices.`,`Google-Extended does not control Google Search ranking.`,`llms.txt is optional and unproven.`],
quiz:["Is llms.txt required for Google AI features?",["Yes","No, Google says it is not needed","Only for shops","Only for Bangla sites"],1,"Google has said no special files or markup are needed."]},

{id:"search-everywhere-strategy",title:"Zero-Click and Search Everywhere Strategy",time:6,
intro:`When answers appear on the results page, fewer people click. The response is not panic. It is a wider strategy.`,
secs:[
["Zero-click search",`A zero-click search is answered without a click, through snippets, maps, AI summaries and knowledge panels. Measure impressions, brand searches and conversions, not only clicks.`],
["Build brand demand",`People who search for your brand name by itself, or ask AI tools for you by name, are the most valuable visitors. Build recognition through useful content, community, partnerships and honest reviews.`],
["Search everywhere optimization",`Customers discover brands across Google, YouTube, Reddit, TikTok, marketplaces and AI tools. Be findable and helpful in each place your audience uses. Some courses call this search experience optimization.`],
["Own your audience",`Build an email list, a community or an app so you are not dependent on one platform's rules.`]
],
tips:[`Measure more than clicks.`,`Brand searches show real demand.`,`Own part of your audience.`],
quiz:["What is a zero-click search?",["A search with no results","A search answered without a click","A search by voice","A blocked search"],1,"The searcher gets the answer directly on the results page or in the AI answer."]},

{id:"agentic-commerce",title:"AI Agents and Agentic Commerce",time:7,
intro:`AI agents can browse, compare and sometimes buy for people. This area is early. Learn the principles and keep watching official standards.`,
secs:[
["What AI agents do",`An agent is software that takes steps toward a goal, such as finding a product, comparing prices and completing a booking. It reads pages and uses interfaces like a user would, or connects through special protocols.`],
["Task-ready pages",`Make key tasks easy for any visitor, human or software: clear product names, prices, availability, shipping and return details, simple forms with labelled fields and accessible buttons. Accessibility and agent readiness overlap strongly.`],
["Clean product data",`Keep product information accurate and consistent between your pages, structured data and feeds. Conflicting data can lead to wrong answers.`],
["Emerging protocols",`Names you will meet in current courses include the Model Context Protocol (a way for AI tools to connect to data and actions), the Agentic Commerce Protocol and the Universal Commerce Protocol. They are evolving, so read the official documentation before implementing anything.`]
],
tips:[`Accessible pages help agents.`,`Keep product data consistent.`,`Check official standards before building.`],
quiz:["What helps both disabled users and AI agents complete tasks?",["Clear labels and accessible forms","More pop-ups","Hidden text","Longer URLs"],0,"Clear structure and labelled controls make tasks understandable for all kinds of users."]},

{id:"evidence-and-capstone",title:"Evidence Discipline and AI Audit Capstone",time:9,
intro:`The AI search field is full of confident claims. A professional separates what is documented from what is guessed, then proves results with small tests.`,
secs:[
["Three kinds of evidence",`<b>Official guidance</b> from search and AI companies. <b>Controlled tests</b> with a before, after and control. <b>Anecdotes</b> from a few examples. Rely most on the first two and label the rest clearly.`],
["No guarantees",`Never promise rankings, mentions or citations. Promise a process, a plan and honest reporting.`],
["Run small experiments",`Change one thing on a set of pages, record the date, wait long enough, compare with a similar group and write down the result, even if nothing happened.`],
["Capstone project: GEO and AEO audit",`Choose a real site (your own or a friend's). 1) Build a prompt universe of 30 prompts. 2) Record the baseline: mentions, citations, accuracy and competitors. 3) Diagnose five key pages for clarity, answer-first structure, evidence, entity consistency and access. 4) Write a prioritized action plan. 5) Schedule a re-audit in 8 to 12 weeks and compare.`]
],
tips:[`Label evidence honestly.`,`Promise process, not outcomes.`,`The capstone gives you a portfolio piece.`],
quiz:["Which evidence is strongest?",["One lucky example","Official guidance and controlled tests","A social media post","A competitor's claim"],1,"Documented guidance and controlled experiments are the most reliable."]}
]});
