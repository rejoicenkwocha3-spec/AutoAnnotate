import { CTABand, PageHero } from '@/components/ui';
import { FAQS } from '@/lib/site';
export const metadata = { title: 'FAQs' };
export default function Page() {
  return (<><PageHero eyebrow="Company" title="Frequently asked questions" />
    <section className="wrap max-w-[900px] py-20">{FAQS.map(([q, a]) => <details key={q} className="border-b border-ink/10 py-6"><summary className="cursor-pointer list-none text-[24px]">{q}</summary><p className="mt-3 text-ink/65">{a}</p></details>)}</section><CTABand /></>);
}
