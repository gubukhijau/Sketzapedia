import React, { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { formatRupiah, safeId, safeNumber, todayIsoDate } from '../../lib/format';
import { deleteDraft, loadDraft, saveDraft } from '../../lib/indexedDb';
import { exportBusinessDocumentPdf } from '../../lib/pdfExport';
import { calcDocumentTotals, DocItemInput } from '../engines/calculations';
import { ToolActionBar } from '../ToolActionBar';

const DRAFT_KEY = 'tool_02_invoice';

interface InvoiceState {
  docMode: 'INVOICE' | 'KUITANSI';
  invoiceNumber: string;
  issueDate: string;
  paymentDate: string;
  status: 'Belum Lunas' | 'Sebagian' | 'Lunas';
  paidAmount: number;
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

const DEFAULT_INVOICE = (): InvoiceState => ({
  docMode: 'INVOICE',
  invoiceNumber: 'INV/2026/12/014',
  issueDate: todayIsoDate(),
  paymentDate: todayIsoDate(),
  status: 'Belum Lunas',
  paidAmount: 0,
  senderName: 'Cipta Digital Indonesia',
  senderAddress: 'Jl. Kemang Raya No. 88, Jakarta Selatan',
  senderPhone: '0811-2233-4455',
  senderEmail: 'billing@ciptadigital.id',
  clientName: 'Siti Rahma',
  clientCompany: 'CV Berkah Mandiri',
  clientAddress: 'Jl. Diponegoro No. 21, Surabaya',
  clientPhone: '0812-8899-0011',
  items: [
    { id: 'inv1', description: 'Pengembangan Website Profil Perusahaan', qty: 1, unit: 'proyek', unitPrice: 5500000 },
    { id: 'inv2', description: 'Pemeliharaan & Hosting 1 Tahun', qty: 1, unit: 'tahun', unitPrice: 1200000 },
  ],
  discountPercent: 0,
  taxPercent: 0,
  additionalCost: 0,
  paymentInfo: 'Transfer Bank BCA: 123-456-7890 a/n Cipta Digital Indonesia',
  notes: 'Mohon cantumkan nomor invoice pada berita transfer.',
  signatoryName: 'Dimas Pratama',
});

export const InvoiceReceiptGenerator: React.FC = () => {
  const [state, setState] = useState<InvoiceState>(DEFAULT_INVOICE);
  const [draftMsg, setDraftMsg] = useState('');

  useEffect(() => {
    loadDraft<InvoiceState>(DRAFT_KEY).then((saved) => {
      if (saved && Array.isArray(saved.items) && saved.items.length > 0) setState(saved);
    });
  }, []);

  const totals = calcDocumentTotals(
    state.items,
    state.discountPercent,
    state.taxPercent,
    state.additionalCost,
    state.status === 'Lunas' ? undefined : state.paidAmount,
  );
  const effectivePaid = state.status === 'Lunas' ? totals.grandTotal : state.paidAmount;
  const remaining = Math.max(0, totals.grandTotal - effectivePaid);

  const handleSaveDraft = async () => {
    const ok = await saveDraft(DRAFT_KEY, state);
    setDraftMsg(ok ? 'Draf tersimpan lokal.' : 'Gagal menyimpan draf lokal.');
    setTimeout(() => setDraftMsg(''), 3000);
  };

  const handleDeleteDraft = async () => {
    await deleteDraft(DRAFT_KEY);
    setState(DEFAULT_INVOICE());
    setDraftMsg('Draf lokal dihapus.');
    setTimeout(() => setDraftMsg(''), 3000);
  };

  const handleDownloadPdf = () => {
    exportBusinessDocumentPdf({
      docType: state.docMode,
      template: state.docMode === 'KUITANSI' ? 'lime' : 'korporat',
      docNumber: state.invoiceNumber,
      issueDate: state.issueDate,
      dueOrValidDate: state.paymentDate,
      statusLabel: state.status,
      paidAmount: effectivePaid,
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

  const summaryText = `${state.docMode} ${state.invoiceNumber}\nKlien: ${state.clientName} (${state.clientCompany})\nStatus: ${state.status}\nTotal: ${formatRupiah(totals.grandTotal)}\nDibayar: ${formatRupiah(effectivePaid)}\nSisa: ${formatRupiah(remaining)}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
        <div className="flex items-center gap-1 rounded-lg bg-neutral-100 p-1" role="group">
          {(['INVOICE', 'KUITANSI'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setState((p) => ({ ...p, docMode: mode, status: mode === 'KUITANSI' ? 'Lunas' : p.status }))}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                state.docMode === mode ? 'bg-white text-neutral-950 shadow-sm' : 'text-neutral-600'
              }`}
            >
              {mode === 'INVOICE' ? 'Mode Invoice' : 'Mode Kuitansi'}
            </button>
          ))}
        </div>

        <ToolActionBar
          onDownload={handleDownloadPdf}
          downloadLabel={`Unduh ${state.docMode === 'INVOICE' ? 'Invoice' : 'Kuitansi'} PDF`}
          copyText={summaryText}
          onSaveDraft={handleSaveDraft}
          onDeleteDraft={handleDeleteDraft}
          onReset={() => setState(DEFAULT_INVOICE())}
          draftSavedLabel={draftMsg}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="sk-label">Nomor {state.docMode === 'INVOICE' ? 'Invoice' : 'Kuitansi'}</label>
              <input
                className="sk-input"
                value={state.invoiceNumber}
                onChange={(e) => setState((p) => ({ ...p, invoiceNumber: e.target.value }))}
              />
            </div>
            <div>
              <label className="sk-label">Status Pembayaran</label>
              <select
                className="sk-input"
                value={state.status}
                onChange={(e) => setState((p) => ({ ...p, status: e.target.value as InvoiceState['status'] }))}
              >
                <option value="Belum Lunas">Belum Lunas</option>
                <option value="Sebagian">Sebagian (DP)</option>
                <option value="Lunas">Lunas</option>
              </select>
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
              <label className="sk-label">{state.status === 'Lunas' ? 'Tanggal Pembayaran' : 'Jatuh Tempo'}</label>
              <input
                type="date"
                className="sk-input"
                value={state.paymentDate}
                onChange={(e) => setState((p) => ({ ...p, paymentDate: e.target.value }))}
              />
            </div>
          </div>

          {state.status === 'Sebagian' && (
            <div>
              <label className="sk-label">Jumlah Sudah Dibayar / DP (Rp)</label>
              <input
                type="number"
                min={0}
                className="sk-input"
                value={state.paidAmount}
                onChange={(e) => setState((p) => ({ ...p, paidAmount: safeNumber(e.target.value) }))}
              />
            </div>
          )}

          <div className="grid gap-3 border-t border-neutral-200 pt-4 sm:grid-cols-2">
            <div>
              <label className="sk-label">Nama Pengirim / Usaha</label>
              <input className="sk-input" value={state.senderName} onChange={(e) => setState((p) => ({ ...p, senderName: e.target.value }))} />
            </div>
            <div>
              <label className="sk-label">Nama Pelanggan</label>
              <input className="sk-input" value={state.clientName} onChange={(e) => setState((p) => ({ ...p, clientName: e.target.value }))} />
            </div>
            <div>
              <label className="sk-label">Perusahaan Klien</label>
              <input className="sk-input" value={state.clientCompany} onChange={(e) => setState((p) => ({ ...p, clientCompany: e.target.value }))} />
            </div>
            <div>
              <label className="sk-label">Penanda Tangan</label>
              <input className="sk-input" value={state.signatoryName} onChange={(e) => setState((p) => ({ ...p, signatoryName: e.target.value }))} />
            </div>
          </div>

          <div className="space-y-3 border-t border-neutral-200 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-neutral-900">Rincian Produk / Jasa</span>
              <button
                type="button"
                onClick={() =>
                  setState((p) => ({
                    ...p,
                    items: [...p.items, { id: safeId('inv'), description: '', qty: 1, unit: 'pcs', unitPrice: 0 }],
                  }))
                }
                className="sk-btn-secondary py-1.5 px-3 text-xs"
              >
                <Plus className="h-3.5 w-3.5" /> Tambah Item
              </button>
            </div>
            {state.items.map((item) => (
              <div key={item.id} className="rounded-lg border border-neutral-200 bg-neutral-50/70 p-3 space-y-2">
                <div className="flex gap-2">
                  <input
                    className="sk-input"
                    placeholder="Nama produk / layanan"
                    value={item.description}
                    onChange={(e) =>
                      setState((p) => ({
                        ...p,
                        items: p.items.map((i) => (i.id === item.id ? { ...i, description: e.target.value } : i)),
                      }))
                    }
                  />
                  <button
                    type="button"
                    aria-label="Hapus item"
                    onClick={() =>
                      setState((p) => ({
                        ...p,
                        items: p.items.length > 1 ? p.items.filter((i) => i.id !== item.id) : p.items,
                      }))
                    }
                    className="rounded-lg p-2 text-neutral-400 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    min={0}
                    className="sk-input"
                    placeholder="Qty"
                    value={item.qty}
                    onChange={(e) =>
                      setState((p) => ({
                        ...p,
                        items: p.items.map((i) => (i.id === item.id ? { ...i, qty: safeNumber(e.target.value) } : i)),
                      }))
                    }
                  />
                  <input
                    className="sk-input"
                    placeholder="Satuan"
                    value={item.unit}
                    onChange={(e) =>
                      setState((p) => ({
                        ...p,
                        items: p.items.map((i) => (i.id === item.id ? { ...i, unit: e.target.value } : i)),
                      }))
                    }
                  />
                  <input
                    type="number"
                    min={0}
                    className="sk-input"
                    placeholder="Harga"
                    value={item.unitPrice}
                    onChange={(e) =>
                      setState((p) => ({
                        ...p,
                        items: p.items.map((i) => (i.id === item.id ? { ...i, unitPrice: safeNumber(e.target.value) } : i)),
                      }))
                    }
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="sk-label">Diskon (%)</label>
              <input type="number" min={0} max={100} className="sk-input" value={state.discountPercent} onChange={(e) => setState((p) => ({ ...p, discountPercent: safeNumber(e.target.value) }))} />
            </div>
            <div>
              <label className="sk-label">PPN (%)</label>
              <input type="number" min={0} max={100} className="sk-input" value={state.taxPercent} onChange={(e) => setState((p) => ({ ...p, taxPercent: safeNumber(e.target.value) }))} />
            </div>
            <div>
              <label className="sk-label">Biaya Lain</label>
              <input type="number" min={0} className="sk-input" value={state.additionalCost} onChange={(e) => setState((p) => ({ ...p, additionalCost: safeNumber(e.target.value) }))} />
            </div>
          </div>

          <div>
            <label className="sk-label">Instruksi Pembayaran / Rekening</label>
            <textarea rows={2} className="sk-input" value={state.paymentInfo} onChange={(e) => setState((p) => ({ ...p, paymentInfo: e.target.value }))} />
          </div>
        </div>

        {/* Live Preview */}
        <div className="lg:col-span-6">
          <div className="sticky top-20 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
            <div className={`px-6 py-5 ${state.docMode === 'KUITANSI' ? 'bg-lime-400 text-neutral-950' : 'bg-slate-900 text-white'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display text-lg font-extrabold">{state.senderName}</p>
                  <p className="text-xs opacity-80">{state.senderAddress}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-base font-extrabold">{state.docMode}</p>
                  <p className="font-mono text-xs opacity-80">{state.invoiceNumber}</p>
                </div>
              </div>
            </div>

            <div className="p-6 text-xs space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-neutral-500">
                    {state.docMode === 'KUITANSI' ? 'Telah diterima dari' : 'Tagihan kepada'}
                  </p>
                  <p className="mt-1 text-sm font-bold text-neutral-950">{state.clientName}</p>
                  <p className="text-neutral-600">{state.clientCompany}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-neutral-900">Status: {state.status}</p>
                  <p className="mt-1 text-neutral-500">Terbit: {state.issueDate}</p>
                  <p className="text-neutral-500">{state.status === 'Lunas' ? 'Dibayar' : 'Jatuh tempo'}: {state.paymentDate}</p>
                </div>
              </div>

              <table className="w-full border-collapse text-left tabular-nums">
                <thead>
                  <tr className="border-y border-neutral-200 text-neutral-500">
                    <th className="py-2 font-medium">Item</th>
                    <th className="py-2 text-right font-medium">Qty</th>
                    <th className="py-2 text-right font-medium">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {state.items.map((item) => (
                    <tr key={item.id}>
                      <td className="py-2.5 text-neutral-900">{item.description || '-'}</td>
                      <td className="py-2.5 text-right text-neutral-600">{item.qty} {item.unit}</td>
                      <td className="py-2.5 text-right font-medium text-neutral-900">{formatRupiah(item.qty * item.unitPrice)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="ml-auto max-w-xs space-y-1.5 tabular-nums">
                <div className="flex justify-between text-neutral-600">
                  <span>Total Tagihan</span>
                  <span className="font-semibold text-neutral-900">{formatRupiah(totals.grandTotal)}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Sudah Dibayar</span>
                  <span>{formatRupiah(effectivePaid)}</span>
                </div>
                <div className="flex justify-between border-t border-neutral-200 pt-2 text-sm font-bold text-neutral-950">
                  <span>Sisa Tagihan</span>
                  <span>{formatRupiah(remaining)}</span>
                </div>
              </div>

              <div className="border-t border-neutral-100 pt-4 text-neutral-600">
                <p><strong className="text-neutral-900">Rekening / Info:</strong> {state.paymentInfo}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
