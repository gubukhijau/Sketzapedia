import React, { Suspense, useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { Breadcrumb } from '../components/Breadcrumb';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { useSiteData } from '../context/SiteDataContext';
import { formatDateId } from '../lib/format';
import { TOOL_COMPONENTS } from '../tools/ToolRegistry';

export const ToolDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { data, navigate } = useSiteData();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const tool = data.tools.find((t) => t.slug === slug && t.isPublished);

  const category = useMemo(
    () => (tool ? data.categories.find((c) => c.id === tool.categoryId) : undefined),
    [data.categories, tool],
  );

  const relatedTools = useMemo(() => {
    if (!tool) return [];
    const sameCat = data.tools.filter((t) => t.isPublished && t.categoryId === tool.categoryId && t.id !== tool.id);
    if (sameCat.length >= 3) return sameCat.slice(0, 3);
    const others = data.tools.filter((t) => t.isPublished && t.id !== tool.id && !sameCat.some((s) => s.id === t.id));
    return [...sameCat, ...others].slice(0, 3);
  }, [data.tools, tool]);

  const relatedArticles = useMemo(() => {
    if (!tool) return [];
    return data.articles
      .filter((a) => a.status === 'published' && a.categoryId === tool.categoryId)
      .slice(0, 3);
  }, [data.articles, tool]);

  if (!tool) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-neutral-950">Tool tidak ditemukan</h1>
        <button type="button" onClick={() => navigate('/tools')} className="sk-btn-primary mt-6">
          Lihat Semua Tools
        </button>
      </div>
    );
  }

  const ActiveTool = TOOL_COMPONENTS[tool.slug];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: tool.title,
      url: `https://sketzapedia.com/tools/${tool.slug}`,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      description: tool.seoDescription || tool.shortDescription,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'IDR' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: 'https://sketzapedia.com/' },
        { '@type': 'ListItem', position: 2, name: category?.name ?? 'Tools', item: category ? `https://sketzapedia.com/kategori/${category.slug}` : 'https://sketzapedia.com/tools' },
        { '@type': 'ListItem', position: 3, name: tool.title },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 sm:py-10 lg:px-8">
      <SeoHead
        title={tool.seoTitle || `${tool.title} Gratis – SKETZAPEDIA`}
        description={tool.seoDescription || tool.shortDescription}
        canonicalPath={`/tools/${tool.slug}`}
        structuredData={jsonLd}
      />

      <Breadcrumb
        items={[
          { label: 'Beranda', href: '/' },
          { label: category?.name ?? 'Tools', href: category ? `/kategori/${category.slug}` : '/tools' },
          { label: tool.title },
        ]}
      />

      <div className="max-w-3xl">
        <p className="text-xs font-medium text-neutral-500 tabular-nums">
          {tool.number} · {category?.name ?? 'Alat Bantu Online'}
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-neutral-950 sm:text-4xl">
          {tool.title}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">{tool.intro}</p>
      </div>

      {/* Main Interactive Tool Application */}
      <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7">
        <Suspense
          fallback={
            <div className="py-14 text-center text-sm text-neutral-500">
              Memuat kalkulator...
            </div>
          }
        >
          {ActiveTool ? (
            <ActiveTool />
          ) : (
            <div className="py-10 text-center text-sm text-neutral-500">
              Komponen tool belum tersedia.
            </div>
          )}
        </Suspense>
      </section>

      {/* Ad placement placed well below tool action controls */}
      <AdSlot placement="tool" />

      {/* Documentation & Methodology */}
      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          {tool.instructions.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-bold text-neutral-950">Cara Menggunakan</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-neutral-700">
                {tool.instructions.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </section>
          )}

          <section>
            <h2 className="font-display text-xl font-bold text-neutral-950">Contoh Penggunaan</h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">{tool.exampleUsage}</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-neutral-950">Rumus & Metodologi</h2>
            <p className="mt-2 rounded-xl border border-neutral-200 bg-[#f7f8f6] p-4 font-mono text-xs leading-relaxed text-neutral-800">
              {tool.formulaNote}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-neutral-950">Batasan & Asumsi</h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{tool.assumptions}</p>
          </section>
        </div>

        <div className="space-y-6 lg:col-span-5">
          {tool.faqs.length > 0 && (
            <section className="rounded-xl border border-neutral-200 bg-white p-6">
              <h2 className="font-display text-lg font-bold text-neutral-950">FAQ {tool.title}</h2>
              <div className="mt-4 divide-y divide-neutral-200">
                {tool.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-3 py-3.5 text-left text-sm font-semibold text-neutral-900 cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown className={`h-4 w-4 shrink-0 text-neutral-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isOpen && <p className="pb-3.5 text-sm leading-relaxed text-neutral-600">{faq.answer}</p>}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {relatedArticles.length > 0 && (
            <section className="rounded-xl border border-neutral-200 bg-[#f7f8f6] p-6">
              <h2 className="font-display text-lg font-bold text-neutral-950">Artikel Terkait</h2>
              <ul className="mt-4 space-y-4">
                {relatedArticles.map((art) => (
                  <li key={art.id} className="border-b border-neutral-200 pb-3 last:border-0 last:pb-0">
                    <a
                      href={`/artikel/${art.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/artikel/${art.slug}`);
                      }}
                      className="block group"
                    >
                      <p className="text-sm font-semibold text-neutral-900 group-hover:text-lime-800">{art.title}</p>
                      <p className="mt-1 text-xs text-neutral-500">{formatDateId(art.publishedAt)} · {art.readTimeMinutes} menit baca</p>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="mt-16 border-t border-neutral-200 pt-10">
          <h2 className="font-display text-2xl font-bold text-neutral-950">Tools Terkait</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((rt) => (
              <ToolCard
                key={rt.id}
                tool={rt}
                categoryLabel={data.categories.find((c) => c.id === rt.categoryId)?.shortName}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
