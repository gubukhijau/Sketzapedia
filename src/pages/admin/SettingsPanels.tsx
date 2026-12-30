import React, { useState } from 'react';
import { Copy, Plus, Trash2, Upload } from 'lucide-react';
import { SafeImage } from '../../components/SafeImage';
import { useSiteData } from '../../context/SiteDataContext';
import {
  deleteMediaItem,
  deleteNavigationItem,
  saveAdsenseSettings,
  saveAnalyticsSettings,
  saveMediaItem,
  saveNavigationItem,
  saveSiteSettings,
  uploadMediaFile,
} from '../../firebase/services';
import { copyToClipboard, isSafeUrl, safeId } from '../../lib/format';
import { AdsenseSettings, AnalyticsSettings, NavLocation, SiteSettings } from '../../types';

export const SeoManagerPanel: React.FC<{ onStatus: (m: string) => void }> = ({ onStatus }) => {
  const { data, setDataLocal } = useSiteData();
  const [form, setForm] = useState<SiteSettings>(data.siteSettings);

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        try {
          await saveSiteSettings(form);
          setDataLocal((prev) => ({ ...prev, siteSettings: form }));
          onStatus('Pengaturan SEO dan robots.txt tersimpan.');
        } catch {
          onStatus('Gagal menyimpan pengaturan SEO.');
        }
      }}
      className="space-y-4 rounded-xl border border-neutral-200 bg-white p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="sk-label">Default SEO Title</label>
          <input className="sk-input" value={form.defaultSeoTitle} onChange={(e) => setForm({ ...form, defaultSeoTitle: e.target.value })} />
        </div>
        <div>
          <label className="sk-label">Domain Kanonik</label>
          <input className="sk-input" value={form.domain} onChange={(e) => setForm({ ...form, domain: e.target.value })} />
        </div>
      </div>
      <div>
        <label className="sk-label">Default Meta Description</label>
        <textarea rows={2} className="sk-input" value={form.defaultSeoDescription} onChange={(e) => setForm({ ...form, defaultSeoDescription: e.target.value })} />
      </div>
      <div>
        <label className="sk-label">Konfigurasi robots.txt</label>
        <textarea rows={5} className="sk-input font-mono text-xs" value={form.robotsTxt} onChange={(e) => setForm({ ...form, robotsTxt: e.target.value })} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4 text-xs text-neutral-600">
        <span>Endpoint aktif: <a href="/sitemap.xml" className="underline text-neutral-900">/sitemap.xml</a> · <a href="/robots.txt" className="underline text-neutral-900">/robots.txt</a></span>
        <button type="submit" className="sk-btn-primary">Simpan Pengaturan SEO</button>
      </div>
    </form>
  );
};

