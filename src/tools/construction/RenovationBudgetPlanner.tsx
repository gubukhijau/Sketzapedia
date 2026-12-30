import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { formatRupiah, safeId, safeNumber } from '../../lib/format';
import { exportSummaryPdf } from '../../lib/pdfExport';
import { ToolActionBar } from '../ToolActionBar';

interface RenoItem {
  id: string;
  name: string;
  unit: string;
  qty: number;
  unitPrice: number;
}

const QUALITY_MULT = { standar: 1, menengah: 1.35, premium: 1.75 };
const CONDITION_MULT = { baik: 0.9, sedang: 1, berat: 1.25 };

function buildPreset(area: number, renoType: string, quality: keyof typeof QUALITY_MULT, condition: keyof typeof CONDITION_MULT): RenoItem[] {
  const m = QUALITY_MULT[quality] * CONDITION_MULT[condition];
  const r = (v: number) => Math.round(v / 10000) * 10000;
  if (renoType === 'ringan') {
    return [
      { id: 'r1', name: 'Pekerjaan Persiapan & Pembersihan', unit: 'ls', qty: 1, unitPrice: r(1500000 * m) },
      { id: 'r2', name: 'Pengecatan Ulang Dinding & Plafon', unit: 'm²', qty: Math.round(area * 2.5), unitPrice: r(45000 * m) },
      { id: 'r3', name: 'Perbaikan Listrik & Lampu', unit: 'titik', qty: Math.max(4, Math.round(area / 6)), unitPrice: r(225000 * m) },
      { id: 'r4', name: 'Perbaikan Lantai / Penggantian Keramik Sebagian', unit: 'm²', qty: Math.round(area * 0.4), unitPrice: r(210000 * m) },
    ];
  }
  return [
    { id: 'r1', name: 'Pembongkaran & Buang Puing', unit: 'm²', qty: area, unitPrice: r(120000 * m) },
    { id: 'r2', name: 'Pekerjaan Dinding, Plester & Acian', unit: 'm²', qty: Math.round(area * 1.4), unitPrice: r(260000 * m) },
    { id: 'r3', name: 'Pemasangan Lantai Keramik / Granit', unit: 'm²', qty: area, unitPrice: r(290000 * m) },
    { id: 'r4', name: 'Rangka & Plafon Gypsum', unit: 'm²', qty: area, unitPrice: r(165000 * m) },
    { id: 'r5', name: 'Instalasi Listrik & Sanitasi', unit: 'ls', qty: 1, unitPrice: r(area * 185000 * m) },
    { id: 'r6', name: 'Pengecatan Finishing', unit: 'm²', qty: Math.round(area * 2.8), unitPrice: r(50000 * m) },
  ];
}

