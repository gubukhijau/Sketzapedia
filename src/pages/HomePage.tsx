import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { CategoryIcon } from '../components/ToolIcons';
import { ToolSearchBox } from '../components/ToolSearchBox';
import { useSiteData } from '../context/SiteDataContext';
import { HERO_IMAGE_PATH } from '../data/seedData';
import { formatDateId } from '../lib/format';

export const HomePage: React.FC = () => {
  const { data, navigate } = useSiteData();
  const [openFaq, setOpenFaq] = useState<string | null>(data.faqs[0]?.id ?? null);

  const publishedCategories = useMemo(
    () => data.categories.filter((c) => c.isPublished).sort((a, b) => a.order - b.order),
    [data.categories],
  );
  const publishedTools = useMemo(
    () => data.tools.filter((t) => t.isPublished),
    [data.tools],
  );
  const popularTools = useMemo(
    () => publishedTools.filter((t) => t.isPopular).slice(0, 6),
    [publishedTools],
  );
  const featuredTools = useMemo(
    () => publishedTools.filter((t) => t.isFeatured).slice(0, 4),
    [publishedTools],
  );
  const recentTools = useMemo(
    () => publishedTools.filter((t) => t.isRecent).slice(0, 4),
    [publishedTools],
  );
  const latestArticles = useMemo(
    () =>
      data.articles
        .filter((a) => a.status === 'published')
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
        .slice(0, 3),
    [data.articles],
  );
  const homeFaqs = useMemo(
    () => data.faqs.filter((f) => f.isPublished).sort((a, b) => a.order - b.order),
    [data.faqs],
  );

  const getCategoryShort = (catId: string) =>
    data.categories.find((c) => c.id === catId)?.shortName;

  const orgSchema = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: data.siteSettings.brandName,
        url: data.siteSettings.domain,
        description: data.siteSettings.defaultSeoDescription,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: data.siteSettings.brandName,
        url: data.siteSettings.domain,
        inLanguage: 'id-ID',
      },
    ],
    [data.siteSettings],
  );

  return (
    <div className="bg-white">
      <SeoHead
        title={data.siteSettings.defaultSeoTitle}
        description={data.siteSettings.defaultSeoDescription}
        canonicalPath="/"
        ogImage={HERO_IMAGE_PATH}
        structuredData={orgSchema}
      />

      {/* 1. Hero Section */}
      <section className="border-b border-neutral-100 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-lime-700">
                SKETZAPEDIA · {data.siteSettings.tagline}
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.15rem,4vw,3.35rem)] font-extrabold leading-[1.08] tracking-tight text-neutral-950">
                Semua Tools yang Kamu Butuhkan, dalam Satu Tempat.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600">
                Gunakan berbagai alat bantu online gratis untuk mempermudah pekerjaan, bisnis, desain, dan aktivitas sehari-hari.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/tools')}
                  className="sk-btn-primary px-6 py-3"
                >
                  Explore All Tools
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/#kategori-tools')}
                  className="sk-btn-secondary px-5 py-3"
                >
                  Lihat Kategori
                </button>
              </div>
              <p className="mt-6 text-xs text-neutral-500 tabular-nums">
                {publishedTools.length} tools gratis · {publishedCategories.length} kategori · Tanpa wajib daftar
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
                <SafeImage
                  src={HERO_IMAGE_PATH}
                  alt="Meja kerja minimalis dengan laptop dan buku catatan lime green"
                  fallbackTitle="SKETZAPEDIA Workspace"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 2. Search Tools Bar */}
          <div className="mt-12 rounded-2xl border border-neutral-200 bg-[#f7f8f6] p-5 sm:p-6">
            <p className="mb-3 font-display text-sm font-semibold text-neutral-900">
              Cari alat bantu yang Anda perlukan
            </p>
            <ToolSearchBox />
          </div>
        </div>
      </section>

      {/* 3. Popular Tools */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold text-neutral-950 sm:text-3xl">
              Tools Populer
            </h2>
            <p className="mt-2 max-w-xl text-sm text-neutral-600">
              Kalkulator dan generator yang paling sering dipakai pelaku usaha, kontraktor, dan tim kreatif Indonesia.
            </p>
          </div>
          <a
            href="/tools"
            onClick={(e) => {
              e.preventDefault();
              navigate('/tools');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 hover:text-lime-700 whitespace-nowrap shrink-0"
          >
            Semua Tools
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {popularTools.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              categoryLabel={getCategoryShort(tool.categoryId)}
            />
          ))}
        </div>
      </section>

      <AdSlot placement="homepage" />

      {/* 4. Featured Tools */}
      <section className="border-y border-neutral-100 bg-[#f7f8f6]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold text-neutral-950 sm:text-3xl">
              Tools Unggulan
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Alat bantu utama dengan pratinjau langsung, ekspor PDF/CSS, dan penyimpanan draf privat di perangkat Anda.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {featuredTools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                categoryLabel={getCategoryShort(tool.categoryId)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Category Tools */}
      <section id="kategori-tools" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-bold text-neutral-950 sm:text-3xl">
            Kategori Tools
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Jelajahi seluruh koleksi berdasarkan bidang pekerjaan Anda.
          </p>
        </div>

        <div className="mt-8 divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
          {publishedCategories.map((cat) => {
            const count = publishedTools.filter((t) => t.categoryId === cat.id).length;
            return (
              <a
                key={cat.id}
                href={`/kategori/${cat.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/kategori/${cat.slug}`);
                }}
                className="group flex flex-col gap-4 p-6 transition-colors hover:bg-[#f7f8f6] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lime-100 text-lime-900 group-hover:bg-lime-400 transition-colors">
                    <CategoryIcon slug={cat.slug} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-neutral-950">
                      {cat.name}
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm text-neutral-600">{cat.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                  <span className="text-xs font-medium text-neutral-500 tabular-nums">
                    {count} tools
                  </span>
                  <ArrowRight className="h-4 w-4 text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-neutral-900" />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* 6. Recently Added Tools */}
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold text-neutral-950 sm:text-3xl">
              Baru Ditambahkan
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Tambahan terbaru untuk mendukung pekerjaan desain, konten, dan estimasi harian.
            </p>
          </div>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {recentTools.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              categoryLabel={getCategoryShort(tool.categoryId)}
            />
          ))}
        </div>
      </section>

      {/* 7. How to Use Sketzapedia */}
      <section id="cara-menggunakan" className="border-y border-neutral-100 bg-[#f7f8f6]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold text-neutral-950 sm:text-3xl">
              Cara Menggunakan Sketzapedia
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Dirancang agar Anda dapat menyelesaikan perhitungan atau dokumen tanpa langkah rumit.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                step: '01. Pilih Tool',
                text: 'Gunakan kolom pencarian atau telusuri 5 kategori utama untuk menemukan kalkulator atau generator yang dibutuhkan.',
              },
              {
                step: '02. Masukkan & Sesuaikan',
                text: 'Isi angka sesuai kebutuhan proyek Anda. Pada alat tertentu, koefisien material, tarif pajak, dan harga satuan bisa diubah bebas.',
              },
              {
                step: '03. Salin atau Unduh',
                text: 'Salin ringkasan hasil, simpan draf sementara secara privat di perangkat Anda, atau unduh dokumen siap pakai dalam format PDF/TXT/PNG.',
              },
            ].map((item) => (
              <div key={item.step} className="border-t border-neutral-300 pt-5">
                <h3 className="font-display text-lg font-bold text-neutral-950">{item.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Latest Articles */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold text-neutral-950 sm:text-3xl">
              Artikel Terbaru
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Panduan praktis bisnis, konstruksi, desain, dan strategi harga untuk pengguna Indonesia.
            </p>
          </div>
          <a
            href="/artikel"
            onClick={(e) => {
              e.preventDefault();
              navigate('/artikel');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 hover:text-lime-700 whitespace-nowrap shrink-0"
          >
            Semua Artikel
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {latestArticles.map((art) => (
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
                  {formatDateId(art.publishedAt)} · {art.readTimeMinutes} menit baca
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-neutral-950 group-hover:text-lime-900">
                  {art.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 line-clamp-3">
                  {art.excerpt}
                </p>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="border-t border-neutral-100 bg-white">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-neutral-950 sm:text-3xl">
              Pertanyaan Umum
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Informasi singkat seputar penggunaan, akurasi, dan privasi di Sketzapedia.
            </p>
          </div>

          <div className="mt-10 divide-y divide-neutral-200 border-y border-neutral-200">
            {homeFaqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-base font-semibold text-neutral-950 hover:text-lime-800 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-neutral-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-neutral-900' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm leading-relaxed text-neutral-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
