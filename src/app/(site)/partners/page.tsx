import { CTABand, PageHero } from '@/components/ui';
import { ContactForm } from '@/components/Forms';
export const metadata = { title: 'Partners' };
export default function Page() {
  return (<><PageHero eyebrow="Company" title="Partners" text="Organisations we work with — research labs, cloud platforms and domain-expert networks." />
    <section className="wrap grid gap-6 py-24 md:grid-cols-3">{['Research labs', 'Cloud & model platforms', 'Domain-expert networks'].map(t => <div key={t} className="rounded-2xl bg-white p-9 ring-1 ring-ink/10"><h3 className="text-[26px]">{t}</h3><p className="mt-3 text-ink/60">Joint research, co-published benchmarks and integrated workflows.</p></div>)}</section>
    <section className="wrap pb-24"><h2 className="mb-6 text-[34px]">Become a partner</h2><ContactForm defaultKind="partners" /></section><CTABand /></>);
}
