import React, { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { deleteTool, saveTool } from '../../firebase/services';
import { safeId, sanitizeSlug } from '../../lib/format';
import { Tool } from '../../types';

export const ToolsManagerPanel: React.FC<{ onStatus: (msg: string) => void }> = ({ onStatus }) => {
  const { data, setDataLocal } = useSiteData();
  const [editing, setEditing] = useState<Tool | null>(null);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);

  const filtered = data.tools
    .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()) || t.slug.includes(search.toLowerCase()))
    .sort((a, b) => a.number.localeCompare(b.number));

  const startCreate = () => {
    setEditing({
      id: safeId('tool'),
      slug: '',
      number: String(data.tools.length + 1).padStart(2, '0'),
      title: '',
      shortDescription: '',
      intro: '',
      categoryId: data.categories[0]?.id ?? 'cat-bisnis',
      isPopular: false,
      isFeatured: false,
      isRecent: true,
      isPublished: false,
      instructions: [],
      exampleUsage: '',
      formulaNote: '',
      assumptions: '',
      faqs: [],
      seoTitle: '',
      seoDescription: '',
      updatedAt: new Date().toISOString(),
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    const slug = editing.slug.trim() ? sanitizeSlug(editing.slug) : sanitizeSlug(editing.title);
    const payload: Tool = { ...editing, slug, updatedAt: new Date().toISOString() };
    setSaving(true);
    try {
      await saveTool(payload);
      setDataLocal((prev) => {
        const exists = prev.tools.some((t) => t.id === payload.id);
        return {
          ...prev,
          tools: exists ? prev.tools.map((t) => (t.id === payload.id ? payload : t)) : [...prev.tools, payload],
        };
      });
      setEditing(null);
      onStatus(`Tool "${payload.title}" berhasil disimpan ke Firestore.`);
    } catch {
      onStatus('Gagal menyimpan tool. Pastikan aturan Firestore sudah aktif dan akun Anda terdaftar sebagai admin.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (tool: Tool, field: 'isPublished' | 'isFeatured' | 'isPopular') => {
    const updated = { ...tool, [field]: !tool[field], updatedAt: new Date().toISOString() };
    try {
      await saveTool(updated);
      setDataLocal((prev) => ({
        ...prev,
        tools: prev.tools.map((t) => (t.id === updated.id ? updated : t)),
      }));
      onStatus(`Status "${updated.title}" diperbarui.`);
    } catch {
      onStatus('Gagal memperbarui status tool di Firestore.');
    }
  };

  const handleDelete = async (tool: Tool) => {
    try {
      await deleteTool(tool.id);
      setDataLocal((prev) => ({ ...prev, tools: prev.tools.filter((t) => t.id !== tool.id) }));
      onStatus(`Tool "${tool.title}" dihapus.`);
    } catch {
      onStatus('Gagal menghapus tool dari Firestore.');
    }
  };

  if (editing) {
    return (
      <form onSubmit={handleSave} className="space-y-5 rounded-xl border border-neutral-200 bg-white p-6">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
          <h2 className="font-display text-lg font-bold text-neutral-950">
            {data.tools.some((t) => t.id === editing.id) ? 'Edit Tool' : 'Tambah Tool Baru'}
          </h2>
          <button type="button" onClick={() => setEditing(null)} className="sk-btn-secondary py-1.5 px-3 text-xs">
            Batal
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="sk-label">Nomor Urut</label>
            <input className="sk-input" value={editing.number} onChange={(e) => setEditing({ ...editing, number: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="sk-label">Nama Tool</label>
            <input required className="sk-input" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
          </div>
          <div>
            <label className="sk-label">Slug URL</label>
            <input className="sk-input font-mono text-xs" value={editing.slug} placeholder="otomatis-dari-judul" onChange={(e) => setEditing({ ...editing, slug: e.target.value })} />
          </div>
          <div>
            <label className="sk-label">Kategori</label>
            <select className="sk-input" value={editing.categoryId} onChange={(e) => setEditing({ ...editing, categoryId: e.target.value })}>
              {data.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="flex flex-wrap items-end gap-4 pb-2 text-xs font-medium text-neutral-800">
            <label className="inline-flex items-center gap-1.5">
              <input type="checkbox" checked={editing.isPublished} onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })} className="accent-lime-600" /> Published
            </label>
            <label className="inline-flex items-center gap-1.5">
              <input type="checkbox" checked={editing.isPopular} onChange={(e) => setEditing({ ...editing, isPopular: e.target.checked })} className="accent-lime-600" /> Populer
            </label>
            <label className="inline-flex items-center gap-1.5">
              <input type="checkbox" checked={editing.isFeatured} onChange={(e) => setEditing({ ...editing, isFeatured: e.target.checked })} className="accent-lime-600" /> Unggulan
            </label>
          </div>
        </div>

        <div>
          <label className="sk-label">Deskripsi Singkat</label>
          <input className="sk-input" maxLength={300} value={editing.shortDescription} onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })} />
        </div>
        <div>
          <label className="sk-label">Pengantar Lengkap</label>
          <textarea rows={3} className="sk-input" value={editing.intro} onChange={(e) => setEditing({ ...editing, intro: e.target.value })} />
        </div>
        <div>
          <label className="sk-label">Panduan Penggunaan (satu langkah per baris)</label>
          <textarea
            rows={4}
            className="sk-input"
            value={editing.instructions.join('\n')}
            onChange={(e) => setEditing({ ...editing, instructions: e.target.value.split('\n').filter((l) => l.trim()) })}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="sk-label">Rumus & Metodologi</label>
            <textarea rows={3} className="sk-input" value={editing.formulaNote} onChange={(e) => setEditing({ ...editing, formulaNote: e.target.value })} />
          </div>
          <div>
            <label className="sk-label">Batasan & Asumsi</label>
            <textarea rows={3} className="sk-input" value={editing.assumptions} onChange={(e) => setEditing({ ...editing, assumptions: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="sk-label">Contoh Penggunaan</label>
          <textarea rows={2} className="sk-input" value={editing.exampleUsage} onChange={(e) => setEditing({ ...editing, exampleUsage: e.target.value })} />
        </div>
        <div className="grid gap-4 border-t border-neutral-200 pt-4 sm:grid-cols-2">
          <div>
            <label className="sk-label">SEO Title</label>
            <input className="sk-input" maxLength={160} value={editing.seoTitle} onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })} />
          </div>
          <div>
            <label className="sk-label">SEO Meta Description</label>
            <input className="sk-input" maxLength={320} value={editing.seoDescription} onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })} />
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => setEditing(null)} className="sk-btn-secondary">Batal</button>
          <button type="submit" disabled={saving} className="sk-btn-primary">
            {saving ? 'Menyimpan...' : 'Simpan Tool'}
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <input
          type="search"
          className="sk-input max-w-xs"
          placeholder="Cari nama atau slug tool..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="button" onClick={startCreate} className="sk-btn-primary">
          <Plus className="h-4 w-4" /> Tambah Tool
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
        <table className="w-full min-w-[700px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50 text-xs text-neutral-600">
              <th className="px-4 py-3 font-semibold">No</th>
              <th className="px-4 py-3 font-semibold">Nama Tool</th>
              <th className="px-4 py-3 font-semibold">Kategori</th>
              <th className="px-3 py-3 text-center font-semibold">Status</th>
              <th className="px-3 py-3 text-center font-semibold">Populer</th>
              <th className="px-3 py-3 text-center font-semibold">Unggulan</th>
              <th className="px-4 py-3 text-right font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {filtered.map((t) => (
              <tr key={t.id} className="hover:bg-neutral-50">
                <td className="px-4 py-3 font-mono text-xs text-neutral-500">{t.number}</td>
                <td className="px-4 py-3">
                  <p className="font-semibold text-neutral-950">{t.title}</p>
                  <p className="font-mono text-[11px] text-neutral-400">/{t.slug}</p>
                </td>
                <td className="px-4 py-3 text-xs text-neutral-600">
                  {data.categories.find((c) => c.id === t.categoryId)?.shortName ?? '-'}
                </td>
                <td className="px-3 py-3 text-center">
                  <button
                    type="button"
                    onClick={() => handleToggle(t, 'isPublished')}
                    className={`rounded px-2 py-1 text-xs font-medium cursor-pointer ${t.isPublished ? 'bg-lime-100 text-lime-900' : 'bg-neutral-100 text-neutral-600'}`}
                  >
                    {t.isPublished ? 'Published' : 'Draft'}
                  </button>
                </td>
                <td className="px-3 py-3 text-center">
                  <button type="button" onClick={() => handleToggle(t, 'isPopular')} className="text-xs font-medium text-neutral-700 hover:underline cursor-pointer">
                    {t.isPopular ? 'Ya' : 'Tidak'}
                  </button>
                </td>
                <td className="px-3 py-3 text-center">
                  <button type="button" onClick={() => handleToggle(t, 'isFeatured')} className="text-xs font-medium text-neutral-700 hover:underline cursor-pointer">
                    {t.isFeatured ? 'Ya' : 'Tidak'}
                  </button>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-1">
                    <button type="button" aria-label={`Edit ${t.title}`} onClick={() => setEditing(t)} className="rounded-lg p-1.5 text-neutral-600 hover:bg-neutral-100">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button type="button" aria-label={`Hapus ${t.title}`} onClick={() => handleDelete(t)} className="rounded-lg p-1.5 text-neutral-500 hover:bg-red-50 hover:text-red-700">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
