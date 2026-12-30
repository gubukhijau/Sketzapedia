import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export const Header: React.FC = () => {
  const { data, currentPath, navigate } = useSiteData();
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerLinks = data.navigation
    .filter((item) => item.location === 'header' && item.isVisible)
    .sort((a, b) => a.order - b.order)
    .slice(0, 5);

  const handleLink = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLink('/');
          }}
          className="font-display text-lg font-extrabold tracking-tight text-neutral-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600 rounded"
        >
          SKETZA<span className="text-lime-600">PEDIA</span>
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-7">
          {headerLinks.map((item) => {
            const active =
              item.path === '/'
                ? currentPath === '/'
                : !item.path.includes('#') && currentPath.startsWith(item.path);
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.path);
                }}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 hover:text-neutral-950 ${
                  active
                    ? 'text-neutral-950 underline decoration-lime-500 decoration-2 underline-offset-8'
                    : 'text-neutral-600'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/tools"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/tools');
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-lime-400 px-4 py-2 text-xs font-semibold text-neutral-950 transition-colors hover:bg-lime-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600 focus-visible:ring-offset-2"
          >
            Explore All Tools
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-700 hover:bg-neutral-50 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-white px-5 py-4 md:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {headerLinks.map((item) => (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.path);
                }}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-50"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/tools"
              onClick={(e) => {
                e.preventDefault();
                handleLink('/tools');
              }}
              className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-lime-400 px-4 py-2.5 text-sm font-semibold text-neutral-950 hover:bg-lime-500"
            >
              Explore All Tools
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
