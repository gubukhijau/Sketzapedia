import React, { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { deleteArticle, deleteCategory, saveArticle, saveCategory, savePage } from '../../firebase/services';
import { safeId, sanitizeSlug, todayIsoDate } from '../../lib/format';
import { Article, Category, StaticPage } from '../../types';

export const CategoryManagerPanel: React.FC<{ onStatus: (m: string) => void }> = ({ onStatus }) => {
  const { data, setDataLocal } = useSiteData();
  const [editing, setEditing] = useState<Category | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.trim()) return;
    const payload: Category = {
      ...editing,
      slug: sanitizeSlug(editing.slug || editing.name),
      updatedAt: new Date().toISOString(),
    };
    try {
      await saveCategory(payload);
      setDataLocal((prev) => ({
        ...prev,
        categories: prev.categories.some((c) => c.id === payload.id)
          ? prev.categories.map((c) => (c.id === payload.id ? payload : c))
          : [...prev.categories, payload],
      }));
      setEditing(null);
      onStatus(`Kategori "${payload.name}" disimpan.`);
    } catch {
      onStatus('Gagal menyimpan kategori ke Firestore.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() =>
            setEditing({
              id: safeId('cat'),
              slug: '',
              name: '',
              shortName: '',
              description: '',
              order: data.categories.length + 1,
              isPublished: true,
              updatedAt: new Date().toISOString(),
            })
          }
          className="sk-btn-primary"
        >
          <Plus className="h-4 w-4" /> Tambah Kategori
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="space-y-4 rounded-xl border border-neutral-200 bg-white p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="sk-label">Nama Kategori</label>
              <input required className="sk-input" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
            </div>
            <div>
              <label className="sk-label">Nama Pendek</label>
              <input required className="sk-input" value={editing.shortName} onChange={(e) => setEditing({ ...editing, shortName: e.target.value })} />
            </div>
            <div>
              <label className="sk-label">Slug</label>
              <input className="sk-input font-mono text-xs" value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} />
            </div>
            <div>
              <label className="sk-label">Urutan</label>
              <input type="number" className="sk-input" value={editing.order} onChange={(e) => setEditing({ ...editing, order: Number(e.target.value) })} />
            </div>
          </div>
          <div>
            <label className="sk-label">Deskripsi</label>
            <textarea rows={2} className="sk-input" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setEditing(null)} className="sk-btn-secondary">Batal</button>
            <button type="submit" className="sk-btn-primary">Simpan</button>
          </div>
        </form>
      )}

      <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
        {data.categories
          .slice()
          .sort((a, b) => a.order - b.order)
          .map((cat) => (
            <div key={cat.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div>
                <p className="font-semibold text-neutral-950">{cat.order}. {cat.name}</p>
                <p className="text-xs text-neutral-500">/{cat.slug} · {cat.description}</p>
              </div>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => setEditing(cat)} className="rounded-lg p-1.5 text-neutral-600 hover:bg-neutral-100">
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await deleteCategory(cat.id);
                      setDataLocal((prev) => ({ ...prev, categories: prev.categories.filter((c) => c.id !== cat.id) }));
                      onStatus('Kategori dihapus.');
                    } catch {
                      onStatus('Gagal menghapus kategori.');
                    }
                  }}
                  className="rounded-lg p-1.5 text-neutral-500 hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export const BlogEditorPanel: React.FC<{
  initialArticle?: Article | null;
  onStatus: (m: string) => void;
  onDone?: () => void;
}> = ({ initialArticle, onStatus, onDone }) => {
  const { data, setDataLocal } = useSiteData();
  const [article, setArticle] = useState<Article>(
    initialArticle ?? {
      id: safeId('art'),
      slug: '',
      title: '',
      excerpt: '',
      content: '<p>Tulis isi artikel panduan Anda di sini.</p>',
      categoryId: data.categories[0]?.id ?? 'cat-bisnis',
      tags: [],
      featuredImage: data.media[1]?.url ?? '',
      imageAlt: '',
      author: 'Tim Editorial Sketzapedia',
      readTimeMinutes: 5,
      status: 'draft',
      publishedAt: todayIsoDate(),
      seoTitle: '',
      seoDescription: '',
      canonicalUrl: '',
      updatedAt: new Date().toISOString(),
    },
  );
  const [tagInput, setTagInput] = useState((initialArticle?.tags ?? []).join(', '));
  const [saving, setSaving] = useState(false);

  const insertTag = (tag: string) => {
    setArticle((prev) => ({ ...prev, content: `${prev.content}\n${tag}` }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!article.title.trim()) return;
    const slug = sanitizeSlug(article.slug || article.title);
    const payload: Article = {
      ...article,
      slug,
      tags: tagInput.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 10),
      canonicalUrl: article.canonicalUrl || `${data.siteSettings.domain}/artikel/${slug}`,
      updatedAt: new Date().toISOString(),
    };
    setSaving(true);
    try {
      await saveArticle(payload);
      setDataLocal((prev) => ({
        ...prev,
        articles: prev.articles.some((a) => a.id === payload.id)
          ? prev.articles.map((a) => (a.id === payload.id ? payload : a))
          : [payload, ...prev.articles],
      }));
      onStatus(`Artikel "${payload.title}" disimpan (${payload.status}).`);
      onDone?.();
    } catch {
      onStatus('Gagal menyimpan artikel ke Firestore.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-4 rounded-xl border border-neutral-200 bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="sk-label">Judul Artikel</label>
          <input required className="sk-input" value={article.title} onChange={(e) => setArticle({ ...article, title: e.target.value })} />
        </div>
        <div>
          <label className="sk-label">Slug URL</label>
          <input className="sk-input font-mono text-xs" placeholder="otomatis-dari-judul" value={article.slug} onChange={(e) => setArticle({ ...article, slug: e.target.value })} />
        </div>
        <div>
          <label className="sk-label">Kategori</label>
          <select className="sk-input" value={article.categoryId} onChange={(e) => setArticle({ ...article, categoryId: e.target.value })}>
            {data.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="sk-label">Status Publikasi</label>
          <select className="sk-input" value={article.status} onChange={(e) => setArticle({ ...article, status: e.target.value as Article['status'] })}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="scheduled">Scheduled</option>
          </select>
        </div>
        <div>
          <label className="sk-label">Tanggal Terbit / Jadwal</label>
          <input type="date" className="sk-input" value={article.publishedAt} onChange={(e) => setArticle({ ...article, publishedAt: e.target.value })} />
        </div>
        <div>
          <label className="sk-label">URL Gambar Utama</label>
          <input className="sk-input" value={article.featuredImage} onChange={(e) => setArticle({ ...article, featuredImage: e.target.value })} />
        </div>
        <div>
          <label className="sk-label">Alt Text Gambar</label>
          <input className="sk-input" value={article.imageAlt} onChange={(e) => setArticle({ ...article, imageAlt: e.target.value })} />
        </div>
        <div>
          <label className="sk-label">Tags (pisahkan dengan koma)</label>
          <input className="sk-input" value={tagInput} onChange={(e) => setTagInput(e.target.value)} placeholder="bisnis, umkm, kalkulator" />
        </div>
        <div>
          <label className="sk-label">Estimasi Baca (menit)</label>
          <input type="number" min={1} className="sk-input" value={article.readTimeMinutes} onChange={(e) => setArticle({ ...article, readTimeMinutes: Number(e.target.value) || 4 })} />
        </div>
      </div>

      <div>
        <label className="sk-label">Ringkasan (Excerpt)</label>
        <textarea rows={2} className="sk-input" value={article.excerpt} onChange={(e) => setArticle({ ...article, excerpt: e.target.value })} />
      </div>

      <div>
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
          <label className="text-xs font-medium text-neutral-700">Isi Artikel (HTML terformat aman)</label>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'H2', snippet: '<h2>Subjudul Baru</h2>' },
              { label: 'Paragraf', snippet: '<p>Paragraf baru di sini.</p>' },
              { label: 'List', snippet: '<ul>\n  <li>Poin 1</li>\n  <li>Poin 2</li>\n</ul>' },
              { label: 'Kutipan', snippet: '<blockquote>Catatan penting di sini.</blockquote>' },
            ].map((b) => (
              <button key={b.label} type="button" onClick={() => insertTag(b.snippet)} className="rounded bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-700 hover:bg-lime-200 cursor-pointer">
                + {b.label}
              </button>
            ))}
          </div>
        </div>
        <textarea rows={10} className="sk-input font-mono text-xs" value={article.content} onChange={(e) => setArticle({ ...article, content: e.target.value })} />
      </div>

      <div className="grid gap-4 border-t border-neutral-200 pt-4 sm:grid-cols-2">
        <div>
          <label className="sk-label">SEO Title</label>
          <input className="sk-input" value={article.seoTitle} onChange={(e) => setArticle({ ...article, seoTitle: e.target.value })} />
        </div>
        <div>
          <label className="sk-label">SEO Meta Description</label>
          <input className="sk-input" value={article.seoDescription} onChange={(e) => setArticle({ ...article, seoDescription: e.target.value })} />
        </div>
        <div className="sm:col-span-2">
          <label className="sk-label">Canonical URL</label>
          <input className="sk-input" value={article.canonicalUrl} onChange={(e) => setArticle({ ...article, canonicalUrl: e.target.value })} />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        {onDone && <button type="button" onClick={onDone} className="sk-btn-secondary">Kembali</button>}
        <button type="submit" disabled={saving} className="sk-btn-primary">
          {saving ? 'Menyimpan...' : 'Simpan Artikel'}
        </button>
      </div>
    </form>
  );
};

