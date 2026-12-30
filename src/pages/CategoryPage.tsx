import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { Breadcrumb } from '../components/Breadcrumb';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { CategoryIcon } from '../components/ToolIcons';
import { useSiteData } from '../context/SiteDataContext';

export const CategoryPage: React.FC<{ slug?: string }> = ({ slug }) => {
  const { data, navigate } = useSiteData();

  const publishedCategories = useMemo(
    () => data.categories.filter((c) => c.isPublished).sort((a, b) => a.order - b.order),
    [data.categories],
  );
  const publishedTools = useMemo(
    () => data.tools.filter((t) => t.isPublished),
    [data.tools],
  );

  if (!slug) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
        <SeoHead
          title="Kategori Tools – SKETZAPEDIA"
          description="Telusuri 5 kategori utama alat bantu online gratis di Sketzapedia: Bisnis, Konstruksi, Desain, Marketing, dan Keuangan."
          canonicalPath="/kategori"
        />
        <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Kategori' }]} />
        <h1 className="font-display text-3xl font-extrabold text-neutral-950 sm:text-4xl">
          Kategori Tools
        </h1>
        <p className="mt-3 max-w-2xl text-base text-neutral-600">
          Setiap kategori menghimpun alat bantu praktis yang saling melengkapi untuk alur kerja harian di Indonesia.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {publishedCategories.map((cat) => {
            const catTools = publishedTools.filter((t) => t.categoryId === cat.id);
            return (
              <a
                key={cat.id}
                href={`/kategori/${cat.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/kategori/${cat.slug}`);
                }}
                className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 transition-colors hover:border-lime-500"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime-100 text-lime-900 group-hover:bg-lime-400 transition-colors">
                    <CategoryIcon slug={cat.slug} className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-neutral-950">
                    {cat.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{cat.description}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4 text-xs font-semibold text-neutral-900">
                  <span className="tabular-nums text-neutral-500">{catTools.length} tools tersedia</span>
                  <span className="inline-flex items-center gap-1 group-hover:text-lime-800">
                    Buka Kategori
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    );
  }

  const category = publishedCategories.find((c) => c.slug === slug);
  if (!category) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-neutral-950">Kategori tidak ditemukan</h1>
        <button type="button" onClick={() => navigate('/kategori')} className="sk-btn-primary mt-6">
          Lihat Semua Kategori
        </button>
      </div>
    );
  }

  const tools = publishedTools
    .filter((t) => t.categoryId === category.id)
    .sort((a, b) => a.number.localeCompare(b.number));

  const relatedArticles = data.articles
    .filter((a) => a.status === 'published' && a.categoryId === category.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
      <SeoHead
        title={`${category.name} – Online Tools Gratis | SKETZAPEDIA`}
        description={category.description}
        canonicalPath={`/kategori/${category.slug}`}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Beranda', item: 'https://sketzapedia.com/' },
            { '@type': 'ListItem', position: 2, name: 'Kategori', item: 'https://sketzapedia.com/kategori' },
            { '@type': 'ListItem', position: 3, name: category.name },
          ],
        }}
      />

      <Breadcrumb
        items={[
          { label: 'Beranda', href: '/' },
          { label: 'Kategori', href: '/kategori' },
          { label: category.name },
        ]}
      />

      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lime-400 text-neutral-950">
          <CategoryIcon slug={category.slug} className="h-6 w-6" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-extrabold text-neutral-950 sm:text-4xl">
            {category.name}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-neutral-600">{category.description}</p>
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} categoryLabel={category.shortName} />
        ))}
      </div>

      <AdSlot placement="category" />

      {relatedArticles.length > 0 && (
        <section className="mt-14 border-t border-neutral-200 pt-10">
          <h2 className="font-display text-xl font-bold text-neutral-950">Panduan Terkait</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {relatedArticles.map((art) => (
              <a
                key={art.id}
                href={`/artikel/${art.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/artikel/${art.slug}`);
                }}
                className="rounded-xl border border-neutral-200 p-5 transition-colors hover:border-lime-500"
              >
                <h3 className="font-display text-base font-bold text-neutral-950">{art.title}</h3>
                <p className="mt-2 text-sm text-neutral-600 line-clamp-2">{art.excerpt}</p>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