export const AdsenseManagerPanel: React.FC<{ onStatus: (m: string) => void }> = ({ onStatus }) => {
  const { data, setDataLocal } = useSiteData();
  const [ads, setAds] = useState<AdsenseSettings>(data.adsenseSettings);

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (ads.publisherId && !/^ca-pub-\d{10,20}$/.test(ads.publisherId.trim())) {
          onStatus('Format Publisher ID tidak valid (harus diawali ca-pub- diikuti angka).');
          return;
        }
        try {
          await saveAdsenseSettings(ads);
          setDataLocal((prev) => ({ ...prev, adsenseSettings: ads }));
          onStatus('Konfigurasi Google AdSense diperbarui.');
        } catch {
          onStatus('Gagal menyimpan pengaturan AdSense.');
        }
      }}
      className="space-y-5 rounded-xl border border-neutral-200 bg-white p-6"
    >
      <div className="rounded-lg border border-neutral-200 bg-[#f7f8f6] p-4 text-xs leading-relaxed text-neutral-700">
        Iklan tidak akan pernah tampil sebelum status persetujuan (<strong>Approved</strong>) aktif dan Publisher ID resmi diisi. Sistem tidak menggunakan ID palsu.
      </div>

      <div className="flex flex-wrap gap-6 text-sm font-medium text-neutral-800">
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={ads.enabled} onChange={(e) => setAds({ ...ads, enabled: e.target.checked })} className="h-4 w-4 accent-lime-600" />
          Aktifkan Iklan Secara Global
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={ads.approved} onChange={(e) => setAds({ ...ads, approved: e.target.checked })} className="h-4 w-4 accent-lime-600" />
          Akun AdSense Sudah Disetujui
        </label>
      </div>

      <div>
        <label className="sk-label">Publisher ID (kosongkan sebelum disetujui)</label>
        <input className="sk-input font-mono text-sm" placeholder="ca-pub-0000000000000000" value={ads.publisherId} onChange={(e) => setAds({ ...ads, publisherId: e.target.value })} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { key: 'homepage', label: 'Homepage', enabledKey: 'homepageEnabled', slotKey: 'homepageSlotId' },
          { key: 'category', label: 'Halaman Kategori', enabledKey: 'categoryEnabled', slotKey: 'categorySlotId' },
          { key: 'tool', label: 'Halaman Tool (bawah aplikasi)', enabledKey: 'toolEnabled', slotKey: 'toolSlotId' },
          { key: 'blog', label: 'Halaman Artikel Blog', enabledKey: 'blogEnabled', slotKey: 'blogSlotId' },
        ].map((item) => (
          <div key={item.key} className="rounded-lg border border-neutral-200 p-4 space-y-2.5">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-900 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(ads[item.enabledKey as keyof AdsenseSettings])}
                onChange={(e) => setAds({ ...ads, [item.enabledKey]: e.target.checked })}
                className="accent-lime-600"
              />
              {item.label}
            </label>
            <input
              className="sk-input font-mono text-xs"
              placeholder="Ad Slot ID"
              value={String(ads[item.slotKey as keyof AdsenseSettings] || '')}
              onChange={(e) => setAds({ ...ads, [item.slotKey]: e.target.value })}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4 text-xs text-neutral-600">
        <span>Preview endpoint: <a href="/ads.txt" className="underline text-neutral-900">/ads.txt</a></span>
        <button type="submit" className="sk-btn-primary">Simpan Konfigurasi AdSense</button>
      </div>
    </form>
  );
};