export const RenovationBudgetPlanner: React.FC = () => {
  const [area, setArea] = useState(45);
  const [condition, setCondition] = useState<keyof typeof CONDITION_MULT>('sedang');
  const [renoType, setRenoType] = useState<'ringan' | 'sedang' | 'total'>('sedang');
  const [quality, setQuality] = useState<keyof typeof QUALITY_MULT>('standar');
  const [contingencyPct, setContingencyPct] = useState(10);
  const [items, setItems] = useState<RenoItem[]>(() => buildPreset(45, 'sedang', 'standar', 'sedang'));

  const subtotal = items.reduce((s, i) => s + Math.max(0, i.qty) * Math.max(0, i.unitPrice), 0);
  const contingency = subtotal * (Math.max(0, contingencyPct) / 100);
  const totalBudget = subtotal + contingency;
  const costPerM2 = area > 0 ? totalBudget / area : 0;

  const pdfRows: [string, string][] = items.map((i) => [
    `${i.name} (${i.qty} ${i.unit} × ${formatRupiah(i.unitPrice)})`,
    formatRupiah(i.qty * i.unitPrice),
  ]);
  pdfRows.push([`Dana Tak Terduga (${contingencyPct}%)`, formatRupiah(contingency)]);
  pdfRows.push(['TOTAL ESTIMASI RAB', formatRupiah(totalBudget)]);

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <ToolActionBar
          copyText={pdfRows.map(([k, v]) => `${k}: ${v}`).join('\n')}
          onDownload={() =>
            exportSummaryPdf(
              'Rencana Anggaran Biaya Renovasi',
              [{ heading: 'Item Pekerjaan', rows: pdfRows }],
              'Catatan: Harga satuan awal bersifat indikatif dan perlu disesuaikan dengan survei harga material serta tukang daerah setempat.',
            )
          }
          downloadLabel="Unduh RAB PDF"
          onReset={() => {
            setArea(45);
            setCondition('sedang');
            setRenoType('sedang');
            setQuality('standar');
            setContingencyPct(10);
            setItems(buildPreset(45, 'sedang', 'standar', 'sedang'));
          }}
        />
      </div>

      <div className="grid gap-4 rounded-xl border border-neutral-200 bg-[#f7f8f6] p-5 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label className="sk-label">Luas Area (m²)</label>
          <input type="number" min={1} className="sk-input" value={area} onChange={(e) => setArea(safeNumber(e.target.value, 1))} />
        </div>
        <div>
          <label className="sk-label">Kondisi Bangunan</label>
          <select className="sk-input" value={condition} onChange={(e) => setCondition(e.target.value as keyof typeof CONDITION_MULT)}>
            <option value="baik">Baik</option>
            <option value="sedang">Sedang</option>
            <option value="berat">Rusak Berat</option>
          </select>
        </div>
        <div>
          <label className="sk-label">Jenis Renovasi</label>
          <select className="sk-input" value={renoType} onChange={(e) => setRenoType(e.target.value as 'ringan' | 'sedang' | 'total')}>
            <option value="ringan">Ringan / Kosmetik</option>
            <option value="sedang">Menengah</option>
            <option value="total">Total / Bongkar</option>
          </select>
        </div>
        <div>
          <label className="sk-label">Kualitas Material</label>
          <select className="sk-input" value={quality} onChange={(e) => setQuality(e.target.value as keyof typeof QUALITY_MULT)}>
            <option value="standar">Standar</option>
            <option value="menengah">Menengah</option>
            <option value="premium">Premium</option>
          </select>
        </div>
        <div className="flex items-end">
          <button
            type="button"
            onClick={() => setItems(buildPreset(area, renoType, quality, condition))}
            className="sk-btn-dark w-full"
          >
            Terapkan Preset
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50 text-xs text-neutral-600">
              <th className="px-4 py-3 font-semibold">Item Pekerjaan</th>
              <th className="px-3 py-3 font-semibold w-24">Volume</th>
              <th className="px-3 py-3 font-semibold w-24">Satuan</th>
              <th className="px-3 py-3 font-semibold w-40">Harga Satuan (Rp)</th>
              <th className="px-4 py-3 text-right font-semibold w-36">Subtotal</th>
              <th className="px-2 py-3 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 tabular-nums">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-2.5">
                  <input
                    className="sk-input py-1.5"
                    value={item.name}
                    onChange={(e) =>
                      setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, name: e.target.value } : i)))
                    }
                  />
                </td>
                <td className="px-3 py-2.5">
                  <input
                    type="number"
                    min={0}
                    className="sk-input py-1.5"
                    value={item.qty}
                    onChange={(e) =>
                      setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, qty: safeNumber(e.target.value) } : i)))
                    }
                  />
                </td>
                <td className="px-3 py-2.5">
                  <input
                    className="sk-input py-1.5"
                    value={item.unit}
                    onChange={(e) =>
                      setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, unit: e.target.value } : i)))
                    }
                  />
                </td>
                <td className="px-3 py-2.5">
                  <input
                    type="number"
                    min={0}
                    className="sk-input py-1.5"
                    value={item.unitPrice}
                    onChange={(e) =>
                      setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, unitPrice: safeNumber(e.target.value) } : i)))
                    }
                  />
                </td>
                <td className="px-4 py-2.5 text-right font-semibold text-neutral-900">
                  {formatRupiah(item.qty * item.unitPrice)}
                </td>
                <td className="px-2 py-2.5">
                  <button
                    type="button"
                    aria-label="Hapus item"
                    onClick={() => setItems((prev) => prev.filter((i) => i.id !== item.id))}
                    className="rounded-lg p-1.5 text-neutral-400 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() =>
            setItems((prev) => [...prev, { id: safeId('reno'), name: 'Pekerjaan Tambahan', unit: 'ls', qty: 1, unitPrice: 0 }])
          }
          className="sk-btn-secondary"
        >
          <Plus className="h-4 w-4" /> Tambah Item Pekerjaan
        </button>

        <div className="flex items-center gap-3">
          <label className="text-xs font-medium text-neutral-600">Dana Tak Terduga (%)</label>
          <input
            type="number"
            min={0}
            max={50}
            className="sk-input w-24 py-1.5"
            value={contingencyPct}
            onChange={(e) => setContingencyPct(safeNumber(e.target.value))}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 tabular-nums">
        <div className="rounded-xl border border-neutral-200 p-5">
          <p className="text-xs text-neutral-500">Subtotal Pekerjaan</p>
          <p className="mt-1 font-display text-xl font-bold text-neutral-950">{formatRupiah(subtotal)}</p>
        </div>
        <div className="rounded-xl border border-neutral-200 p-5">
          <p className="text-xs text-neutral-500">Cadangan ({contingencyPct}%)</p>
          <p className="mt-1 font-display text-xl font-bold text-neutral-950">{formatRupiah(contingency)}</p>
        </div>
        <div className="rounded-xl border border-lime-300 bg-lime-50 p-5">
          <p className="text-xs font-semibold text-lime-900">Estimasi Total RAB</p>
          <p className="mt-1 font-display text-2xl font-extrabold text-neutral-950">{formatRupiah(totalBudget)}</p>
          <p className="mt-0.5 text-xs text-neutral-700">± {formatRupiah(costPerM2)} / m²</p>
        </div>
      </div>
    </div>
  );
};
