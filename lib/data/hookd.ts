export const CAMPAIGNS = [
  { id: 'c1', name: 'Launch Week', phase: 'Brand Awareness', dates: 'Apr 14–21', color: 'gld', status: 'Active' },
  { id: 'c2', name: 'Unbounce Switchers', phase: 'Audience Building', dates: 'Apr 22–29', color: 'grn', status: 'Scheduled' },
  { id: 'c3', name: 'vs Webflow', phase: 'Engagement & Trust', dates: 'Apr 30–May 6', color: 'tel', status: 'Scheduled' },
  { id: 'c4', name: 'Ship Fast', phase: 'Lead Generation', dates: 'May 7–14', color: 'stn', status: 'Draft' },
];

export const POSTS = [
  { id: 'p1', cid: 'c1', title: 'SDR time waste thread', body: 'Most SDRs spend 70% of their day on grunt work. Qualifying, data entry, finding emails...', ch: { x: true, tg: false, li: true, r: false }, score: 8.4, status: 'Published', date: 'Apr 14' },
  { id: 'p2', cid: 'c1', title: 'Hook Model explainer', body: 'The Hook Model is not just for consumer apps. Trigger → Action → Reward → Investment...', ch: { x: true, tg: true, li: false, r: false }, score: 7.8, status: 'Published', date: 'Apr 16' },
  { id: 'p3', cid: 'c1', title: 'Competitor comparison', body: 'The problem with Unbounce, Instapage, and HubSpot in one thread...', ch: { x: true, tg: false, li: true, r: true }, score: 8.1, status: 'Published', date: 'Apr 18' },
  { id: 'p4', cid: 'c2', title: 'Switching from Unbounce', body: 'What is the real cost of your landing page tool? Most teams only count the monthly fee...', ch: { x: true, tg: false, li: true, r: false }, score: 7.6, status: 'Draft', date: 'Apr 22' },
  { id: 'p5', cid: 'c2', title: 'Pipeline without BDR', body: 'Anyone else running pipeline without a BDR? We replaced 2 BDR headcount with hookd...', ch: { x: false, tg: false, li: false, r: true }, score: 7.2, status: 'Draft', date: 'Apr 25' },
  { id: 'p6', cid: 'c3', title: 'hookd vs Webflow', body: 'Webflow is beautiful. It just cannot identify who is visiting...', ch: { x: true, tg: true, li: true, r: false }, score: 8.7, status: 'Draft', date: 'Apr 30' },
  { id: 'p7', cid: 'c3', title: 'Intent vs presence', body: 'Traffic without intent data is just vanity...', ch: { x: true, tg: false, li: true, r: false }, score: 8.2, status: 'Draft', date: 'May 2' },
  { id: 'p8', cid: 'c3', title: 'Conversion rate thread', body: '3 things that doubled our conversion rate last quarter...', ch: { x: true, tg: true, li: false, r: true }, score: 9.1, status: 'Draft', date: 'May 5' },
  { id: 'p9', cid: 'c4', title: 'Ship Fast methodology', body: 'Launch, learn, iterate in 48 hours...', ch: { x: true, tg: true, li: true, r: false }, score: 7.9, status: 'Draft', date: 'May 7' },
  { id: 'p10', cid: 'c4', title: 'Lead gen without ads', body: 'How we generate 300+ qualified leads per month with $0 in paid ads...', ch: { x: true, tg: false, li: true, r: true }, score: 8.5, status: 'Draft', date: 'May 10' },
  { id: 's1', cid: null, title: 'Quick tip: ICP scoring', body: 'One simple ICP scoring framework that changed everything for our GTM team...', ch: { x: true, tg: false, li: false, r: false }, score: 7.1, status: 'Draft', date: 'Today' },
  { id: 's2', cid: null, title: 'Telegram for B2B leads', body: 'Most B2B teams ignore Telegram completely. Big mistake...', ch: { x: false, tg: true, li: false, r: false }, score: 6.8, status: 'Draft', date: 'Tomorrow' },
];

