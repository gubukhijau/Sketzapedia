import React from 'react';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export const NotFoundPage: React.FC = () => {
  const { navigate } = useSiteData();
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-5 py-20 text-center">
      <SeoHead
        title="Halaman Tidak Ditemukan (404) – SKETZAPEDIA"
        description="Maaf, halaman yang Anda cari tidak tersedia di Sketzapedia."
        noIndex
      />
      <p className="font-mono text-sm font-semibold text-lime-700">404</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-neutral-950 sm:text-4xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-neutral-600">
        Tautan mungkin telah dipindahkan atau alamat yang Anda ketik kurang tepat. Silakan kembali ke beranda atau jelajahi semua online tools kami.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button type="button" onClick={() => navigate('/')} className="sk-btn-primary">
          Kembali ke Beranda
        </button>
        <button type="button" onClick={() => navigate('/tools')} className="sk-btn-secondary">
          Explore All Tools
        </button>
      </div>
    </div>
  );
};
