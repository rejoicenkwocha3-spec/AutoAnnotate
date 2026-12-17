import Link from 'next/link';
export function Logo({ light = false, size = 40 }: { light?: boolean; size?: number }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="AutoAnnotate home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" className="h-[30px] w-auto sm:h-10" />
      <span className={`hidden min-[480px]:inline text-[19px] sm:text-[26px] font-normal tracking-tight ${light ? 'text-white' : 'text-ink'}`}>AutoAnnotate</span>
    </Link>
  );
}
