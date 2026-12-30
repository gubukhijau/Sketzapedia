import React from 'react';
import { useSiteData } from '../context/SiteDataContext';

export const Footer: React.FC = () => {
  const { data, navigate } = useSiteData();
  const mainLinks = data.navigation
    .filter((i) => i.location === 'footer_main' && i.isVisible)
    .sort((a, b) => a.order - b.order);
  const legalLinks = data.navigation
    .filter((i) => i.location === 'footer_legal' && i.isVisible)
    .sort((a, b) => a.order - b.order);

  return (
    <footer className="border-t border-neutral-200 bg-[#f7f8f6] no-print">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="font-display text-lg font-extrabold tracking-tight text-neutral-950"
            >
              SKETZA<span className="text-lime-600">PEDIA</span>
            </a>
            <p className="mt-2 text-sm font-medium text-neutral-800">{data.siteSettings.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-600">
              Platform kumpulan 20 alat bantu online gratis untuk bisnis, konstruksi, desain, marketing, dan kebutuhan sehari-hari di Indonesia.
            </p>
            <p className="mt-4 text-xs text-neutral-500">
              Email: {data.siteSettings.contactEmail}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-neutral-950">Navigasi</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              {mainLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="transition-colors hover:text-neutral-950"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-semibold text-neutral-950">Informasi</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              {legalLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="transition-colors hover:text-neutral-950"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-semibold text-neutral-950">Pengelola</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              <li>
                <a
                  href="/admin"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/admin');
                  }}
                  className="transition-colors hover:text-neutral-950"
                >
                  Admin CMS
                </a>
              </li>
              <li>
                <a href="/sitemap.xml" className="transition-colors hover:text-neutral-950">
                  Sitemap XML
                </a>
              </li>
              <li>
                <a href="/robots.txt" className="transition-colors hover:text-neutral-950">
                  Robots.txt
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-neutral-200/80 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} SKETZAPEDIA (sketzapedia.com). Seluruh hak cipta dilindungi.</p>
          <p>Kalkulasi berlangsung lokal di perangkat Anda demi menjaga privasi data.</p>
        </div>
      </div>
    </footer>
  );
};
