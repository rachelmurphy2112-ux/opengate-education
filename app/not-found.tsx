import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0F1729] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <p className="text-8xl mb-6">📊</p>
        <h1 className="text-3xl font-bold text-[#F0F4FF] mb-3">Page Not Found</h1>
        <p className="text-[#8A9BB8] mb-8">
          This page doesn't exist or has moved. Head back to the platform to continue learning.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-[#F5A623] text-[#0F1729] font-bold hover:bg-[#E09610] transition-colors"
        >
          Back to InvestLearn
        </Link>
      </div>
    </div>
  );
}