export const GROUPS = [
  {
    id: 'g1', name: 'April Product Hunt Launch', score: 8.6, status: 'Approved', date: 'Apr 22',
    ch: { x: true, tg: true, li: true, r: false },
    variants: {
      x: { body: 'We just launched on Product Hunt! Built hookd to replace the SDR grinding.', score: 8.4, status: 'Approved' },
      tg: { body: '🎉 VibeFunnel is live on Product Hunt! We built hookd because we were tired of grunt work manually.', score: 8.1, status: 'Approved' },
      li: { body: 'Excited to announce that hookd is live on Product Hunt today.', score: 9.1, status: 'Approved' },
    },
  },
  {
    id: 'g2', name: 'Competitor Teardown Series', score: 7.8, status: 'Draft', date: 'Apr 28',
    ch: { x: true, tg: false, li: true, r: true },
    variants: {
      x: { body: 'Hot take: most AI sales tools are just CRMs with a ChatGPT wrapper.', score: 7.6, status: 'Draft' },
      li: { body: 'I reviewed 12 AI sales automation platforms in the last 30 days.', score: 8.2, status: 'Draft' },
      r: { body: 'I tested AI SDR tools for 3 months as a founder. Honest review with actual numbers.', score: 7.5, status: 'Draft' },
    },
  },
];

export const LIVE_TRENDS = [
  { topic: 'AI SDR tools vs traditional BDR', angle: 'Controversial take on headcount', score: 9.1, hot: true, src: '#saasmarketing' },
  { topic: 'Webflow just raised $100M — what it means for SaaS GTM', angle: 'News hook with opinion', score: 8.8, hot: true, src: '@sweatystartup' },
  { topic: 'Why most B2B landing pages have a 1% conversion rate', angle: 'Pain point thread starter', score: 8.4, hot: false, src: 'r/SaaS' },
  { topic: 'How to build pipeline with 0 SDRs in 2026', angle: 'Contrarian GTM angle', score: 8.2, hot: true, src: 'Product Hunt daily' },
  { topic: 'The hidden cost of manual lead qualification', angle: 'ROI calculation thread', score: 7.9, hot: false, src: 'Clearbit Blog' },
];

