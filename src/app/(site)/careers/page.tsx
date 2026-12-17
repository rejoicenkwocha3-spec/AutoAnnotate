import Link from 'next/link';
import { CTABand, PageHero } from '@/components/ui';
export const metadata = { title: 'Careers' };
const roles = [['Research Engineer, Evaluation', 'Remote'], ['Full-stack Engineer', 'Remote'], ['Data Quality Lead', 'Remote'], ['Solutions Strategist', 'New York']];
export default function Page() {
  return (<><PageHero eyebrow="Company" title="Careers" text="Open roles and life at AutoAnnotate." />
    <section className="wrap py-24 divide-y divide-ink/10 border-y border-ink/10">{roles.map(([r, l]) => <Link key={r} href={`/contact?kind=support`} className="flex items-center justify-between py-7 hover:text-indigo"><span className="text-[26px]">{r}</span><span className="text-ink/50">{l} →</span></Link>)}</section><CTABand /></>);
}
