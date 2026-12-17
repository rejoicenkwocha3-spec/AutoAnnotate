import Link from 'next/link';
import { Logo } from './Logo';
import { FOOTER } from '@/lib/site';
import { NewsletterForm } from './Forms';

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="wrap py-20">
        <div className="eyebrow-dark mb-3">Get started</div>
        <h2 className="max-w-3xl text-[36px] leading-tight md:text-[48px]">How do you want to work with AutoAnnotate?</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            ['AI data annotation services', 'Accelerate model development with expert-grade, rubric-governed labelled data. Label, refine and evaluate domain-specific datasets with full provenance.', 'Talk to a data researcher', '/contact?kind=data'],
            ['Build specialised agents', 'Work with our team to build annotation and evaluation agents around your workflows, tested against criteria tied to measurable ROI.', 'Talk to a strategist', '/contact?kind=agents'],
            ['Join the expert community', 'Help shape the future of AI with your expertise. Contribute to research-grade projects, share domain insight and get rewarded.', 'Join now', '/expert-community'],
          ].map(([t, d, c, h]) => (
            <div key={t} className="card-dark flex flex-col rounded-2xl p-8">
              <h3 className="text-[24px]">{t}</h3><p className="mt-3 flex-1 text-[15px] leading-relaxed text-white/60">{d}</p>
              <Link href={h} className="btn-light mt-8 self-start">{c}</Link>
            </div>))}
        </div>
        <div className="mt-20 grid gap-12 border-t border-white/10 pt-14 lg:grid-cols-[1.3fr_3fr]">
          <div>
            <Logo light /><p className="mt-5 max-w-xs text-[14px] text-white/55">Join our newsletter — benchmark updates, expert research and reading groups.</p>
            <NewsletterForm />
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {FOOTER.map(c => (
              <div key={c.title}><div className="eyebrow-dark mb-4">{c.title}</div>
                <ul className="space-y-3">{c.links.map(([l, h]) => <li key={l}><Link href={h} className="text-[15px] text-white/75 hover:text-white">{l}</Link></li>)}</ul></div>))}
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-white/45">
          <div>© {new Date().getFullYear()} AutoAnnotate. All rights reserved.</div>
          <div className="flex gap-6"><Link href="/terms">Terms of Use</Link><Link href="/privacy">Privacy</Link><Link href="/cookies">Cookie Policy</Link><Link href="/login">Log in</Link></div>
        </div>
      </div>
    </footer>
  );
}