export const BITE_SIGNALS = [
  { id: 'b1', name: 'u/grit_founder', handle: 'r/SaaS', role: 'Founder', co: 'Unknown', ch: 'Reddit', sType: 'intent', intentLvl: 1, score: 9.4, reason: 'Posted: "Finally ditching Unbounce — need something that tells us WHO is converting. Any recs?"', src: 'r/SaaS — alternative monitor', time: '14m', both: false },
  { id: 'b2', name: 'Marcus Wieser', handle: '@mwieser', role: 'Head of Growth', co: 'Luma Events', ch: 'X', sType: 'both', intentLvl: 1, score: 9.6, reason: 'Thread: "Spent 3h manually qualifying leads today" + Liked your SDR waste post', src: 'X — intent monitor + Cast content', time: '31m', both: true },
  { id: 'b3', name: 'Priya Nair', handle: 'linkedin.com/in/priyanair', role: 'CMO', co: 'Propify', ch: 'LI', sType: 'intent', intentLvl: 1, score: 8.8, reason: 'LinkedIn post: "We just posted a BDR role. Not sure we should. The SDR model feels broken."', src: 'LinkedIn — hiring SDR signal', time: '1h', both: false },
  { id: 'b4', name: 'Felix Wagner', handle: '@felixw_saas', role: 'Founder', co: 'Coldly.ai', ch: 'TG', sType: 'both', intentLvl: 2, score: 8.5, reason: 'TG: "Anyone using AI for outbound? Doing all prospecting manually." + Followed @vibefunnel', src: 'SaaS Founders Hub + Cast content', time: '2h', both: true },
  { id: 'b5', name: 'Julia Meier', handle: 'linkedin.com/in/juliameier', role: 'VP Marketing', co: 'Cloudly', ch: 'LI', sType: 'both', intentLvl: 2, score: 8.1, reason: 'Reacted to your LI pipeline post + Liked competitor teardown thread', src: 'Cast content + LinkedIn signal', time: '3h', both: true },
  { id: 'b6', name: 'Sara Kovac', handle: '@sarakovac', role: 'Founder', co: 'Stackd.io', ch: 'X', sType: 'intent', intentLvl: 2, score: 7.6, reason: "Retweeted \"pipeline without a sales team\" thread with \"This is exactly what we're figuring out\"", src: 'X — #saasmarketing monitor', time: '3h', both: false },
  { id: 'b7', name: 'Job: Head of Growth', handle: 'Rays.ai · LinkedIn Jobs', role: 'Job post', co: 'Rays.ai', ch: 'Jobs', sType: 'intent', intentLvl: 2, score: 7.4, reason: '"Head of Growth @ Rays.ai — own full GTM pipeline, lead qualification, BDR function." Scaling manually.', src: 'Job board — hiring growth/SDR', time: '4h', both: false },
  { id: 'b8', name: 'Dan Whitfield', handle: '@danwhit', role: 'Demand Gen', co: 'Segment Analytics', ch: 'X', sType: 'content', intentLvl: 3, score: 7.1, reason: 'Liked your post: "Lead gen without ads" thread', src: 'X — @vibefunnel content', time: '5h', both: false },
  { id: 'b9', name: 'Nina Bauer', handle: 'linkedin.com/in/nina', role: 'Growth Lead', co: 'Launchfast', ch: 'LI', sType: 'both', intentLvl: 2, score: 8.2, reason: 'Commented on your Ship Fast post + Active in r/startups GTM threads', src: 'Cast content + r/startups', time: '5h', both: true },
  { id: 'b10', name: 'James Park', handle: '@jpark_gtm', role: 'VP Growth', co: 'Fundflow', ch: 'X', sType: 'content', intentLvl: 3, score: 6.9, reason: 'Liked 3 posts, retweeted hookd vs Webflow thread', src: 'X — @vibefunnel content', time: '6h', both: false },
];

export const QUALIFY_ENRICH = [
  { id: 'qe1', name: 'Marcus Wieser', role: 'Head of Growth', co: 'Luma Events', ch: 'X', email: 'verified', linkedin: 'found', company: 'Series A, 40 employees', progress: 100, both: true, score: 9.6, funding: '$4.2M Series A (Jan 2026)', techStack: 'HubSpot · Webflow · Segment', recentPosts: ['X: "Manual lead qualification pain" (31m ago)', 'LI: Series A announcement (Jan 2026)'], adCampaigns: ['Google Ads: "Event software for teams" (active)'] },
  { id: 'qe2', name: 'Priya Nair', role: 'CMO', co: 'Propify', ch: 'LI', email: 'verified', linkedin: 'found', company: 'Series B, 85 employees', progress: 100, both: false, score: 8.8, funding: 'Series B', techStack: 'Salesforce · Marketo · Webflow', recentPosts: ['LI: SDR hiring debate post (1h ago)', 'LI: Q1 pipeline article (last month)'], adCampaigns: ['LinkedIn Ads: "Property management SaaS" (active)'] },
  { id: 'qe3', name: 'Felix Wagner', role: 'Founder', co: 'Coldly.ai', ch: 'TG', email: 'searching', linkedin: 'found', company: 'Bootstrapped, 12 employees', progress: 65, both: true, score: 8.5, funding: 'Bootstrapped', techStack: 'Unknown', recentPosts: ['TG: Manual prospecting question (2h ago)'], adCampaigns: [] },
  { id: 'qe4', name: 'Sara Kovac', role: 'Founder', co: 'Stackd.io', ch: 'X', email: 'verified', linkedin: 'found', company: 'Bootstrapped, 8 employees', progress: 100, both: false, score: 7.6, funding: 'Bootstrapped', techStack: 'Airtable · Notion · Stripe', recentPosts: ['X: "Bootstrapped to $50k MRR" (Apr 9)', 'LI: "Why I chose bootstrapped" (Apr 12)'], adCampaigns: [] },
];

