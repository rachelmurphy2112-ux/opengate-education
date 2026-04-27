'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#0F1729] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <p className="text-7xl mb-6">⚠️</p>
        <h1 className="text-2xl font-bold text-[#F0F4FF] mb-3">Something went wrong</h1>
        <p className="text-[#8A9BB8] mb-8">An unexpected error occurred. Try again or go back to the home page.</p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={reset}
            className="px-6 py-3 rounded-xl border border-[#243050] text-[#8A9BB8] hover:text-[#F0F4FF] hover:border-[#4A5A78] transition-all font-medium"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-[#F5A623] text-[#0F1729] font-bold hover:bg-[#E09610] transition-colors"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
