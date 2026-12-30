import React, { useMemo, useState } from 'react';
import DOMPurify from 'dompurify';
import { CheckCircle2, Trash2 } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import { submitContactMessage } from '../firebase/services';
import { formatDateId } from '../lib/format';
import { clearAllDrafts } from '../lib/indexedDb';

export const StaticLegalPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { data } = useSiteData();
  const page = data.pages.find((p) => p.slug === slug && p.isPublished);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState('');
  const [draftsCleared, setDraftsCleared] = useState(false);

  const safeHtml = useMemo(
    () => (page ? DOMPurify.sanitize(page.content) : ''),
    [page],
  );

  if (!page) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-neutral-950">Halaman tidak ditemukan</h1>
      </div>
    );
  }

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setFormError('Mohon lengkapi seluruh kolom formulir sebelum mengirim.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Format alamat email tidak valid.');
      return;
    }
    setSending(true);
    try {
      await submitContactMessage({
        name,
        email,
        subject,
        message,
        createdAt: new Date().toISOString(),
      });
      setSent(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setFormError(
        `Pesan belum dapat terkirim ke database. Anda dapat menghubungi langsung melalui ${data.siteSettings.contactEmail}.`,
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
      <SeoHead
        title={page.seoTitle || `${page.title} – SKETZAPEDIA`}
        description={page.seoDescription}
        canonicalPath={`/${page.slug}`}
      />
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: page.title }]} />

      <h1 className="font-display text-3xl font-extrabold text-neutral-950 sm:text-4xl">
        {page.title}
      </h1>
      <p className="mt-2 text-xs text-neutral-500">
        Terakhir diperbarui: {formatDateId(page.updatedAt)}
      </p>

      <div className="sk-prose mt-8" dangerouslySetInnerHTML={{ __html: safeHtml }} />

      {slug === 'kebijakan-privasi' && (
        <div className="mt-8 rounded-xl border border-neutral-200 bg-[#f7f8f6] p-6">
          <h2 className="font-display text-base font-bold text-neutral-950">
            Kelola Draf Lokal Anda
          </h2>
          <p className="mt-1.5 text-sm text-neutral-600">
            Hapus seluruh draf quotation, invoice, dan perencanaan yang tersimpan di browser perangkat ini.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={async () => {
                await clearAllDrafts();
                setDraftsCleared(true);
              }}
              className="sk-btn-secondary"
            >
              <Trash2 className="h-4 w-4" />
              Hapus Semua Draf Lokal
            </button>
            {draftsCleared && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-lime-800">
                <CheckCircle2 className="h-4 w-4" />
                Semua draf lokal telah dibersihkan.
              </span>
            )}
          </div>
        </div>
      )}

      {slug === 'kontak-kami' && (
        <div className="mt-10 rounded-xl border border-neutral-200 bg-[#f7f8f6] p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-neutral-950">Kirim Pesan</h2>
          <p className="mt-1 text-sm text-neutral-600">
            Pesan Anda dikirim secara aman dan hanya dapat dibaca oleh administrator Sketzapedia.
          </p>

          {sent ? (
            <div className="mt-6 rounded-lg border border-lime-300 bg-lime-50 p-4 text-sm text-lime-950">
              Terima kasih. Pesan Anda telah diterima dan akan kami tinjau segera.
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="sk-label" htmlFor="contact-name">Nama Lengkap</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={120}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="sk-input"
                    placeholder="Nama Anda"
                  />
                </div>
                <div>
                  <label className="sk-label" htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={180}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="sk-input"
                    placeholder="nama@domain.com"
                  />
                </div>
              </div>
              <div>
                <label className="sk-label" htmlFor="contact-subject">Subjek</label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  maxLength={180}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="sk-input"
                  placeholder="Contoh: Usulan tool baru atau koreksi rumus"
                />
              </div>
              <div>
                <label className="sk-label" htmlFor="contact-message">Pesan</label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  maxLength={3000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="sk-input"
                  placeholder="Tuliskan pertanyaan atau masukan Anda..."
                />
              </div>
              {formError && <p className="text-sm text-red-700">{formError}</p>}
              <button type="submit" disabled={sending} className="sk-btn-primary">
                {sending ? 'Mengirim...' : 'Kirim Pesan'}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