export const QUALIFY_SCORE = [
  { id: 'qs1', name: 'Marcus Wieser', role: 'Head of Growth', co: 'Luma Events', ch: 'X', intentScore: 9.1, icpScore: 88, combined: 96, both: true, signals: ['Verified email', 'Series A', 'Pain post on X', 'Liked Cast content'] },
  { id: 'qs2', name: 'Priya Nair', role: 'CMO', co: 'Propify', ch: 'LI', intentScore: 8.8, icpScore: 82, combined: 87, both: false, signals: ['Series B', 'Questioned BDR model', 'Verified email'] },
  { id: 'qs3', name: 'Felix Wagner', role: 'Founder', co: 'Coldly.ai', ch: 'TG', intentScore: 8.2, icpScore: 78, combined: 89, both: true, signals: ['TG pain post', 'Followed @vibefunnel', 'Bootstrapped founder'] },
  { id: 'qs4', name: 'Nina Bauer', role: 'Growth Lead', co: 'Launchfast', ch: 'LI', intentScore: 7.8, icpScore: 81, combined: 84, both: true, signals: ['Cast comment', 'r/startups active', 'Verified email'] },
  { id: 'qs5', name: 'Sara Kovac', role: 'Founder', co: 'Stackd.io', ch: 'X', intentScore: 7.6, icpScore: 72, combined: 75, both: false, signals: ['Pipeline thread RT', 'Bootstrapped'] },
];

export const REACH_LEADS = [
  { id: 'r1', name: 'Marcus Wieser', role: 'Head of Growth', co: 'Luma Events', ch: 'X', score: 9.6, combined: 96, both: true, status: 'Hot', daysAgo: 1, reason: 'Posted about manual lead qualification pain on X + engaged with Cast content', ai: "Hey Marcus — saw your thread about 3 hours of manual qualification. That's literally the problem hookd was built for. We replaced that entire loop with intent signals + AI scoring. Worth a 10-min look?", responses: [{ from: 'them', text: 'Interesting timing — evaluating this for weeks. What does setup look like?', time: 'Apr 14, 3:22pm' }, { from: 'me', text: '5 min to connect sources, first signals same day. Happy to show you live.', time: 'Apr 14, 4:01pm' }], notes: 'Call Fri 3pm. Very interested.' },
  { id: 'r2', name: 'Priya Nair', role: 'CMO', co: 'Propify', ch: 'LI', score: 8.8, combined: 87, both: false, status: 'Hot', daysAgo: 2, reason: 'LinkedIn post questioning the BDR hiring model', ai: 'Hi Priya — your post about the broken SDR model resonated. We built hookd for exactly that scenario: pipeline without headcount. Happy to show how CMOs replace BDR pipelines with this.', responses: [{ from: 'them', text: 'Your SDR time waste post really resonated. Currently evaluating AI sales tools.', time: 'Apr 11, 11:22am' }], notes: '' },
  { id: 'r3', name: 'Felix Wagner', role: 'Founder', co: 'Coldly.ai', ch: 'TG', score: 8.5, combined: 89, both: true, status: 'Hot', daysAgo: 0, reason: 'Asked for GTM automation in Founders Hub + followed on X', ai: "Hey Felix — you mentioned doing all prospecting manually at 15 customers. That's exactly the stage where hookd pays off most. No BDR needed.", responses: [], notes: '' },
  { id: 'r4', name: 'Nina Bauer', role: 'Growth Lead', co: 'Launchfast', ch: 'LI', score: 8.2, combined: 84, both: true, status: 'Warm', daysAgo: 4, reason: 'Commented on Cast post + active in GTM threads', ai: "Hi Nina — loved your comment on our Ship Fast post. We noticed you're also active in GTM communities. Would love to show how hookd connects these intent signals to outreach.", responses: [], notes: '' },
  { id: 'r5', name: 'Sara Kovac', role: 'Founder', co: 'Stackd.io', ch: 'X', score: 7.6, combined: 75, both: false, status: 'Warm', daysAgo: 6, reason: 'Retweeted "pipeline without a sales team" thread', ai: "Hey Sara — you retweeted our pipeline-without-sales thread. Are you still figuring out the GTM motion? Happy to share how hookd automates the prospecting grind.", responses: [], notes: '' },
];

