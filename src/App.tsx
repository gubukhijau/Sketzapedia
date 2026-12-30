/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { lazy, Suspense } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SiteDataProvider, useSiteData } from './context/SiteDataContext';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { BlogListPage } from './pages/BlogListPage';
import { CategoryPage } from './pages/CategoryPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { StaticLegalPage } from './pages/StaticLegalPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { ToolsDirectoryPage } from './pages/ToolsDirectoryPage';

const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })),
);

const LEGAL_SLUGS = new Set([
  'tentang-kami',
  'kontak-kami',
  'kebijakan-privasi',
  'disclaimer',
  'syarat-ketentuan',
]);

const AppRouter: React.FC = () => {
  const { currentPath } = useSiteData();
  const cleanPath = (currentPath || '/').replace(/\/+$/, '') || '/';

  if (cleanPath === '/admin') {
    return (
      <Suspense fallback={<div className="py-20 text-center text-sm text-neutral-500">Memuat CMS...</div>}>
        <AdminDashboardPage />
      </Suspense>
    );
  }

  let page: React.ReactNode;
  if (cleanPath === '/') {
    page = <HomePage />;
  } else if (cleanPath === '/tools') {
    page = <ToolsDirectoryPage />;
  } else if (cleanPath.startsWith('/tools/')) {
    const slug = cleanPath.slice('/tools/'.length);
    page = <ToolDetailPage slug={slug} />;
  } else if (cleanPath === '/kategori') {
    page = <CategoryPage />;
  } else if (cleanPath.startsWith('/kategori/')) {
    const slug = cleanPath.slice('/kategori/'.length);
    page = <CategoryPage slug={slug} />;
  } else if (cleanPath === '/artikel') {
    page = <BlogListPage />;
  } else if (cleanPath.startsWith('/artikel/')) {
    const slug = cleanPath.slice('/artikel/'.length);
    page = <ArticleDetailPage slug={slug} />;
  } else if (LEGAL_SLUGS.has(cleanPath.slice(1))) {
    page = <StaticLegalPage slug={cleanPath.slice(1)} />;
  } else {
    page = <NotFoundPage />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <Header />
      <main className="flex-1">
        <ErrorBoundary>{page}</ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <SiteDataProvider>
      <ErrorBoundary>
        <AppRouter />
      </ErrorBoundary>
    </SiteDataProvider>
  );
}
