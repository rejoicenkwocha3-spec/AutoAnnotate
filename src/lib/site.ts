export const NAV = [
  { label: 'Capabilities', items: [
    { title: 'How it works', desc: 'Research-led annotation and evaluation workflows', href: '/how-it-works' },
    { title: 'Data annotation', desc: 'Expert-grade labelled datasets, at machine speed', href: '/data-annotation' },
    { title: 'Use cases', desc: 'See how teams improve their models with better labels', href: '/use-cases' },
    { title: 'Specialized agents', desc: 'Custom annotation agents built around your rubric', href: '/specialized-agents' },
    { title: 'Customer stories', desc: 'Real-world results from production deployments', href: '/customer-stories' },
    { title: 'Public sector', desc: 'Auditable annotation for regulated missions', href: '/public-sector' },
  ] },
  { label: 'Research', items: [
    { title: 'Research hub', desc: 'Our latest papers and data-centric AI findings', href: '/research' },
    { title: 'Leaderboards', desc: 'Compare annotation strategies across benchmarks', href: '/leaderboard' },
    { title: 'Open benchmark grants', desc: 'Funding for open evaluation work', href: '/research#grants' },
  ] },
  { label: 'Resources', items: [
    { title: 'Resource library', desc: 'Guides, papers and templates for data-centric AI', href: '/resources' },
    { title: 'Events', desc: 'Upcoming talks, workshops and conferences', href: '/events' },
    { title: 'Reading group', desc: 'AI discussions for researchers and practitioners', href: '/reading-group' },
    { title: 'Blog', desc: 'News, updates and perspectives from our team', href: '/blog' },
  ] },
  { label: 'Company', items: [
    { title: 'About', desc: 'Our mission, story and values', href: '/company' },
    { title: 'Careers', desc: 'Open roles and life at our company', href: '/careers' },
    { title: 'Press', desc: 'Media resources and announcements', href: '/press' },
    { title: 'Partners', desc: 'Organisations we work with', href: '/partners' },
    { title: 'Security', desc: 'How we keep your data safe', href: '/security' },
    { title: 'Contact us', desc: 'Get in touch with our team', href: '/contact' },
    { title: 'Join our expert community', desc: 'Get paid to shape safer, smarter AI', href: '/expert-community' },
  ] },
];

export const FOOTER = [
  { title: 'Capabilities', links: [['How it works', '/how-it-works'], ['Data annotation', '/data-annotation'], ['Specialized agents', '/specialized-agents'], ['Use cases', '/use-cases'], ['Customer stories', '/customer-stories'], ['Public sector', '/public-sector']] },
  { title: 'Research', links: [['Research hub', '/research'], ['AI leaderboard', '/leaderboard'], ['Open benchmark grants', '/research#grants']] },
  { title: 'Resources', links: [['Resource library', '/resources'], ['Events', '/events'], ['Reading group', '/reading-group'], ['Blog', '/blog']] },
  { title: 'Company', links: [['About', '/company'], ['Careers', '/careers'], ['Press', '/press'], ['Partners', '/partners'], ['Security', '/security'], ['Contact us', '/contact'], ['FAQs', '/faq'], ['Pricing', '/pricing']] },
];

export const PAPERS = [
  { tag: 'Research paper', title: 'Rubric-guided LLM annotation: agreement with expert panels across 12 domains', href: '/research' },
  { tag: 'Benchmark', title: 'Annotation strategy benchmark: zero-shot vs. rubric-conditioned vs. ensembled labelling', href: '/leaderboard' },
  { tag: 'Research paper', title: 'Calibrating reviewers: measuring and correcting systematic bias in human labels', href: '/research' },
  { tag: 'Blog', title: 'Why label noise, not model size, is the bottleneck for specialised classifiers', href: '/blog' },
  { tag: 'Research paper', title: 'Learning from less: fine-tuning on 500 adjudicated labels versus 50,000 raw ones', href: '/research' },
  { tag: 'Research paper', title: 'Failure modes of evaluation rubrics and how to diagnose them automatically', href: '/research' },
  { tag: 'Blog', title: 'Building a gold set: a practical guide to adjudication and provenance', href: '/blog' },
];

export const FINDINGS = [
  { tag: 'Annotation research', isNew: true, title: 'Rubric-conditioned labelling at low cost', desc: 'Better guidelines beat bigger models — measured across five label schemas.' },
  { tag: 'Evaluation research', title: 'Rubric failure-mode taxonomy', desc: 'A diagnostic framework for when annotation guidelines silently break down.' },
  { tag: 'Domain agents', title: 'Benchmarking annotators in claims triage', desc: 'Environment-first evaluation for labelling agents in a high-stakes domain.' },
];

