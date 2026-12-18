/* ===== Chapter 7: Specializations and Strategy ===== */
COURSE.push({
id:"c7",num:"7",title:"Specializations and Strategy",desc:"Brand and entity SEO, local depth, industry playbooks, community search and long-term strategy.",
lessons:[
{id:"entity-brand-reputation",title:"Entity, Brand and Reputation SEO",time:9,
intro:`People search for brands, and AI systems describe brands. Managing your entity and reputation makes sure the right facts appear when someone looks you up.`,
secs:[
["Your brand search results",`Search your own brand name and read the whole page: your site, social profiles, reviews, news, videos and knowledge panel. This <b>brand SERP</b> is often the first impression, so own as many positive results as possible with real profiles and content.`],
["Knowledge panels",`A knowledge panel is the information box about a person, company or place. It is built from many sources. You can claim and suggest edits through Google's verification when one exists. You cannot buy one, but consistent facts and trusted sources make one more likely.`],
["Wikidata and Wikipedia",`Wikidata stores structured facts and has simpler rules than Wikipedia. Wikipedia needs real notability shown by independent coverage, and it discourages editing your own page. Do not try to force it.`],
["Organization markup and sameAs",`Add Organization or Person markup with name, logo and <code>sameAs</code> links to your official profiles. Use the same name, description and logo everywhere. This is a consistency signal, not a guarantee.`],
["Reviews and reputation management",`Collect genuine reviews on Google, Facebook and trusted platforms, and answer them politely. For negative content, fix the underlying problem, respond professionally and publish accurate content that earns visibility. Never post fake reviews or attack competitors.`],
["Brand demand",`Growing branded searches show that people know you. PR, community work, useful content and partnerships build that demand, which also helps AI answers mention you.`]
],
tips:[`Audit your brand SERP monthly.`,`Be consistent across all profiles.`,`Earn reviews, never fake them.`],
quiz:["What is the safest way to get more positive brand results?",["Publish real profiles and earn genuine reviews","Buy fake reviews","Edit Wikipedia secretly","Copy a competitor's page"],0,"Authentic presence is allowed and builds trust."]},

{id:"advanced-local-seo",title:"Advanced Local SEO",time:10,
intro:`Basic local SEO gets you listed. Advanced local SEO wins the map pack across many locations and competitive areas.`,
secs:[
["Local pack factors",`Google describes local ranking through <b>relevance</b>, <b>distance</b> and <b>prominence</b>. You cannot change distance, but you can improve relevance (the right primary category, services, description) and prominence (reviews, links, mentions and brand fame).`],
["Complete the profile deeply",`Choose the best primary category and relevant secondary ones, list services, products, attributes and opening hours, add real photos and keep special hours updated. Use posts and updates to show activity. Answer reviews and encourage specific, honest feedback.`],
["Multiple locations",`Give every location its own profile and its own unique page with local details: address, map, hours, team, photos and local reviews. Do not copy the same text with a changed city name. Keep names, addresses and phone numbers consistent.`],
["Service-area businesses",`If you travel to customers, hide the address as Google requires, set your service areas honestly and build helpful pages for the main areas you serve. Do not create fake office addresses.`],
["Local content and links",`Publish pages about neighborhoods, events, local guides and customer stories. Earn links from local news, associations, universities and sponsors. These raise prominence.`],
["Local schema and 'near me'",`Add LocalBusiness markup that matches the visible address and hours. Searches with 'near me' depend on the user's location, so strong profile data and reviews matter more than the words on the page.`],
["Watch for spam and suspensions",`Do not use virtual offices, fake reviews or keyword-stuffed business names. Profile suspensions often come from policy breaches or unverified edits. Keep proof of the business ready.`]
],
tips:[`Relevance, distance, prominence.`,`One honest profile per real location.`,`Never fake addresses or reviews.`],
quiz:["Which local ranking idea can you NOT change?",["Distance","Relevance","Prominence","Profile completeness"],0,"Distance depends on where the searcher is."]},

{id:"industry-playbooks-local",title:"Industry Playbooks: Local and Service Businesses",time:10,
intro:`Different industries need different SEO. These playbooks cover common local and service businesses, many of them important in Bangladesh.`,
secs:[
["Healthcare and clinics",`Health is a high-trust topic. Show doctor names, qualifications and medical review, keep information accurate and sourced, include clear contact details, and avoid exaggerated promises. Patient privacy matters. Build pages by treatment, doctor and location, and collect real patient reviews that follow platform rules.`],
["Law, finance and consulting",`These are also high-trust topics. Publish clear practice-area pages, author bios with credentials and plain-language guides. Add disclaimers where appropriate and keep content up to date with the law.`],
["Real estate",`Property pages need unique descriptions, quality photos, price, location, map and structured listing details. Avoid thin duplicate listings. Create area guides and handle expired listings with 301 redirects or an 'unavailable' page.`],
["Education and coaching",`Create pages for each course with outcomes, syllabus, schedule, fees, teacher profiles and admission steps. Add student results and reviews. Target local and exam-related searches.`],
["Restaurants and hospitality",`Complete the Google Business Profile, publish an indexable menu, photos, opening hours, booking links and delivery options. Seasonal and event pages help.`],
["Travel, taxi and tourism",`Create pages for routes, airport transfers, tours and destinations, with clear prices or price ranges, vehicle details, booking steps and safety information. Mark up the business with the right LocalBusiness subtype. Write destination guides that help travellers decide, and earn links from travel blogs and tourism boards.`],
["Common rules",`Every service page needs one clear intent, proof, a call to action and local trust signals such as address, phone and WhatsApp.`]
],
tips:[`High-trust topics need proof and credentials.`,`One page per service and per location.`,`Make contact easy.`],
quiz:["What does a high-trust health page need most?",["Qualified authors and accurate sourced content","Hidden keywords","Many popups","Stock reviews"],0,"Trust and accuracy are most important when health decisions are involved."]},

{id:"industry-playbooks-online",title:"Industry Playbooks: Online Businesses",time:10,
intro:`Online businesses have different goals: signups, subscriptions, ads or listings. Their SEO needs different page types and metrics.`,
secs:[
["Software as a service and B2B",`Target problem-based searches and decision-stage terms: use cases, integrations, alternatives and comparisons, pricing and templates. Support product-led pages with documentation and case studies. Long sales cycles mean you should measure leads and pipeline, not only traffic.`],
["Publishers and blogs",`Focus on speed, strong topic coverage, clear authors, corrections policy and good internal linking. Follow News and Discover guidelines when relevant. Refresh evergreen pages and keep ads from blocking content.`],
["Marketplaces and directories",`Listings pages are the product. Make each unique and helpful, use filters carefully, handle expired listings and add moderation to fight spam. Category and location pages often bring most traffic.`],
["Jobs and events",`Use JobPosting and Event structured data accurately, remove or mark expired items, and keep dates correct. Fast indexing matters for short-lived pages.`],
["Affiliate and review sites",`Original testing, photos, pros and cons and clear disclosure win. Thin product lists copied from vendors are a spam risk.`],
["Apps and tools",`Landing pages explain who the tool is for, with screenshots, features, pricing and reviews. Tool pages themselves can earn links if they are truly useful.`],
["Pick the right metrics",`Match goals to the model: signups, trials, applications, qualified leads or revenue per visit.`]
],
tips:[`Match page types to the buying stage.`,`Remove or flag expired listings.`,`Original testing beats copied reviews.`],
quiz:["What matters most for a marketplace listing page?",["Unique, helpful details","Copied vendor text","Hidden links","Duplicate pages"],0,"Each listing page should serve a real user need uniquely."]},

{id:"community-and-social-search",title:"Community, Forum and Social Search",time:8,
intro:`People increasingly search where real people talk: Reddit, Quora, YouTube, TikTok, Pinterest and Facebook groups. Being useful there brings visibility and trust.`,
secs:[
["Why communities matter",`Forum and discussion results appear often in Google, and people add 'reddit' to searches to find honest opinions. AI systems also cite community posts. Visibility there can reach people who ignore ordinary websites.`],
["Reddit, Quora and forums",`Answer questions with real expertise, disclose your affiliation, follow each community's rules and avoid link dropping. A helpful answer can bring both traffic and brand trust. Spammy promotion gets you banned.`],
["Video and visual platforms",`YouTube and TikTok are search engines for how-to and product topics. Use clear titles, captions and descriptions. Pinterest works like visual search, so use descriptive board and pin text, vertical images and keywords.`],
["Facebook groups and messaging",`In Bangladesh, Facebook groups and Messenger or WhatsApp are major discovery and sales channels. Be present with a real page, answer questions and make it easy to reach you.`],
["Social signals are not a direct ranking factor",`Likes and shares are not a direct Google ranking factor, but social content can bring links, mentions and branded searches.`],
["Own your audience",`Move interested people to channels you control, such as an email list or website, because platform rules and algorithms change.`]
],
tips:[`Be helpful first, promotional last.`,`Follow each community's rules.`,`Build owned channels.`],
quiz:["Are social shares a direct Google ranking factor?",["No, but they can help bring links and branded searches","Yes, the main factor","Yes, only on Facebook","Only for videos"],0,"Social activity can help indirectly, not as a direct signal."]},

{id:"seo-and-marketing-mix",title:"SEO and the Rest of Marketing",time:8,
intro:`SEO works best with other channels. Knowing how they connect makes you a more valuable strategist, not just a technician.`,
secs:[
["SEO and paid search",`Ads do not directly change organic rankings, but they test keywords and landing pages fast, protect brand terms and fill gaps while SEO grows. Share data both ways: ad search terms give keyword ideas.`],
["SEO and conversion optimization",`Traffic is worth little if visitors do not act. Improve page clarity, trust, forms, speed and calls to action. Test headlines and layouts, and measure key events.`],
["SEO and user experience",`Good design, readable text, easy navigation and accessible pages help users and often help performance. Do not let design hide content or slow the site.`],
["SEO and content marketing",`Plan content around audience needs across the funnel. Use one research process for blog posts, videos, emails and sales material.`],
["SEO and email",`Email brings repeat visitors, shares and feedback on topics. Use newsletter data to learn which subjects interest your readers.`],
["SEO and public relations",`Press coverage, interviews and awards bring links, mentions and brand searches. Coordinate with PR teams.`],
["Funnel and attribution",`Map content to awareness, consideration and decision. Use assisted conversions and surveys ('how did you find us?') to see how channels support each other.`]
],
tips:[`Ads do not rank pages organically.`,`Traffic needs conversion work.`,`Share data across channels.`],
quiz:["Does running Google Ads improve organic rankings directly?",["No","Yes, always","Only on mobile","Only for local businesses"],0,"Paid and organic results are separate, though paid data can guide SEO."]},

{id:"seo-strategy-and-forecasting",title:"SEO Strategy, Roadmaps and Forecasting",time:10,
intro:`A strategy turns many good ideas into an ordered plan with owners, deadlines and measures. This lesson shows how to plan, prioritize, communicate and forecast honestly.`,
secs:[
["Start with business goals",`Ask what the business needs: leads, sales, bookings or awareness. Translate goals into search opportunities, audience segments and priority pages. A plan that ignores the business model fails.`],
["Prioritize with a scoring method",`Score each task by <b>impact</b>, <b>confidence</b> and <b>effort</b> (for example ICE or RICE). Do quick, high-impact fixes first, such as indexing errors, broken pages and title improvements, then larger content and authority projects.`],
["Build a 90-day roadmap",`Month one: audit, tracking, technical fixes. Month two: key page improvements and content. Month three: link and authority work, measurement and adjustment. Assign an owner and a due date to every item.`],
["Work with other teams",`Write clear tickets for developers, briefs for writers and short summaries for managers. Explain the why, the expected result and the risk of doing nothing.`],
["Forecast honestly",`Estimate possible clicks from impressions, target positions and click-through rates, give a low, medium and high range, and state assumptions. Never promise rankings. Update the forecast with real data.`],
["Startups and small teams",`With little budget, focus on a narrow topic, one strong site, local or niche keywords, customer questions and useful content. Do fewer things well.`],
["Review and learn",`Hold a monthly review: what we did, what changed, what we learned, what is next. Keep the learning log updated. This habit is what builds expertise.`]
],
tips:[`Link every task to a business goal.`,`Give ranges, not promises.`,`Review monthly.`],
quiz:["What should a forecast include?",["A range and clear assumptions","A guaranteed rank","Only the best case","No numbers"],0,"Honest forecasts show uncertainty and state their assumptions."]}
]});
