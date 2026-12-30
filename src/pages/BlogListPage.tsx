import React, { useMemo, useState } from 'react';
import { AdSlot } from '../components/AdSlot';
import { Breadcrumb } from '../components/Breadcrumb';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import { formatDateId } from '../lib/format';

export const BlogListPage: React.FC = () => {
  const { data, navigate } = useSiteData();
  const [catFilter, setCatFilter] = useState('all');

  const articles = useMemo(
    () =>
      data.articles
        .filter((a) => a.status === 'published')
        .filter((a) => (catFilter === 'all' ? true : a.categoryId === catFilter))
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    [data.articles, catFilter],
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
      <SeoHead
        title="Artikel & Panduan Praktis – SKETZAPEDIA"
        description="Kumpulan artikel orisinal seputar surat penawaran harga, invoice, kalkulasi keuntungan usaha, material bangunan, dan strategi harga produk."
        canonicalPath="/artikel"
      />
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Artikel' }]} />

      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-extrabold text-neutral-950 sm:text-4xl">
          Artikel & Panduan
        </h1>
        <p className="mt-3 text-base text-neutral-600">
          Tulisan orisinal dan praktis untuk membantu Anda memahami metode perhitungan di balik setiap tool.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter kategori artikel">
        <button
          type="button"
          onClick={() => setCatFilter('all')}
          className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
            catFilter === 'all'
              ? 'bg-neutral-900 text-white'
              : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200/70'
          }`}
        >
          Semua Topik
        </button>
        {data.categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCatFilter(cat.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
              catFilter === cat.id
                ? 'bg-neutral-900 text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200/70'
            }`}
          >
            {cat.shortName}
          </button>
        ))}
      </div>

      <AdSlot placement="blog" />

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((art) => {
          const cat = data.categories.find((c) => c.id === art.categoryId);
          return (
            <article key={art.id} className="group flex flex-col">
              <a
                href={`/artikel/${art.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/artikel/${art.slug}`);
                }}
                className="flex h-full flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
                  <SafeImage
                    src={art.featuredImage}
                    alt={art.imageAlt}
                    fallbackTitle={art.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-4 text-xs text-neutral-500">
                  {cat?.shortName ?? 'Panduan'} · {formatDateId(art.publishedAt)} · {art.readTimeMinutes} menit baca
                </p>
                <h2 className="mt-1.5 font-display text-lg font-bold leading-snug text-neutral-950 group-hover:text-lime-900">
                  {art.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{art.excerpt}</p>
              </a>
            </article>
          );
        })}
      </div>

      {articles.length === 0 && (
        <div className="mt-12 rounded-xl border border-neutral-200 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
          Belum ada artikel yang diterbitkan pada kategori ini.
        </div>
      )}
    </div>
  );
};