export const NavigationManagerPanel: React.FC<{ onStatus: (m: string) => void }> = ({ onStatus }) => {
  const { data, setDataLocal } = useSiteData();
  const [label, setLabel] = useState('');
  const [path, setPath] = useState('');
  const [location, setLocation] = useState<NavLocation>('header');

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim() || !path.trim()) return;
    const item = {
      id: safeId('nav'),
      label: label.trim(),
      path: path.trim(),
      location,
      order: data.navigation.filter((n) => n.location === location).length + 1,
      isVisible: true,
    };
    try {
      await saveNavigationItem(item);
      setDataLocal((prev) => ({ ...prev, navigation: [...prev.navigation, item] }));
      setLabel('');
      setPath('');
      onStatus('Menu navigasi ditambahkan.');
    } catch {
      onStatus('Gagal menambah menu navigasi.');
    }
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleAdd} className="grid gap-3 rounded-xl border border-neutral-200 bg-white p-5 sm:grid-cols-4">
        <input className="sk-input" placeholder="Label menu" value={label} onChange={(e) => setLabel(e.target.value)} />
        <input className="sk-input" placeholder="/path-halaman" value={path} onChange={(e) => setPath(e.target.value)} />
        <select className="sk-input" value={location} onChange={(e) => setLocation(e.target.value as NavLocation)}>
          <option value="header">Header</option>
          <option value="footer_main">Footer Utama</option>
          <option value="footer_legal">Footer Legal</option>
        </select>
        <button type="submit" className="sk-btn-primary">
          <Plus className="h-4 w-4" /> Tambah
        </button>
      </form>

      <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
        {data.navigation.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-4 p-4 text-sm">
            <div>
              <p className="font-semibold text-neutral-950">{item.label}</p>
              <p className="text-xs text-neutral-500">{item.location} · {item.path}</p>
            </div>
            <button
              type="button"
              onClick={async () => {
                try {
                  await deleteNavigationItem(item.id);
                  setDataLocal((prev) => ({ ...prev, navigation: prev.navigation.filter((n) => n.id !== item.id) }));
                  onStatus('Item navigasi dihapus.');
                } catch {
                  onStatus('Gagal menghapus navigasi.');
                }
              }}
              className="rounded-lg p-1.5 text-neutral-500 hover:bg-red-50 hover:text-red-700"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export const MediaLibraryPanel: React.FC<{ onStatus: (m: string) => void }> = ({ onStatus }) => {
  const { data, setDataLocal, user } = useSiteData();
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [altText, setAltText] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    setUploading(true);
    try {
      const item = await uploadMediaFile(file, user.uid);
      setDataLocal((prev) => ({ ...prev, media: [item, ...prev.media] }));
      onStatus('File berhasil diunggah ke Firebase Storage.');
    } catch {
      onStatus('Upload ke Storage gagal. Pastikan Firebase Storage aktif, atau tambahkan URL gambar secara manual.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 rounded-xl border border-neutral-200 bg-white p-5 md:grid-cols-2">
        <div className="flex flex-col justify-center rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-5 text-center">
          <Upload className="mx-auto h-6 w-6 text-neutral-500" />
          <p className="mt-2 text-xs font-medium text-neutral-700">Unggah gambar ke Firebase Storage</p>
          <input type="file" accept="image/*" onChange={handleFileUpload} disabled={uploading} className="mt-3 text-xs mx-auto" />
        </div>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!isSafeUrl(url)) {
              onStatus('URL gambar harus diawali https://, http://, atau /.');
              return;
            }
            const item = {
              id: safeId('media'),
              title: title.trim() || 'Gambar Media',
              url: url.trim(),
              altText: altText.trim() || title.trim(),
              mimeType: 'image/jpeg',
              uploadedBy: user?.uid || 'admin',
              createdAt: new Date().toISOString(),
            };
            try {
              await saveMediaItem(item);
              setDataLocal((prev) => ({ ...prev, media: [item, ...prev.media] }));
              setTitle('');
              setUrl('');
              setAltText('');
              onStatus('Media berhasil didaftarkan.');
            } catch {
              onStatus('Gagal menyimpan media.');
            }
          }}
          className="space-y-2.5"
        >
          <input className="sk-input py-2" placeholder="Judul gambar" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input className="sk-input py-2" placeholder="URL gambar (https://... atau /src/assets/...)" value={url} onChange={(e) => setUrl(e.target.value)} />
          <input className="sk-input py-2" placeholder="Deskripsi Alt Text" value={altText} onChange={(e) => setAltText(e.target.value)} />
          <button type="submit" className="sk-btn-dark w-full py-2 text-xs">Tambahkan URL Media</button>
        </form>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.media.map((m) => (
          <div key={m.id} className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
            <div className="aspect-[4/3] bg-neutral-100">
              <SafeImage src={m.url} alt={m.altText} fallbackTitle={m.title} />
            </div>
            <div className="flex items-center justify-between gap-2 p-3">
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-neutral-900">{m.title}</p>
                <p className="truncate text-[11px] text-neutral-400">{m.altText}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label="Salin URL"
                  onClick={async () => {
                    await copyToClipboard(m.url);
                    onStatus('URL gambar disalin.');
                  }}
                  className="rounded p-1.5 text-neutral-600 hover:bg-neutral-100"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Hapus media"
                  onClick={async () => {
                    try {
                      await deleteMediaItem(m.id);
                      setDataLocal((prev) => ({ ...prev, media: prev.media.filter((x) => x.id !== m.id) }));
                      onStatus('Media dihapus.');
                    } catch {
                      onStatus('Gagal menghapus media.');
                    }
                  }}
                  className="rounded p-1.5 text-neutral-500 hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AnalyticsSettingsPanel: React.FC<{ onStatus: (m: string) => void }> = ({ onStatus }) => {
  const { data, setDataLocal } = useSiteData();
  const [form, setForm] = useState<AnalyticsSettings>(data.analyticsSettings);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3 tabular-nums">
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <p className="text-xs text-neutral-500">Total Tools Aktif</p>
          <p className="mt-1 font-display text-2xl font-bold text-neutral-950">
            {data.tools.filter((t) => t.isPublished).length}
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <p className="text-xs text-neutral-500">Artikel Terbit</p>
          <p className="mt-1 font-display text-2xl font-bold text-neutral-950">
            {data.articles.filter((a) => a.status === 'published').length}
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <p className="text-xs text-neutral-500">Kategori</p>
          <p className="mt-1 font-display text-2xl font-bold text-neutral-950">{data.categories.length}</p>
        </div>
      </div>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            await saveAnalyticsSettings(form);
            setDataLocal((prev) => ({ ...prev, analyticsSettings: form }));
            onStatus('Pengaturan analitik tersimpan.');
          } catch {
            onStatus('Gagal menyimpan pengaturan analitik.');
          }
        }}
        className="space-y-4 rounded-xl border border-neutral-200 bg-white p-6"
      >
        <label className="inline-flex items-center gap-2 text-sm font-medium text-neutral-900 cursor-pointer">
          <input type="checkbox" checked={form.enabled} onChange={(e) => setForm({ ...form, enabled: e.target.checked })} className="h-4 w-4 accent-lime-600" />
          Aktifkan Integrasi GA4 (Opsional)
        </label>
        <div>
          <label className="sk-label">Measurement ID (GA4)</label>
          <input className="sk-input font-mono text-sm" placeholder="G-XXXXXXXXXX" value={form.gaMeasurementId} onChange={(e) => setForm({ ...form, gaMeasurementId: e.target.value })} />
        </div>
        <label className="inline-flex items-center gap-2 text-xs text-neutral-700 cursor-pointer">
          <input type="checkbox" checked={form.anonymizeIp} onChange={(e) => setForm({ ...form, anonymizeIp: e.target.checked })} className="accent-lime-600" />
          Anonimkan alamat IP demi privasi pengunjung
        </label>
        <div>
          <button type="submit" className="sk-btn-primary">Simpan Analitik</button>
        </div>
      </form>
    </div>
  );
};