export const SOURCES_DATA = [
  { type: 'intent', name: 'r/SaaS — alternative threads', signal: 'Posts asking for tool alternatives', leads: 24, newToday: 8, icon: 'R', cls: 'cr' },
  { type: 'intent', name: 'LinkedIn — hiring SDR/BDR', signal: 'Job posts: SDR, BDR, sales dev', leads: 18, newToday: 3, icon: 'LI', cls: 'cl' },
  { type: 'intent', name: 'LinkedIn — competitor mentions', signal: '"replacing Unbounce / HubSpot"', leads: 31, newToday: 5, icon: 'LI', cls: 'cl' },
  { type: 'intent', name: 'SaaS Founders Hub TG', signal: 'GTM automation discussions', leads: 62, newToday: 7, icon: 'TG', cls: 'ct2' },
  { type: 'intent', name: 'r/startups — GTM questions', signal: 'Pipeline, lead gen questions', leads: 19, newToday: 4, icon: 'R', cls: 'cr' },
  { type: 'intent', name: 'G2 — Unbounce negative reviews', signal: '1–3 star reviews mentioning intent gap', leads: 11, newToday: 2, icon: 'G2', cls: 'b-gld' },
  { type: 'intent', name: 'Job boards — hiring Growth/SDR', signal: 'Companies scaling GTM manually', leads: 14, newToday: 3, icon: 'JB', cls: 'b-tel' },
  { type: 'intent', name: 'GTM Growth Hacks TG', signal: 'Growth automation discussions', leads: 28, newToday: 3, icon: 'TG', cls: 'ct2' },
  { type: 'content', name: '@vibefunnel (X)', signal: 'Followers, likes, replies on Cast posts', leads: 156, newToday: 12, icon: 'X', cls: 'cx' },
  { type: 'content', name: 'VibeFunnel Page (LI)', signal: 'Post reactions and comments', leads: 87, newToday: 5, icon: 'LI', cls: 'cl' },
  { type: 'content', name: 'VibeFunnel Official (TG)', signal: 'Group member activity', leads: 62, newToday: 4, icon: 'TG', cls: 'ct2' },
  { type: 'content', name: 'u/vibefunnel (Reddit)', signal: 'Post upvotes and comments', leads: 24, newToday: 2, icon: 'R', cls: 'cr' },
  { type: 'content', name: 'X — #saasmarketing', signal: 'Hashtag mentions and discussions', leads: 42, newToday: 9, icon: 'X', cls: 'cx' },
  { type: 'content', name: 'LinkedIn industry keywords', signal: '"AI sales automation" mentions', leads: 34, newToday: 6, icon: 'LI', cls: 'cl' },
];

