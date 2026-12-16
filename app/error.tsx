"use client";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return <div className="p-16 text-center"><h1 className="text-2xl font-bold">Something went wrong</h1><button onClick={reset} className="mt-4 rounded-lg bg-navy px-4 py-2 text-white">Try again</button></div>;
}