export const SiteSettingsPanel: React.FC<{ onStatus: (m: string) => void }> = ({ onStatus }) => {
  const { data, setDataLocal } = useSiteData();
  const [form, setForm] = useState<SiteSettings>(data.siteSettings);

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        try {
          await saveSiteSettings(form);
          setDataLocal((prev) => ({ ...prev, siteSettings: form }));
          onStatus('Pengaturan situs diperbarui.');
        } catch {
          onStatus('Gagal menyimpan pengaturan situs.');
        }
      }}
      className="space-y-4 rounded-xl border border-neutral-200 bg-white p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="sk-label">Nama Brand</label>
          <input className="sk-input" value={form.brandName} onChange={(e) => setForm({ ...form, brandName: e.target.value })} />
        </div>
        <div>
          <label className="sk-label">Tagline</label>
          <input className="sk-input" value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} />
        </div>
        <div>
          <label className="sk-label">Email Kontak</label>
          <input type="email" className="sk-input" value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} />
        </div>
        <div>
          <label className="sk-label">Instagram</label>
          <input className="sk-input" value={form.socialInstagram} onChange={(e) => setForm({ ...form, socialInstagram: e.target.value })} />
        </div>
      </div>
      <div className="pt-2">
        <button type="submit" className="sk-btn-primary">Simpan Pengaturan</button>
      </div>
    </form>
  );
};
