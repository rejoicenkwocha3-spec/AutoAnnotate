'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Logo } from './Logo';
import { NAV } from '@/lib/site';

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-[84px] max-w-[1500px] items-center justify-between px-4 sm:px-6 md:px-[100px]">
        <Logo />
        <nav className="hidden items-center gap-1 xl:flex">
          {NAV.map(g => (
            <div key={g.label} className="group relative">
              <button className="flex items-center gap-1 px-4 py-6 text-[16px] text-ink/80 hover:text-ink">{g.label}
                <svg width="10" height="10" viewBox="0 0 10 10" className="transition-transform group-hover:rotate-180"><path d="M1 3l4 4 4-4" stroke="currentColor" fill="none" /></svg></button>
              <div className="invisible absolute left-1/2 top-[72px] w-[400px] -translate-x-1/2 rounded-2xl border border-ink/10 bg-white p-3 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                {g.items.map(i => (
                  <Link key={i.href} href={i.href} className="block rounded-xl px-4 py-3 hover:bg-paper">
                    <div className="text-[15px] font-normal">{i.title}</div><div className="text-[13px] text-ink/55">{i.desc}</div>
                  </Link>))}
              </div>
            </div>))}
          <Link href="/pricing" className="px-4 py-6 text-[16px] text-ink/80 hover:text-ink">Pricing</Link>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/login" className="btn-ghost whitespace-nowrap !px-4 !py-2.5 sm:!px-6 sm:!py-3.5">Sign in</Link>
          <Link href="/signup" className="btn-dark whitespace-nowrap !px-4 !py-2.5 sm:!px-6 sm:!py-3.5">Get started</Link>
          <button className="xl:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
            <svg width="32" height="32" viewBox="0 0 32 32"><path d="M5 11h22M9 16h18M13 21h14" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="max-h-[80vh] overflow-auto border-t border-ink/10 bg-paper px-6 pb-8 xl:hidden">
          {NAV.map(g => (
            <div key={g.label} className="py-4">
              <div className="eyebrow mb-2">{g.label}</div>
              {g.items.map(i => <Link key={i.href} onClick={() => setOpen(false)} href={i.href} className="block py-2 text-[20px]">{i.title}</Link>)}
            </div>))}
          <Link onClick={() => setOpen(false)} href="/pricing" className="block py-2 text-[20px]">Pricing</Link>
          <Link onClick={() => setOpen(false)} href="/login" className="block py-2 text-[20px]">Sign in</Link>
        </div>)}
    </header>
  );
}
