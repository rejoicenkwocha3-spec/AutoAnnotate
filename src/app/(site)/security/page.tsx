import { CTABand, Numbered, PageHero } from '@/components/ui';
export const metadata = { title: 'Security' };
export default function Page() {
  return (<><PageHero eyebrow="Company" title="Security" text="How we keep your data safe." />
    <section className="wrap py-24"><Numbered items={[['Tenant isolation', 'Every record is protected by PostgreSQL Row Level Security tied to your account.'], ['Encrypted in transit and at rest', 'TLS everywhere; managed encryption for database and storage.'], ['Server-side secrets', 'AI and payment credentials never reach the browser.'], ['Private storage', 'Uploaded datasets live in private, per-user storage folders.'], ['Verified payments', 'Plan changes are applied only after signed payment-provider confirmation.'], ['Audit trail', 'Usage events and label provenance are retained for review.']]} /></section><CTABand /></>);
}
