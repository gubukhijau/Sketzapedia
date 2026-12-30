import React, { useEffect, useState } from 'react';
import { formatRupiah, safeNumber } from '../../lib/format';
import { deleteDraft, loadDraft, saveDraft } from '../../lib/indexedDb';
import { exportSummaryPdf } from '../../lib/pdfExport';
import { ToolActionBar } from '../ToolActionBar';

const DRAFT_KEY = 'tool_19_event_budget';

interface EventState {
  eventType: string;
  guestCount: number;
  budgetCap: number;
  venue: number;
  cateringPerPax: number;
  decoration: number;
  documentation: number;
  entertainment: number;
  other: number;
}

const PRESETS: Record<string, Partial<EventState>> = {
  Seminar: { guestCount: 100, budgetCap: 20000000, venue: 6000000, cateringPerPax: 55000, decoration: 2000000, documentation: 2500000, entertainment: 1000000, other: 1500000 },
  Pernikahan: { guestCount: 250, budgetCap: 120000000, venue: 25000000, cateringPerPax: 140000, decoration: 18000000, documentation: 12000000, entertainment: 7500000, other: 10000000 },
  'Ulang Tahun': { guestCount: 50, budgetCap: 12000000, venue: 3000000, cateringPerPax: 75000, decoration: 2000000, documentation: 1500000, entertainment: 500000, other: 750000 },
  'Gathering Kantor': { guestCount: 80, budgetCap: 30000000, venue: 8000000, cateringPerPax: 110000, decoration: 2500000, documentation: 3000000, entertainment: 4000000, other: 2000000 },
};

const DEFAULT_EVENT = (): EventState => ({
  eventType: 'Seminar',
  guestCount: 100,
  budgetCap: 20000000,
  venue: 6000000,
  cateringPerPax: 55000,
  decoration: 2000000,
  documentation: 2500000,
  entertainment: 1000000,
  other: 1500000,
});

