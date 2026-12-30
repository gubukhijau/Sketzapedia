import React, { useMemo, useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { ToolSearchBox } from '../components/ToolSearchBox';
import { useSiteData } from '../context/SiteDataContext';

export const ToolsDirectoryPage: React.FC = () => {
  const { data } = useSiteData();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  const publishedCategories = useMemo(
    () => data.categories.filter((c) => c.isPublished).sort((a, b) => a.order - b.order),
    [data.categories],
  );

  const filteredTools = useMemo(
    () =>
      data.tools
        .filter((t) => t.isPublished)
        .filter((t) => (selectedCategoryId === 'all' ? true : t.categoryId === selectedCategoryId))
        .sort((a, b) => a.number.localeCompare(b.number)),
    [data.tools, selectedCategoryId],
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
      <SeoHead
        title="Direktori 20 Online Tools Gratis – SKETZAPEDIA"
        description="Jelajahi seluruh 20 online tools gratis di Sketzapedia untuk bisnis, konstruksi, desain, marketing, dan kehidupan sehari-hari."
        canonicalPath="/tools"
      />
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Semua Tools' }]} />

      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-extrabold text-neutral-950 sm:text-4xl">
          Semua Online Tools
        </h1>
        <p className="mt-3 text-base text-neutral-600">
          Pilih alat bantu berdasarkan kebutuhan bisnis, konstruksi, desain, marketing, maupun perencanaan harian. Seluruh kalkulator berjalan gratis langsung di browser Anda.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-neutral-200 bg-[#f7f8f6] p-5 sm:p-6">
        <ToolSearchBox
          selectedCategoryId={selectedCategoryId}
          onCategoryChange={setSelectedCategoryId}
          showCategoryFilter
        />
      </div>

      <div className="mt-6 text-xs text-neutral-500 tabular-nums">
        Menampilkan {filteredTools.length} tools
        {selectedCategoryId !== 'all'
          ? ` dalam kategori ${publishedCategories.find((c) => c.id === selectedCategoryId)?.name ?? ''}`
          : ''}
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTools.map((tool) => (
          <ToolCard
            key={tool.id}
            tool={tool}
            categoryLabel={data.categories.find((c) => c.id === tool.categoryId)?.shortName}
          />
        ))}
      </div>
    </div>
  );
};
