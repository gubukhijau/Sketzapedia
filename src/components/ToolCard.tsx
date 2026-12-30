import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { Tool } from '../types';
import { ToolIcon } from './ToolIcons';

interface ToolCardProps {
  tool: Tool;
  categoryLabel?: string;
  variant?: 'default' | 'featured';
}

export const ToolCard: React.FC<ToolCardProps> = ({
  tool,
  categoryLabel,
  variant = 'default',
}) => {
  const { navigate } = useSiteData();

  return (
    <a
      href={`/tools/${tool.slug}`}
      onClick={(e) => {
        e.preventDefault();
        navigate(`/tools/${tool.slug}`);
      }}
      className={`group flex h-full flex-col rounded-xl border p-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600 ${
        variant === 'featured'
          ? 'border-neutral-200 bg-[#f7f8f6] hover:border-lime-500 hover:bg-white'
          : 'border-neutral-200 bg-white hover:border-lime-500'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-lime-100 text-lime-900 transition-colors group-hover:bg-lime-400">
          <ToolIcon slug={tool.slug} className="h-5 w-5" />
        </div>
        <ArrowUpRight
          className="h-4 w-4 text-neutral-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-900"
          aria-hidden="true"
        />
      </div>

      <div className="mt-4 flex items-center gap-1.5 text-xs text-neutral-500 tabular-nums">
        <span>{tool.number}</span>
        {categoryLabel && (
          <>
            <span aria-hidden="true">·</span>
            <span>{categoryLabel}</span>
          </>
        )}
      </div>

      <h3 className="mt-1.5 font-display text-base font-bold text-neutral-950 transition-colors group-hover:text-lime-900">
        {tool.title}
      </h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-neutral-600">
        {tool.shortDescription}
      </p>

      <span className="mt-4 inline-flex items-center text-xs font-semibold text-neutral-900 group-hover:text-lime-800">
        Buka Tool
      </span>
    </a>
  );
};
