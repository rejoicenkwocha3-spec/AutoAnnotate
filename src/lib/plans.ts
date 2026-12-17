export type Plan = { id: 'free' | 'starter' | 'growth' | 'scale'; name: string; price: number; credits: number; blurb: string; features: string[]; link?: string };
export const PLANS: Plan[] = [
  { id: 'starter', name: 'Starter', price: 47, credits: 2000, blurb: 'For individual researchers and early prototypes.',
    features: ['2,000 AI annotation credits / month', '3 active projects', 'CSV & JSONL import / export', 'Rubric-based review', 'Email support'], link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER },
  { id: 'growth', name: 'Growth', price: 57, credits: 10000, blurb: 'For teams shipping specialised training data.',
    features: ['10,000 AI annotation credits / month', '15 active projects', 'Multi-reviewer calibration', 'Agreement & quality analytics', 'Priority support'], link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH },
  { id: 'scale', name: 'Scale', price: 97, credits: 50000, blurb: 'For labs running continuous data and eval pipelines.',
    features: ['50,000 AI annotation credits / month', 'Unlimited projects', 'Benchmark & eval suites', 'Audit trails & provenance export', 'Dedicated success manager'], link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE },
];
export const FREE_CREDITS = 100;
export const creditsFor = (plan: string) => (PLANS.find(p => p.id === plan)?.credits ?? FREE_CREDITS);
