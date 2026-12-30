import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Database,
  FileEdit,
  FileText,
  FolderKanban,
  Globe,
  Image as ImageIcon,
  LayoutDashboard,
  Link2,
  LogOut,
  Megaphone,
  Settings,
  ShieldCheck,
  UserCircle,
  Wrench,
} from 'lucide-react';
import { SeoHead } from '../../components/SeoHead';
import { useSiteData } from '../../context/SiteDataContext';
import { INITIAL_ADMIN_EMAIL } from '../../firebase/config';
import {
  deleteContactMessage,
  fetchContactMessages,
  registerSelfAsBootstrappedAdmin,
  seedInitialCmsData,
} from '../../firebase/services';
import { Article, ContactMessage } from '../../types';
import {
  BlogEditorPanel,
  BlogManagerPanel,
  CategoryManagerPanel,
  PageManagerPanel,
} from './BlogAndPagesPanel';
import {
  AdsenseManagerPanel,
  AnalyticsSettingsPanel,
  MediaLibraryPanel,
  NavigationManagerPanel,
  SeoManagerPanel,
  SiteSettingsPanel,
} from './SettingsPanels';
import { ToolsManagerPanel } from './ToolsManagerPanel';

type AdminMenu =
  | 'overview'
  | 'tools'
  | 'categories'
  | 'blog'
  | 'editor'
  | 'pages'
  | 'seo'
  | 'adsense'
  | 'navigation'
  | 'media'
  | 'analytics'
  | 'settings'
  | 'profile'
  | 'security';

const MENU_ITEMS: { id: AdminMenu; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
  { id: 'tools', label: 'Tools Manager', icon: Wrench },
  { id: 'categories', label: 'Category Manager', icon: FolderKanban },
  { id: 'blog', label: 'Blog Manager', icon: BookOpen },
  { id: 'editor', label: 'Article Editor', icon: FileEdit },
  { id: 'pages', label: 'Page Manager', icon: FileText },
  { id: 'seo', label: 'SEO Manager', icon: Globe },
  { id: 'adsense', label: 'AdSense Manager', icon: Megaphone },
  { id: 'navigation', label: 'Navigation Manager', icon: Link2 },
  { id: 'media', label: 'Media Library', icon: ImageIcon },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Site Settings', icon: Settings },
  { id: 'profile', label: 'Admin Profile', icon: UserCircle },
  { id: 'security', label: 'Security Settings', icon: ShieldCheck },
];

