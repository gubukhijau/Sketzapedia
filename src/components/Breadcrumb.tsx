import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export const Breadcrumb: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  const { navigate } = useSiteData();
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-neutral-500">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />}
            {item.href && !isLast ? (
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.href!);
                }}
                className="transition-colors hover:text-neutral-900"
              >
                {item.label}
              </a>
            ) : (
              <span className={isLast ? 'font-medium text-neutral-900' : ''}>{item.label}</span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
