import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'AutoAnnotate — Expert-grade data annotation for frontier AI', template: '%s · AutoAnnotate' },
  description: 'AutoAnnotate builds the labelled data, rubrics and evaluation sets that push the frontier. Rubric-guided AI annotation with human adjudication and full provenance.',
  icons: { icon: '/logo.png' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}><body>{children}</body></html>;
}
