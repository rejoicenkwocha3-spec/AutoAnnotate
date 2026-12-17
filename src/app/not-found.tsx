import Link from 'next/link';
export default function NotFound() {
  return <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center"><div className="eyebrow">404</div><h1 className="mt-4 text-[48px]">Page not found</h1><Link href="/" className="btn-dark mt-8">Back home</Link></div>;
}