export const EventBudgetPlanner: React.FC = () => {
  const [state, setState] = useState<EventState>(DEFAULT_EVENT);
  const [draftMsg, setDraftMsg] = useState('');

  useEffect(() => {
    loadDraft<EventState>(DRAFT_KEY).then((saved) => {
      if (saved && typeof saved.guestCount === 'number') setState(saved);
    });
  }, []);

  const cateringTotal = Math.max(0, state.guestCount) * Math.max(0, state.cateringPerPax);
  const totalBudget =
    state.venue + cateringTotal + state.decoration + state.documentation + state.entertainment + state.other;
  const costPerGuest = state.guestCount > 0 ? totalBudget / state.guestCount : 0;
  const diff = state.budgetCap - totalBudget;

  const rows: [string, string][] = [
    ['Venue / Gedung', formatRupiah(state.venue)],
    [`Katering (${state.guestCount} × ${formatRupiah(state.cateringPerPax)})`, formatRupiah(cateringTotal)],
    ['Dekorasi & Tata Ruang', formatRupiah(state.decoration)],
    ['Dokumentasi (Foto/Video)', formatRupiah(state.documentation)],
    ['Hiburan / MC / Sound', formatRupiah(state.entertainment)],
    ['Biaya Lainnya', formatRupiah(state.other)],
    ['TOTAL ANGGARAN', formatRupiah(totalBudget)],
    ['Plafon Target', formatRupiah(state.budgetCap)],
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
        <div className="flex flex-wrap gap-2">
          {Object.keys(PRESETS).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setState((prev) => ({ ...prev, eventType: key, ...PRESETS[key] }))}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                state.eventType === key ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
        <ToolActionBar
          copyText={rows.map(([k, v]) => `${k}: ${v}`).join('\n')}
          onDownload={() =>
            exportSummaryPdf(
              `Anggaran Acara – ${state.eventType}`,
              [{ heading: 'Pos Anggaran', rows }],
              'Disarankan menyisihkan dana cadangan 5–10% untuk biaya tak terduga.',
            )
          }
          downloadLabel="Unduh PDF"
          onSaveDraft={async () => {
            await saveDraft(DRAFT_KEY, state);
            setDraftMsg('Draf tersimpan lokal.');
            setTimeout(() => setDraftMsg(''), 3000);
          }}
          onDeleteDraft={async () => {
            await deleteDraft(DRAFT_KEY);
            setState(DEFAULT_EVENT());
            setDraftMsg('Draf dihapus.');
            setTimeout(() => setDraftMsg(''), 3000);
          }}
          onReset={() => setState(DEFAULT_EVENT())}
          draftSavedLabel={draftMsg}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          <div>
            <label className="sk-label">Jumlah Tamu (pax)</label>
            <input type="number" min={1} className="sk-input" value={state.guestCount} onChange={(e) => setState((p) => ({ ...p, guestCount: safeNumber(e.target.value, 1) }))} />
          </div>
          <div>
            <label className="sk-label">Target Plafon Anggaran (Rp)</label>
            <input type="number" min={0} className="sk-input" value={state.budgetCap} onChange={(e) => setState((p) => ({ ...p, budgetCap: safeNumber(e.target.value) }))} />
          </div>
          <div>
            <label className="sk-label">Venue / Sewa Lokasi (Rp)</label>
            <input type="number" min={0} className="sk-input" value={state.venue} onChange={(e) => setState((p) => ({ ...p, venue: safeNumber(e.target.value) }))} />
          </div>
          <div>
            <label className="sk-label">Katering per Tamu (Rp/pax)</label>
            <input type="number" min={0} className="sk-input" value={state.cateringPerPax} onChange={(e) => setState((p) => ({ ...p, cateringPerPax: safeNumber(e.target.value) }))} />
          </div>
          <div>
            <label className="sk-label">Dekorasi (Rp)</label>
            <input type="number" min={0} className="sk-input" value={state.decoration} onChange={(e) => setState((p) => ({ ...p, decoration: safeNumber(e.target.value) }))} />
          </div>
          <div>
            <label className="sk-label">Dokumentasi (Rp)</label>
            <input type="number" min={0} className="sk-input" value={state.documentation} onChange={(e) => setState((p) => ({ ...p, documentation: safeNumber(e.target.value) }))} />
          </div>
          <div>
            <label className="sk-label">MC / Hiburan / Sound (Rp)</label>
            <input type="number" min={0} className="sk-input" value={state.entertainment} onChange={(e) => setState((p) => ({ ...p, entertainment: safeNumber(e.target.value) }))} />
          </div>
          <div>
            <label className="sk-label">Pengeluaran Lain (Rp)</label>
            <input type="number" min={0} className="sk-input" value={state.other} onChange={(e) => setState((p) => ({ ...p, other: safeNumber(e.target.value) }))} />
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-2 tabular-nums">
            <div className="rounded-xl border border-lime-300 bg-lime-50 p-5">
              <p className="text-xs font-semibold text-lime-900">Total Estimasi Acara</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-neutral-950">{formatRupiah(totalBudget)}</p>
              <p className="mt-1 text-xs text-neutral-700">{formatRupiah(costPerGuest)} / tamu</p>
            </div>
            <div className={`rounded-xl border p-5 ${diff < 0 ? 'border-red-300 bg-red-50' : 'border-neutral-200 bg-[#f7f8f6]'}`}>
              <p className="text-xs font-medium text-neutral-600">{diff < 0 ? 'Melebihi Plafon' : 'Sisa Plafon'}</p>
              <p className={`mt-1 font-display text-2xl font-extrabold ${diff < 0 ? 'text-red-700' : 'text-neutral-950'}`}>
                {formatRupiah(Math.abs(diff))}
              </p>
              <p className="mt-1 text-xs text-neutral-600">Target {formatRupiah(state.budgetCap)}</p>
            </div>
          </div>

          <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white px-5 tabular-nums">
            {rows.slice(0, 6).map(([k, v]) => (
              <div key={k} className="flex justify-between py-3 text-sm">
                <span className="text-neutral-600">{k}</span>
                <span className="font-semibold text-neutral-950">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
