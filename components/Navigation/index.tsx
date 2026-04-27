'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface Crumb {
  label: string;
  href?: string;
}

interface NavigationProps {
  breadcrumbs?: Crumb[];
}

export default function Navigation({ breadcrumbs }: NavigationProps) {
  return (
    <nav className="sticky top-0 z-40 bg-[#0F1729]/90 backdrop-blur-sm border-b border-[#243050]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 text-[#F5A623] font-bold text-lg hover:opacity-80 transition-opacity">
            <span className="text-xl">📊</span>
            <span className="hidden sm:inline">InvestLearn</span>
          </Link>

          {breadcrumbs && breadcrumbs.length > 0 && (
            <>
              {breadcrumbs.map((crumb, i) => (
                <span key={i} className="flex items-center gap-2">
                  <span className="text-[#4A5A78]">/</span>
                  {crumb.href ? (
                    <Link href={crumb.href} className="text-sm text-[#8A9BB8] hover:text-[#F0F4FF] transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-sm text-[#F0F4FF] font-medium truncate max-w-[180px]">{crumb.label}</span>
                  )}
                </span>
              ))}
            </>
          )}
        </div>

        <Link
          href="/"
          className="text-xs text-[#8A9BB8] hover:text-[#F0F4FF] transition-colors hidden sm:block"
        >
          All Paths
        </Link>
      </div>
    </nav>
  );
}
