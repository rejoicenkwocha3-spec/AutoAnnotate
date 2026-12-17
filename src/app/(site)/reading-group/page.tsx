import { CTABand, PageHero } from '@/components/ui';
import { NewsletterForm } from '@/components/Forms';
export const metadata = { title: 'Reading group' };
export default function Page() {
  return (<><PageHero eyebrow="Resources" title="Reading group" text="AI discussions for researchers and practitioners. Every two weeks we read and debate one paper on evaluation, data quality or agents." />
    <section className="wrap grid gap-10 py-24 md:grid-cols-2"><div><h2 className="text-[34px]">How it works</h2><ul className="mt-6 space-y-4 text-ink/65"><li>A paper is announced a week ahead.</li><li>A volunteer presents for 15 minutes; the rest is open discussion.</li><li>Notes and a reading list are shared with everyone afterwards.</li></ul></div>
      <div className="rounded-2xl bg-navy p-10 text-white"><h3 className="text-[26px]">Get the next invite</h3><NewsletterForm /></div></section><CTABand /></>);
}