export const AdminDashboardPage: React.FC = () => {
  const {
    data,
    user,
    authReady,
    isAdmin,
    adminRecord,
    firestoreConnected,
    loginWithGoogle,
    logout,
    navigate,
  } = useSiteData();

  const [menu, setMenu] = useState<AdminMenu>('overview');
  const [statusMsg, setStatusMsg] = useState('');
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    if (isAdmin && menu === 'overview') {
      fetchContactMessages()
        .then(setMessages)
        .catch(() => setMessages([]));
    }
  }, [isAdmin, menu]);

  const showStatus = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 4500);
  };

  const handleSeed = async () => {
    if (!user) return;
    setSeeding(true);
    try {
      if (!adminRecord && user.email?.toLowerCase() === INITIAL_ADMIN_EMAIL.toLowerCase()) {
        await registerSelfAsBootstrappedAdmin({
          uid: user.uid,
          email: user.email || '',
          displayName: user.displayName || 'Administrator',
          role: 'super_admin',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }
      const count = await seedInitialCmsData(data);
      showStatus(`Berhasil menyinkronkan ${count} dokumen awal ke Firestore.`);
    } catch {
      showStatus('Sinkronisasi Firestore gagal. Pastikan Firestore Rules sudah ter-deploy.');
    } finally {
      setSeeding(false);
    }
  };

  if (!authReady) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-neutral-500">
        Memeriksa sesi administrator...
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-5 py-16">
        <SeoHead title="Admin CMS – SKETZAPEDIA" description="Area pengelola konten Sketzapedia." noIndex />
        <div className="rounded-2xl border border-neutral-200 bg-white p-8">
          <h1 className="font-display text-2xl font-extrabold text-neutral-950">Admin CMS</h1>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            Masuk menggunakan akun Google administrator resmi untuk mengelola 20 tools, artikel, halaman legal, SEO, dan konfigurasi AdSense.
          </p>

          {user && !isAdmin && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              Akun <strong>{user.email}</strong> tidak memiliki izin administrator. Silakan keluar dan masuk dengan akun admin yang terdaftar.
            </div>
          )}

          {authError && (
            <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {authError}
            </p>
          )}

          <div className="mt-6 flex flex-col gap-2.5">
            {!user ? (
              <button
                type="button"
                onClick={async () => {
                  setAuthError('');
                  try {
                    await loginWithGoogle();
                  } catch {
                    setAuthError('Login Google dibatalkan atau gagal. Silakan coba kembali.');
                  }
                }}
                className="sk-btn-dark w-full justify-center py-3"
              >
                Masuk dengan Google
              </button>
            ) : (
              <button type="button" onClick={() => logout()} className="sk-btn-secondary w-full justify-center">
                Keluar Akun ({user.email})
              </button>
            )}
            <button type="button" onClick={() => navigate('/')} className="sk-btn-secondary w-full justify-center">
              Kembali ke Situs Publik
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-[#f7f8f6]">
      <SeoHead title="Admin Dashboard – SKETZAPEDIA" description="Dashboard CMS Sketzapedia." noIndex />
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="rounded-xl border border-neutral-200 bg-white p-3 lg:col-span-3 lg:self-start lg:sticky lg:top-20">
            <div className="border-b border-neutral-100 px-3 pb-3 mb-2">
              <p className="font-display text-sm font-extrabold text-neutral-950">CMS SKETZAPEDIA</p>
              <p className="truncate text-xs text-neutral-500">{user.email}</p>
            </div>
            <nav className="flex gap-1 overflow-x-auto lg:flex-col">
              {MENU_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = menu === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (item.id === 'editor') setEditingArticle(null);
                      setMenu(item.id);
                    }}
                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-lime-400 text-neutral-950 font-semibold'
                        : 'text-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => logout()}
                className="mt-1 flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-red-700 hover:bg-red-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="h-4 w-4 shrink-0" />
                Keluar
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <div className="space-y-5 lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white px-5 py-4">
              <div>
                <h1 className="font-display text-xl font-bold text-neutral-950">
                  {MENU_ITEMS.find((i) => i.id === menu)?.label}
                </h1>
                <p className="text-xs text-neutral-500">
                  Firestore: {firestoreConnected ? 'Terhubung' : 'Mode lokal default'}
                </p>
              </div>
              {statusMsg && (
                <div className="rounded-lg bg-lime-100 px-3 py-1.5 text-xs font-medium text-lime-950">
                  {statusMsg}
                </div>
              )}
            </div>

            {menu === 'overview' && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 tabular-nums">
                  {[
                    { label: 'Total Tools', val: data.tools.length },
                    { label: 'Kategori', val: data.categories.length },
                    { label: 'Artikel', val: data.articles.length },
                    { label: 'Pesan Masuk', val: messages.length },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl border border-neutral-200 bg-white p-5">
                      <p className="text-xs text-neutral-500">{s.label}</p>
                      <p className="mt-1 font-display text-2xl font-extrabold text-neutral-950">{s.val}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-neutral-200 bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="font-display text-base font-bold text-neutral-950">
                        Sinkronisasi Data Awal ke Firestore
                      </h2>
                      <p className="mt-1 text-xs text-neutral-600">
                        Simpan katalog 5 kategori, 20 tools, 8 artikel orisinal, 5 halaman legal, navigasi, FAQ, dan konfigurasi awal ke Firestore dalam satu klik.
                      </p>
                    </div>
                    <button type="button" disabled={seeding} onClick={handleSeed} className="sk-btn-primary">
                      <Database className="h-4 w-4" />
                      {seeding ? 'Menyinkronkan...' : 'Sinkronkan ke Firestore'}
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-neutral-200 bg-white p-6">
                  <h2 className="font-display text-base font-bold text-neutral-950">Pesan Kontak Terbaru</h2>
                  {messages.length === 0 ? (
                    <p className="mt-3 text-xs text-neutral-500">Belum ada pesan masuk dari formulir kontak.</p>
                  ) : (
                    <div className="mt-4 divide-y divide-neutral-100">
                      {messages.map((m) => (
                        <div key={m.id} className="flex items-start justify-between gap-4 py-3 text-xs">
                          <div>
                            <p className="font-semibold text-neutral-900">{m.subject} · {m.name} ({m.email})</p>
                            <p className="mt-1 text-neutral-600">{m.message}</p>
                          </div>
                          {m.id && (
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteContactMessage(m.id!);
                                setMessages((prev) => prev.filter((x) => x.id !== m.id));
                                showStatus('Pesan dihapus.');
                              }}
                              className="text-red-700 hover:underline shrink-0"
                            >
                              Hapus
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {menu === 'tools' && <ToolsManagerPanel onStatus={showStatus} />}
            {menu === 'categories' && <CategoryManagerPanel onStatus={showStatus} />}
            {menu === 'blog' && (
              <BlogManagerPanel
                onStatus={showStatus}
                onEditArticle={(art) => {
                  setEditingArticle(art);
                  setMenu('editor');
                }}
              />
            )}
            {menu === 'editor' && (
              <BlogEditorPanel
                initialArticle={editingArticle}
                onStatus={showStatus}
                onDone={() => setMenu('blog')}
              />
            )}
            {menu === 'pages' && <PageManagerPanel onStatus={showStatus} />}
            {menu === 'seo' && <SeoManagerPanel onStatus={showStatus} />}
            {menu === 'adsense' && <AdsenseManagerPanel onStatus={showStatus} />}
            {menu === 'navigation' && <NavigationManagerPanel onStatus={showStatus} />}
            {menu === 'media' && <MediaLibraryPanel onStatus={showStatus} />}
            {menu === 'analytics' && <AnalyticsSettingsPanel onStatus={showStatus} />}
            {menu === 'settings' && <SiteSettingsPanel onStatus={showStatus} />}

            {menu === 'profile' && (
              <div className="rounded-xl border border-neutral-200 bg-white p-6 space-y-3 text-sm">
                <p><strong>Nama:</strong> {user.displayName || 'Administrator'}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Verifikasi Email:</strong> {user.emailVerified ? 'Terverifikasi' : 'Belum terverifikasi'}</p>
                <p><strong>Peran:</strong> {adminRecord?.role || 'super_admin (bootstrap)'}</p>
                <div className="pt-3">
                  <button type="button" onClick={() => logout()} className="sk-btn-secondary">Keluar dari CMS</button>
                </div>
              </div>
            )}

            {menu === 'security' && (
              <div className="rounded-xl border border-neutral-200 bg-white p-6 space-y-3 text-sm text-neutral-700">
                <h2 className="font-display text-base font-bold text-neutral-950">Ringkasan Keamanan Sistem</h2>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Autentikasi CMS hanya menerima login Google dengan email terverifikasi.</li>
                  <li>Operasi tulis ke koleksi CMS dibatasi di Firestore Security Rules khusus admin.</li>
                  <li>Pesan kontak publik bersifat create-only bagi pengunjung dan hanya terbaca oleh admin.</li>
                  <li>Konten artikel dan halaman legal disanitasi dengan DOMPurify sebelum dirender.</li>
                  <li>Draf quotation, invoice, dan anggaran acara pengguna tersimpan lokal di IndexedDB.</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