export const SCRAPE_SRCS = [
  { id: 'ss1', name: '@unbounce followers', type: 'scrape', platform: 'X followers', leads: 284, newToday: 12, status: 'Active', freq: 'Daily', icon: 'X', cls: 'cx' },
  { id: 'ss2', name: '@webflow followers', type: 'scrape', platform: 'X followers', leads: 196, newToday: 8, status: 'Active', freq: 'Daily', icon: 'X', cls: 'cx' },
  { id: 'ss3', name: '#saasmarketing', type: 'scrape', platform: 'X hashtag', leads: 142, newToday: 24, status: 'Active', freq: 'Every 6h', icon: 'X', cls: 'cx' },
  { id: 'ss4', name: 'SaaS Founders Hub', type: 'scrape', platform: 'TG group', leads: 312, newToday: 7, status: 'Active', freq: 'Daily', icon: 'TG', cls: 'ct2' },
  { id: 'ss5', name: 'GTM Growth Hacks TG', type: 'scrape', platform: 'TG group', leads: 98, newToday: 4, status: 'Active', freq: 'Daily', icon: 'TG', cls: 'ct2' },
  { id: 'ss6', name: 'r/SaaS', type: 'scrape', platform: 'Reddit', leads: 87, newToday: 6, status: 'Active', freq: 'Daily', icon: 'R', cls: 'cr' },
  { id: 'ss7', name: '@leadpages followers', type: 'scrape', platform: 'X followers', leads: 74, newToday: 3, status: 'Active', freq: 'Daily', icon: 'X', cls: 'cx' },
  { id: 'ss8', name: '#growthmarketing', type: 'scrape', platform: 'X hashtag', leads: 63, newToday: 11, status: 'Paused', freq: 'Daily', icon: 'X', cls: 'cx' },
  { id: 'ss9', name: 'VibeFunnel LI Page', type: 'scrape', platform: 'LI page', leads: 87, newToday: 5, status: 'Active', freq: 'Every 6h', icon: 'LI', cls: 'cl' },
];

export const ALL_LEADS = [
  { id: 'xl1', name: 'Marcus Wieser', handle: '@mwieser', role: 'Head of Growth', co: 'Luma Events', ch: 'X', score: 9, status: 'Hot', email: 'verified', enriched: true, src: '@webflow followers', both: true, stage: 'reach', reason: 'Liked Cast post: "SDR time waste thread" + manually qualifying leads complaint' },
  { id: 'xl2', name: 'Sara Kovac', handle: '@sarakovac', role: 'Founder', co: 'Stackd.io', ch: 'X', score: 8, status: 'Hot', email: 'verified', enriched: true, src: '#saasmarketing', both: false, stage: 'reach', reason: "Retweeted \"pipeline without a sales team\" — \"This is exactly what we're figuring out\"" },
  { id: 'xl3', name: 'Tom Brennan', handle: '@tombrennan', role: 'GTM Engineer', co: 'Rays.ai', ch: 'X', score: 7, status: 'Warm', email: 'pending', enriched: false, src: '@unbounce followers', both: false, stage: 'leads', reason: 'Follows @unbounce — GTM-focused profile, active in #saasmarketing' },
  { id: 'tl1', name: 'Alex K.', handle: '@alexk', role: 'Founder', co: 'AppRoute', ch: 'TG', score: 8, status: 'Hot', email: 'verified', enriched: true, src: 'SaaS Founders Hub', both: false, stage: 'qualify', reason: 'Asked about AI-powered lead gen in SaaS Founders Hub' },
  { id: 'tl6', name: 'Felix Wagner', handle: '@felixw', role: 'Founder', co: 'Coldly.ai', ch: 'TG', score: 9, status: 'Hot', email: 'verified', enriched: true, src: 'SaaS Founders Hub', both: true, stage: 'reach', reason: 'Explicitly asked "Anyone using AI for outbound? Doing all prospecting manually" + followed @vibefunnel' },
  { id: 'll1', name: 'Marcus Wieser', handle: 'linkedin.com/in/mwieser', role: 'Head of Growth', co: 'Luma Events', ch: 'LI', score: 9, status: 'Hot', email: 'verified', enriched: true, src: 'Reacted to Cast post: Hook Model', both: true, stage: 'reach', reason: 'Reacted to Hook Model post + active on pipeline automation articles' },
  { id: 'll2', name: 'Priya Nair', handle: 'linkedin.com/in/priyanair', role: 'CMO', co: 'Propify', ch: 'LI', score: 8, status: 'Warm', email: 'verified', enriched: true, src: 'Commented on vs Webflow thread', both: false, stage: 'reach', reason: "Commented: \"We're actively evaluating AI sales tools after our BDR experiment failed\"" },
  { id: 'rl1', name: 'u/grit_founder', handle: 'reddit.com/u/grit_founder', role: 'Founder', co: 'r/SaaS', ch: 'Reddit', score: 9, status: 'Hot', email: 'searching', enriched: false, src: 'r/SaaS', both: false, stage: 'leads', reason: 'Posted: "Finally ditching Unbounce — need something that tells us WHO is converting. Any recs?"' },
  { id: 'rl2', name: 'u/saasbuilder99', handle: 'reddit.com/u/saasbuilder99', role: 'Founder', co: 'r/startups', ch: 'Reddit', score: 8, status: 'Hot', email: 'searching', enriched: false, src: 'r/startups', both: false, stage: 'leads', reason: 'Asked about Unbounce alternatives — comparing 4 tools, ready to switch' },
  { id: 'rl5', name: 'u/headofgtm', handle: 'reddit.com/u/headofgtm', role: 'Head of GTM', co: 'r/SaaS', ch: 'Reddit', score: 9, status: 'Hot', email: 'searching', enriched: false, src: 'r/SaaS', both: false, stage: 'leads', reason: 'Commented on hookd vs Webflow — "This is exactly the gap I\'ve been trying to fill"' },
];

