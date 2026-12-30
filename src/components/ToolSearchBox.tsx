import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { ToolIcon } from './ToolIcons';

interface ToolSearchBoxProps {
  placeholder?: string;
  selectedCategoryId?: string;
  onCategoryChange?: (categoryId: string) => void;
  showCategoryFilter?: boolean;
}

export const ToolSearchBox: React.FC<ToolSearchBoxProps> = ({
  placeholder = 'Cari kalkulator atau generator (contoh: invoice, cat, cicilan)...',
  selectedCategoryId = 'all',
  onCategoryChange,
  showCategoryFilter = true,
}) => {
  const { data, navigate } = useSiteData();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [localCat, setLocalCat] = useState(selectedCategoryId);
  const blurTimer = useRef<number | null>(null);

  const activeCategory = onCategoryChange ? selectedCategoryId : localCat;
  const setCategory = onCategoryChange ?? setLocalCat;

  const publishedTools = useMemo(
    () => data.tools.filter((t) => t.isPublished),
    [data.tools],
  );

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishedTools
      .filter((t) => (activeCategory === 'all' ? true : t.categoryId === activeCategory))
      .filter((t) => {
        if (!q) return true;
        const cat = data.categories.find((c) => c.id === t.categoryId);
        return (
          t.title.toLowerCase().includes(q) ||
          t.shortDescription.toLowerCase().includes(q) ||
          t.slug.toLowerCase().includes(q) ||
          (cat?.name.toLowerCase().includes(q) ?? false)
        );
      })
      .slice(0, 7);
  }, [publishedTools, activeCategory, query, data.categories]);

  const handleSelectTool = (slug: string) => {
    setOpen(false);
    setQuery('');
    navigate(`/tools/${slug}`);
  };

  return (
    <div className="w-full">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            blurTimer.current = window.setTimeout(() => setOpen(false), 180);
          }}
          placeholder={placeholder}
          aria-label="Cari tools"
          className="w-full rounded-xl border border-neutral-300 bg-white py-3.5 pl-12 pr-11 text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-lime-600 focus:outline-none focus:ring-2 focus:ring-lime-500/20"
        />
        {query && (
          <button
            type="button"
            aria-label="Bersihkan pencarian"
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        {open && query.trim().length > 0 && (
          <div
            role="listbox"
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-lg"
            onMouseDown={() => {
              if (blurTimer.current) window.clearTimeout(blurTimer.current);
            }}
          >
            {matches.length === 0 ? (
              <div className="px-4 py-5 text-center text-sm text-neutral-500">
                Tidak ada tool yang cocok dengan &ldquo;{query}&rdquo;.
              </div>
            ) : (
              <ul className="divide-y divide-neutral-100">
                {matches.map((tool) => {
                  const cat = data.categories.find((c) => c.id === tool.categoryId);
                  return (
                    <li key={tool.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectTool(tool.slug)}
                        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-lime-50/70"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lime-100 text-lime-900">
                          <ToolIcon slug={tool.slug} className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-neutral-900">
                            {tool.title}
                          </p>
                          <p className="truncate text-xs text-neutral-500">
                            {cat?.shortName} · {tool.shortDescription}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-neutral-400" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
      </div>

      {showCategoryFilter && (
        <div
          className="mt-4 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter kategori tools"
        >
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-neutral-900 text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200/70'
            }`}
          >
            Semua Kategori
          </button>
          {data.categories
            .filter((c) => c.isPublished)
            .sort((a, b) => a.order - b.order)
            .map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategory(cat.id);
                  if (!onCategoryChange) {
                    navigate(`/kategori/${cat.slug}`);
                  }
                }}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-neutral-900 text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200/70'
                }`}
              >
                {cat.shortName}
              </button>
            ))}
        </div>
      )}
    </div>
  );
};
