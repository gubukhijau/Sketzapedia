import React, { useMemo } from 'react';
import DOMPurify from 'dompurify';
import { AdSlot } from '../components/AdSlot';
import { Breadcrumb } from '../components/Breadcrumb';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { useSiteData } from '../context/SiteDataContext';
import { formatDateId } from '../lib/format';

export const ArticleDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { data, navigate } = useSiteData();
  const article = data.articles.find((a) => a.slug === slug && a.status === 'published');

  const safeHtml = useMemo(
    () => (article ? DOMPurify.sanitize(article.content) : ''),
    [article],
  );

  if (!article) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-neutral-950">Artikel tidak ditemukan</h1>
        <button type="button" onClick={() => navigate('/artikel')} className="sk-btn-primary mt-6">
          Kembali ke Daftar Artikel
        </button>
      </div>
    );
  }

  const category = data.categories.find((c) => c.id === article.categoryId);
  const relatedTools = data.tools
    .filter((t) => t.isPublished && t.categoryId === article.categoryId)
    .slice(0, 3);

  return (
    <article className="mx-auto max-w-4xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
      <SeoHead
        title={article.seoTitle || `${article.title} – SKETZAPEDIA`}
        description={article.seoDescription || article.excerpt}
        canonicalPath={`/artikel/${article.slug}`}
        ogType="article"
        ogImage={article.featuredImage}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          author: { '@type': 'Organization', name: article.author },
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
          mainEntityOfPage: article.canonicalUrl || `https://sketzapedia.com/artikel/${article.slug}`,
        }}
      />

      <Breadcrumb
        items={[
          { label: 'Beranda', href: '/' },
          { label: 'Artikel', href: '/artikel' },
          { label: article.title },
        ]}
      />

      <p className="text-xs font-medium text-neutral-500">
        {category?.name ?? 'Panduan'} · {formatDateId(article.publishedAt)} · {article.readTimeMinutes} menit baca · {article.author}
      </p>
      <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight text-neutral-950 sm:text-4xl">
        {article.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-neutral-600">{article.excerpt}</p>

      <div className="mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
        <SafeImage
          src={article.featuredImage}
          alt={article.imageAlt}
          fallbackTitle={article.title}
          className="h-full w-full object-cover"
        />
      </div>

      <AdSlot placement="blog" />

      <div
        className="sk-prose mt-8"
        dangerouslySetInnerHTML={{ __html: safeHtml }}
      />

      {article.tags && article.tags.length > 0 && (
        <div className="mt-8 border-t border-neutral-200 pt-5 text-xs text-neutral-500">
          Topik: {article.tags.join(' · ')}
        </div>
      )}

      {relatedTools.length > 0 && (
        <section className="mt-14 border-t border-neutral-200 pt-10">
          <h2 className="font-display text-xl font-bold text-neutral-950">Tools Terkait</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} categoryLabel={category?.shortName} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