export const BlogManagerPanel: React.FC<{
  onStatus: (m: string) => void;
  onEditArticle: (article: Article | null) => void;
}> = ({ onStatus, onEditArticle }) => {
  const { data, setDataLocal } = useSiteData();

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button type="button" onClick={() => onEditArticle(null)} className="sk-btn-primary">
          <Plus className="h-4 w-4" /> Tulis Artikel Baru
        </button>
      </div>
      <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
        {data.articles.map((art) => (
          <div key={art.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-neutral-950">{art.title}</p>
              <p className="text-xs text-neutral-500">
                {art.status} · {art.publishedAt} · /artikel/{art.slug}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => onEditArticle(art)} className="rounded-lg p-1.5 text-neutral-600 hover:bg-neutral-100">
                <Pencil className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await deleteArticle(art.id);
                    setDataLocal((prev) => ({ ...prev, articles: prev.articles.filter((a) => a.id !== art.id) }));
                    onStatus('Artikel dihapus.');
                  } catch {
                    onStatus('Gagal menghapus artikel.');
                  }
                }}
                className="rounded-lg p-1.5 text-neutral-500 hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const PageManagerPanel: React.FC<{ onStatus: (m: string) => void }> = ({ onStatus }) => {
  const { data, setDataLocal } = useSiteData();
  const [editing, setEditing] = useState<StaticPage | null>(null);

  if (editing) {
    return (
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const payload: StaticPage = { ...editing, updatedAt: new Date().toISOString() };
          try {
            await savePage(payload);
            setDataLocal((prev) => ({
              ...prev,
              pages: prev.pages.map((p) => (p.id === payload.id ? payload : p)),
            }));
            setEditing(null);
            onStatus(`Halaman "${payload.title}" berhasil diperbarui.`);
          } catch {
            onStatus('Gagal memperbarui halaman.');
          }
        }}
        className="space-y-4 rounded-xl border border-neutral-200 bg-white p-6"
      >
        <div>
          <label className="sk-label">Judul Halaman</label>
          <input className="sk-input" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
        </div>
        <div>
          <label className="sk-label">Konten Halaman (HTML aman)</label>
          <textarea rows={10} className="sk-input font-mono text-xs" value={editing.content} onChange={(e) => setEditing({ ...editing, content: e.target.value })} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="sk-label">SEO Title</label>
            <input className="sk-input" value={editing.seoTitle} onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })} />
          </div>
          <div>
            <label className="sk-label">SEO Description</label>
            <input className="sk-input" value={editing.seoDescription} onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })} />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => setEditing(null)} className="sk-btn-secondary">Batal</button>
          <button type="submit" className="sk-btn-primary">Simpan Halaman</button>
        </div>
      </form>
    );
  }

  return (
    <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
      {data.pages.map((pg) => (
        <div key={pg.id} className="flex items-center justify-between gap-4 p-4">
          <div>
            <p className="font-semibold text-neutral-950">{pg.title}</p>
            <p className="text-xs text-neutral-500">/{pg.slug}</p>
          </div>
          <button type="button" onClick={() => setEditing(pg)} className="sk-btn-secondary py-1.5 px-3 text-xs">
            Edit Konten
          </button>
        </div>
      ))}
    </div>
  );
};