export const LEADERBOARDS = [
  { slug: 'sentiment', topic: 'Text classification', title: 'Sentiment Gold-100', desc: 'Measures agreement with adjudicated labels on 100 ambiguous product reviews.', metric: 'By agreement (κ)', rows: [['Ensemble ×3 + rubric', '0.91'], ['Rubric-conditioned', '0.88'], ['Few-shot (8 examples)', '0.83'], ['Zero-shot', '0.74'], ['Keyword baseline', '0.52']] },
  { slug: 'intent', topic: 'Conversational AI', title: 'Intent Routing 2.0', desc: 'Evaluates multi-turn intent labelling across 24 support intents.', metric: 'By macro-F1', rows: [['Ensemble ×3 + rubric', '92.4%'], ['Rubric-conditioned', '89.1%'], ['Few-shot (8 examples)', '85.7%'], ['Zero-shot', '78.3%'], ['Keyword baseline', '61.0%']] },
  { slug: 'moderation', topic: 'Safety & alignment', title: 'Policy Moderation Set', desc: 'Measures how consistently annotators apply a 12-clause content policy.', metric: 'By precision@policy', rows: [['Ensemble ×3 + rubric', '94.0%'], ['Rubric-conditioned', '90.6%'], ['Few-shot (8 examples)', '84.2%'], ['Zero-shot', '76.9%'], ['Keyword baseline', '58.8%']] },
  { slug: 'ner', topic: 'Information extraction', title: 'Entity Extraction Lab', desc: 'Evaluates span-level labelling for people, products and organisations.', metric: 'By span F1', rows: [['Ensemble ×3 + rubric', '88.9%'], ['Rubric-conditioned', '85.0%'], ['Few-shot (8 examples)', '80.4%'], ['Zero-shot', '71.2%'], ['Regex baseline', '49.5%']] },
  { slug: 'preference', topic: 'Preference data', title: 'Pairwise Preference 1.0', desc: 'Measures agreement with expert panels on response-ranking tasks.', metric: 'By win-rate match', rows: [['Ensemble ×3 + rubric', '86.2%'], ['Rubric-conditioned', '83.5%'], ['Few-shot (8 examples)', '79.0%'], ['Zero-shot', '72.4%'], ['Length heuristic', '55.1%']] },
  { slug: 'triage', topic: 'Enterprise workflows', title: 'Claims Triage Bench', desc: 'Evaluates auditable severity labelling using incomplete, distributed evidence.', metric: 'By pass@1', rows: [['Ensemble ×3 + rubric', '71.8%'], ['Rubric-conditioned', '66.3%'], ['Few-shot (8 examples)', '58.9%'], ['Zero-shot', '49.6%'], ['Rules baseline', '38.2%']] },
];

export const EVENTS = [
  ['Mar 12', 'Workshop', 'Designing rubrics that survive contact with real data', 'Virtual'],
  ['Apr 03', 'Talk', 'Measuring annotator agreement beyond Cohen’s kappa', 'San Francisco'],
  ['Apr 24', 'Conference booth', 'Data-centric AI summit', 'New York'],
  ['May 15', 'Webinar', 'From weak labels to gold sets: an adjudication walkthrough', 'Virtual'],
];
export const POSTS = [
  ['Guide', 'A practical guide to writing annotation guidelines models can actually follow'],
  ['Research', 'What 1.2M adjudicated labels taught us about reviewer drift'],
  ['Product', 'Introducing multi-reviewer calibration and agreement analytics'],
  ['Engineering', 'Structured outputs: how we keep LLM labels schema-valid at scale'],
  ['Guide', 'Gold sets 101: how many labels do you really need?'],
  ['Research', 'When confidence scores lie: calibrating model-assigned certainty'],
];
export const PRESS = [
  ['Press release', 'AutoAnnotate launches rubric-guided annotation for frontier AI teams', 'Coming soon'],
  ['In the news', 'Why data quality, not data volume, is the new frontier for model builders', 'Coming soon'],
  ['Press release', 'AutoAnnotate announces open evaluation grants programme', 'Coming soon'],
];
export const FAQS = [
  ['What is AutoAnnotate?', 'AutoAnnotate is a platform for building expert-grade labelled datasets and evaluation sets. AI models propose labels against your rubric, reviewers adjudicate, and every decision is stored with provenance.'],
  ['How do credits work?', 'One credit is used for every item the AI annotates. Credits reset monthly with your plan. New accounts start with 100 free credits.'],
  ['Which AI model powers the annotations?', 'Annotations are generated by Google Gemini using structured outputs, validated server-side against your label schema before they are stored.'],
  ['Can I review and override AI labels?', 'Yes. Every item can be accepted or overridden by a human reviewer. Reviewed labels are tracked separately for agreement analysis.'],
  ['Where is my data stored?', 'In your own isolated workspace on Supabase PostgreSQL with Row Level Security — other customers can never read your data.'],
  ['How do I upgrade or cancel?', 'Choose a plan on the pricing page or the billing page inside the app. Contact support to cancel or change plans.'],
  ['What formats can I import and export?', 'Import CSV, TXT (one item per line) and JSONL. Export your labelled data as CSV or JSONL at any time.'],
];

export const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
export const POST_BODY = (title: string) => [
  `${title} is a question we keep returning to when teams ask why their model plateaus despite more data.`,
  'The short answer: most gains come from tightening the definition of the task, not from adding volume. Ambiguous guidelines produce inconsistent labels, and inconsistent labels cap what any model can learn.',
  'A practical workflow: write the rubric first, label a small adjudicated gold set, measure agreement between annotators and the model, then expand only the slices where agreement is low.',
  'AutoAnnotate supports each step — rubric-conditioned AI labelling, human review with override tracking, and agreement analytics per project — so the loop from guideline to measured quality is short.',
];
