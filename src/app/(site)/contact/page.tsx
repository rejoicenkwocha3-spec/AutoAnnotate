import { PageHero } from '@/components/ui';
import { ContactForm } from '@/components/Forms';
export const metadata = { title: 'Contact us' };
export default async function Page({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  const { kind } = await searchParams;
  const rows = [['Sales', 'Request a meeting using the form below.'], ['Support', 'support@autoannotate.app'], ['Media', 'media@autoannotate.app'], ['Careers', 'careers@autoannotate.app'], ['Expert community', 'experts@autoannotate.app'], ['Partners', 'partners@autoannotate.app']];
  return (<><PageHero eyebrow="Company" title="Contact us" />
    <section className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_2fr]"><div className="divide-y divide-ink/10">{rows.map(([a, b]) => <div key={a} className="py-5"><div className="eyebrow mb-1">{a}</div><div className="text-ink/70">{b}</div></div>)}</div>
      <div><h2 className="mb-2 text-[36px]">Talk to our team</h2><p className="mb-8 text-ink/60">Want to evaluate whether AutoAnnotate is right for your AI needs? Use the form.</p><ContactForm defaultKind={kind || 'sales'} /></div></section></>);
}
