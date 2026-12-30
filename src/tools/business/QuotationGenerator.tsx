import React, { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { formatRupiah, safeId, safeNumber, todayIsoDate } from '../../lib/format';
import { deleteDraft, loadDraft, saveDraft } from '../../lib/indexedDb';
import { exportBusinessDocumentPdf } from '../../lib/pdfExport';
import { calcDocumentTotals, DocItemInput } from '../engines/calculations';
import { ToolActionBar } from '../ToolActionBar';

const DRAFT_KEY = 'tool_01_quotation';

type TemplateType = 'minimalis' | 'korporat' | 'lime';

interface QuotationState {
  template: TemplateType;
  docNumber: string;
  issueDate: string;
  validUntil: string;
  senderName: string;
  senderAddress: string;
  senderPhone: string;
  senderEmail: string;
  clientName: string;
  clientCompany: string;
  clientAddress: string;
  clientPhone: string;
  items: DocItemInput[];
  discountPercent: number;
  taxPercent: number;
  additionalCost: number;
  paymentInfo: string;
  notes: string;
  signatoryName: string;
}

const DEFAULT_STATE = (): QuotationState => {
  const issue = todayIsoDate();
  const valid = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
  return {
    template: 'lime',
    docNumber: 'QT-2026-001',
    issueDate: issue,
    validUntil: valid,
    senderName: 'Studio Kreatif Nusantara',
    senderAddress: 'Jl. Sudirman No. 45, Jakarta Selatan',
    senderPhone: '0812-3456-7890',
    senderEmail: 'halo@studionusantara.id',
    clientName: 'Budi Santoso',
    clientCompany: 'PT Maju Bersama',
    clientAddress: 'Jl. Asia Afrika No. 12, Bandung',
    clientPhone: '0813-9876-5432',
    items: [
      { id: 'i1', description: 'Perancangan Identitas Visual & Logo', qty: 1, unit: 'paket', unitPrice: 6500000 },
      { id: 'i2', description: 'Buku Panduan Brand (Brand Guideline)', qty: 1, unit: 'dokumen', unitPrice: 2000000 },
    ],
    discountPercent: 5,
    taxPercent: 11,
    additionalCost: 250000,
    paymentInfo: 'DP 50% saat persetujuan penawaran. Pelunasan 50% setelah serah terima file akhir.',
    notes: 'Penawaran berlaku 14 hari kalender sejak tanggal terbit. Revisi minor maksimal 2 kali.',
    signatoryName: 'Rina Wijaya',
  };
};

export const QuotationGenerator: React.FC = () => {
  const [state, setState] = useState<QuotationState>(DEFAULT_STATE);
  const [draftMsg, setDraftMsg] = useState('');

  useEffect(() => {
    loadDraft<QuotationState>(DRAFT_KEY).then((saved) => {
      if (saved && Array.isArray(saved.items) && saved.items.length > 0) {
        setState(saved);
      }
    });
  }, []);

  const totals = calcDocumentTotals(
    state.items,
    state.discountPercent,
    state.taxPercent,
    state.additionalCost,
  );

  const updateItem = (id: string, patch: Partial<DocItemInput>) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const addItem = () => {
    setState((prev) => ({
      ...prev,
      items: [...prev.items, { id: safeId('q'), description: '', qty: 1, unit: 'paket', unitPrice: 0 }],
    }));
  };

  const removeItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.length > 1 ? prev.items.filter((i) => i.id !== id) : prev.items,
    }));
  };

  const handleSaveDraft = async () => {
    const ok = await saveDraft(DRAFT_KEY, state);
    setDraftMsg(ok ? 'Draf tersimpan lokal di perangkat Anda.' : 'Penyimpanan lokal tidak tersedia.');
    setTimeout(() => setDraftMsg(''), 3000);
  };

  const handleDeleteDraft = async () => {
    await deleteDraft(DRAFT_KEY);
    setState(DEFAULT_STATE());
    setDraftMsg('Draf lokal dihapus.');
    setTimeout(() => setDraftMsg(''), 3000);
  };

  const handleDownloadPdf = () => {
    exportBusinessDocumentPdf({
      docType: 'QUOTATION',
      template: state.template,
      docNumber: state.docNumber,
      issueDate: state.issueDate,
      dueOrValidDate: state.validUntil,
      senderName: state.senderName,
      senderAddress: state.senderAddress,
      senderPhone: state.senderPhone,
      senderEmail: state.senderEmail,
      clientName: state.clientName,
      clientCompany: state.clientCompany,
      clientAddress: state.clientAddress,
      clientPhone: state.clientPhone,
      items: state.items,
      discountPercent: state.discountPercent,
      taxPercent: state.taxPercent,
      additionalCost: state.additionalCost,
      notes: state.notes,
      paymentInfo: state.paymentInfo,
      signatoryName: state.signatoryName,
    });
  };

  const summaryText = `SURAT PENAWARAN HARGA (${state.docNumber})\nDari: ${state.senderName}\nKepada: ${state.clientName} - ${state.clientCompany}\nSubtotal: ${formatRupiah(totals.subtotal)}\nDiskon (${state.discountPercent}%): -${formatRupiah(totals.discountAmount)}\nPPN (${state.taxPercent}%): ${formatRupiah(totals.taxAmount)}\nBiaya Tambahan: ${formatRupiah(totals.additionalCost)}\nTOTAL: ${formatRupiah(totals.grandTotal)}`;

  const previewHeaderStyle =
    state.template === 'lime'
      ? 'bg-lime-400 text-neutral-950'
      : state.template === 'korporat'
        ? 'bg-slate-900 text-white'
        : 'border-b border-neutral-200 bg-white text-neutral-950';

  return (
    <div className="space-y-6">
      {/* Template selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
        <div className="flex items-center gap-2" role="group" aria-label="Pilih template dokumen">
          <span className="text-xs font-medium text-neutral-500 mr-1">Template:</span>
          {([
            { id: 'lime', label: 'Lime Modern' },
            { id: 'korporat', label: 'Korporat' },
            { id: 'minimalis', label: 'Minimalis' },
          ] as { id: TemplateType; label: string }[]).map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => setState((p) => ({ ...p, template: tpl.id }))}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                state.template === tpl.id
                  ? 'bg-neutral-900 text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {tpl.label}
            </button>
          ))}
        </div>
        <ToolActionBar
          onDownload={handleDownloadPdf}
          downloadLabel="Unduh PDF"
          copyText={summaryText}
          onSaveDraft={handleSaveDraft}
          onDeleteDraft={handleDeleteDraft}
          onReset={() => setState(DEFAULT_STATE())}
          draftSavedLabel={draftMsg}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Form */}
        <div className="space-y-6 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="sk-label">Nomor Quotation</label>
              <input
                className="sk-input"
                value={state.docNumber}
                onChange={(e) => setState((p) => ({ ...p, docNumber: e.target.value }))}
              />
            </div>
            <div>
              <label className="sk-label">Tanggal Terbit</label>
              <input
                type="date"
                className="sk-input"
                value={state.issueDate}
                onChange={(e) => setState((p) => ({ ...p, issueDate: e.target.value }))}
              />
            </div>
            <div>
              <label className="sk-label">Berlaku s/d</label>
              <input
                type="date"
                className="sk-input"
                value={state.validUntil}
                onChange={(e) => setState((p) => ({ ...p, validUntil: e.target.value }))}
              />
            </div>
          </div>

          <fieldset className="space-y-3 border-t border-neutral-200 pt-4">
            <legend className="text-sm font-bold text-neutral-900">Informasi Perusahaan Pengirim</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="sk-label">Nama Usaha / Studio</label>
                <input
                  className="sk-input"
                  value={state.senderName}
                  onChange={(e) => setState((p) => ({ ...p, senderName: e.target.value }))}
                />
              </div>
              <div>
                <label className="sk-label">Nama Penanda Tangan</label>
                <input
                  className="sk-input"
                  value={state.signatoryName}
                  onChange={(e) => setState((p) => ({ ...p, signatoryName: e.target.value }))}
                />
              </div>
              <div>
                <label className="sk-label">Telepon</label>
                <input
                  className="sk-input"
                  value={state.senderPhone}
                  onChange={(e) => setState((p) => ({ ...p, senderPhone: e.target.value }))}
                />
              </div>
              <div>
                <label className="sk-label">Email</label>
                <input
                  className="sk-input"
                  value={state.senderEmail}
                  onChange={(e) => setState((p) => ({ ...p, senderEmail: e.target.value }))}
                />
              </div>
            </div>
            <div>
              <label className="sk-label">Alamat</label>
              <input
                className="sk-input"
                value={state.senderAddress}
                onChange={(e) => setState((p) => ({ ...p, senderAddress: e.target.value }))}
              />
            </div>
          </fieldset>

          <fieldset className="space-y-3 border-t border-neutral-200 pt-4">
            <legend className="text-sm font-bold text-neutral-900">Data Pelanggan</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="sk-label">Nama Penerima / PIC</label>
                <input
                  className="sk-input"
                  value={state.clientName}
                  onChange={(e) => setState((p) => ({ ...p, clientName: e.target.value }))}
                />
              </div>
              <div>
                <label className="sk-label">Nama Perusahaan Klien</label>
                <input
                  className="sk-input"
                  value={state.clientCompany}
                  onChange={(e) => setState((p) => ({ ...p, clientCompany: e.target.value }))}
                />
              </div>
              <div>
                <label className="sk-label">Telepon Klien</label>
                <input
                  className="sk-input"
                  value={state.clientPhone}
                  onChange={(e) => setState((p) => ({ ...p, clientPhone: e.target.value }))}
                />
              </div>
              <div>
                <label className="sk-label">Alamat Klien</label>
                <input
                  className="sk-input"
                  value={state.clientAddress}
                  onChange={(e) => setState((p) => ({ ...p, clientAddress: e.target.value }))}
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="space-y-3 border-t border-neutral-200 pt-4">
            <div className="flex items-center justify-between">
              <legend className="text-sm font-bold text-neutral-900">Item Jasa / Produk</legend>
              <button type="button" onClick={addItem} className="sk-btn-secondary py-1.5 px-3 text-xs">
                <Plus className="h-3.5 w-3.5" />
                Tambah Baris
              </button>
            </div>
            <div className="space-y-3">
              {state.items.map((item) => (
                <div key={item.id} className="rounded-lg border border-neutral-200 bg-neutral-50/70 p-3 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <input
                      className="sk-input"
                      placeholder="Deskripsi jasa atau produk"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, { description: e.target.value })}
                    />
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label="Hapus item"
                      className="rounded-lg p-2 text-neutral-400 hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="sk-label">Qty</label>
                      <input
                        type="number"
                        min={0}
                        className="sk-input"
                        value={item.qty}
                        onChange={(e) => updateItem(item.id, { qty: safeNumber(e.target.value) })}
                      />
                    </div>
                    <div>
                      <label className="sk-label">Satuan</label>
                      <input
                        className="sk-input"
                        value={item.unit}
                        onChange={(e) => updateItem(item.id, { unit: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="sk-label">Harga (Rp)</label>
                      <input
                        type="number"
                        min={0}
                        className="sk-input"
                        value={item.unitPrice}
                        onChange={(e) => updateItem(item.id, { unitPrice: safeNumber(e.target.value) })}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-3 border-t border-neutral-200 pt-4 sm:grid-cols-3">
            <div>
              <label className="sk-label">Diskon (%)</label>
              <input
                type="number"
                min={0}
                max={100}
                className="sk-input"
                value={state.discountPercent}
                onChange={(e) => setState((p) => ({ ...p, discountPercent: safeNumber(e.target.value) }))}
              />
            </div>
            <div>
              <label className="sk-label">Pajak / PPN (%)</label>
              <input
                type="number"
                min={0}
                max={100}
                className="sk-input"
                value={state.taxPercent}
                onChange={(e) => setState((p) => ({ ...p, taxPercent: safeNumber(e.target.value) }))}
              />
            </div>
            <div>
              <label className="sk-label">Biaya Tambahan (Rp)</label>
              <input
                type="number"
                min={0}
                className="sk-input"
                value={state.additionalCost}
                onChange={(e) => setState((p) => ({ ...p, additionalCost: safeNumber(e.target.value) }))}
              />
            </div>
          </div>

          <div className="grid gap-3">
            <div>
              <label className="sk-label">Informasi Pembayaran</label>
              <textarea
                rows={2}
                className="sk-input"
                value={state.paymentInfo}
                onChange={(e) => setState((p) => ({ ...p, paymentInfo: e.target.value }))}
              />
            </div>
            <div>
              <label className="sk-label">Catatan & Syarat</label>
              <textarea
                rows={2}
                className="sk-input"
                value={state.notes}
                onChange={(e) => setState((p) => ({ ...p, notes: e.target.value }))}
              />
            </div>
          </div>
        </div>

        {/* Live preview */}
        <div className="lg:col-span-6">
          <div className="sticky top-20 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
            <div className={`px-6 py-5 ${previewHeaderStyle}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-lg font-extrabold">{state.senderName || 'Nama Perusahaan'}</p>
                  <p className="mt-1 text-xs opacity-80">{state.senderAddress}</p>
                  <p className="text-xs opacity-80">
                    {[state.senderPhone, state.senderEmail].filter(Boolean).join(' · ')}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-display text-sm font-bold tracking-wider">QUOTATION</p>
                  <p className="mt-0.5 font-mono text-xs opacity-85">{state.docNumber}</p>
                </div>
              </div>
            </div>

            <div className="p-6 text-xs">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="font-semibold text-neutral-500">Ditujukan kepada</p>
                  <p className="mt-1 text-sm font-bold text-neutral-950">{state.clientName || '-'}</p>
                  {state.clientCompany && <p className="text-neutral-700">{state.clientCompany}</p>}
                  <p className="text-neutral-500">{state.clientAddress}</p>
                </div>
                <div className="sm:text-right">
                  <p className="text-neutral-500">Tanggal terbit: <span className="font-medium text-neutral-900">{state.issueDate}</span></p>
                  <p className="mt-1 text-neutral-500">Berlaku s/d: <span className="font-medium text-neutral-900">{state.validUntil}</span></p>
                </div>
              </div>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-y border-neutral-200 text-neutral-500">
                      <th className="py-2 font-medium">Deskripsi</th>
                      <th className="py-2 text-right font-medium">Qty</th>
                      <th className="py-2 text-right font-medium">Harga</th>
                      <th className="py-2 text-right font-medium">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 tabular-nums">
                    {state.items.map((item) => (
                      <tr key={item.id}>
                        <td className="py-2.5 pr-3 text-neutral-900">{item.description || '-'}</td>
                        <td className="py-2.5 text-right text-neutral-600">
                          {item.qty} {item.unit}
                        </td>
                        <td className="py-2.5 text-right text-neutral-600">{formatRupiah(item.unitPrice)}</td>
                        <td className="py-2.5 text-right font-medium text-neutral-900">
                          {formatRupiah(item.qty * item.unitPrice)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-5 ml-auto max-w-xs space-y-1.5 tabular-nums">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span>{formatRupiah(totals.subtotal)}</span>
                </div>
                {state.discountPercent > 0 && (
                  <div className="flex justify-between text-neutral-600">
                    <span>Diskon ({state.discountPercent}%)</span>
                    <span>- {formatRupiah(totals.discountAmount)}</span>
                  </div>
                )}
                {state.taxPercent > 0 && (
                  <div className="flex justify-between text-neutral-600">
                    <span>PPN ({state.taxPercent}%)</span>
                    <span>{formatRupiah(totals.taxAmount)}</span>
                  </div>
                )}
                {state.additionalCost > 0 && (
                  <div className="flex justify-between text-neutral-600">
                    <span>Biaya Tambahan</span>
                    <span>{formatRupiah(totals.additionalCost)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-neutral-200 pt-2 text-sm font-bold text-neutral-950">
                  <span>Total Akhir</span>
                  <span>{formatRupiah(totals.grandTotal)}</span>
                </div>
              </div>

              {(state.paymentInfo || state.notes) && (
                <div className="mt-6 space-y-2 border-t border-neutral-100 pt-4 text-neutral-600">
                  {state.paymentInfo && <p><strong className="text-neutral-900">Pembayaran:</strong> {state.paymentInfo}</p>}
                  {state.notes && <p><strong className="text-neutral-900">Catatan:</strong> {state.notes}</p>}
                </div>
              )}

              <div className="mt-8 text-right">
                <p className="text-neutral-500">Hormat kami,</p>
                <p className="mt-8 font-semibold text-neutral-950">{state.signatoryName || state.senderName}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
