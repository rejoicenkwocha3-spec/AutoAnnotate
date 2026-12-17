'use client';
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center"><h1 className="text-[40px]">Something went wrong</h1><button onClick={reset} className="btn-dark mt-8">Try again</button></div>;
}