export const TEAM_MEMBERS = [
  { name: 'Shant K.', email: 'shant@vibefunnel.com', role: 'Admin', initials: 'SK', gold: true, status: 'Active' },
  { name: 'Alex M.', email: 'alex@vibefunnel.com', role: 'Operator', initials: 'AM', gold: false, status: 'Active' },
  { name: 'Jordan P.', email: 'jordan@vibefunnel.com', role: 'Viewer', initials: 'JP', gold: false, status: 'Pending' },
];

export const INTEGRATIONS = [
  { name: 'HubSpot', desc: 'CRM sync — contacts + deals', connected: true, icon: '🔗' },
  { name: 'Salesforce', desc: 'Push qualified leads', connected: false, icon: '⚡' },
  { name: 'Apollo.io', desc: 'Email finding + enrichment', connected: true, icon: '🎯' },
  { name: 'Lemlist', desc: 'Email sequence automation', connected: false, icon: '📧' },
  { name: 'Slack', desc: '#hookd-alerts · Connected ✓', connected: true, icon: '💬' },
  { name: 'Calendly', desc: 'Booking link in openers', connected: true, icon: '📅' },
  { name: 'Google Sheets', desc: 'Export pipeline data', connected: false, icon: '📊' },
];

export const BILLING_HISTORY = [
  { date: 'Apr 1, 2026', desc: 'Standard plan · Founders rate', amount: '€5.00', credits: '+1,000' },
  { date: 'Mar 1, 2026', desc: 'Standard plan · Founders rate', amount: '€5.00', credits: '+1,000' },
  { date: 'Feb 1, 2026', desc: 'Standard plan · Founders rate', amount: '€5.00', credits: '+1,000' },
  { date: 'Jan 15, 2026', desc: 'Credit pack — 500 extra', amount: '€12.00', credits: '+500' },
];

export const MATERIALS = [
  { name: 'hookd-pitch-deck-v3.pdf', type: 'Pitch deck', size: '2.4 MB', uploaded: 'Apr 10', processed: true },
  { name: 'vibefunnel-case-study-acme.pdf', type: 'Case study', size: '890 KB', uploaded: 'Apr 5', processed: true },
  { name: 'product-one-pager-q2.pdf', type: 'Product one-pager', size: '340 KB', uploaded: 'Mar 28', processed: true },
];
