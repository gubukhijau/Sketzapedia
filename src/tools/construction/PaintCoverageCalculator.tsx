import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { formatNumber, formatRupiah, safeId, safeNumber } from '../../lib/format';
import { calcPaintCoverage } from '../engines/calculations';
import { ToolActionBar } from '../ToolActionBar';

interface Wall {
  id: string;
  label: string;
  length: number;
  height: number;
}

const DEFAULT_WALLS: Wall[] = [
  { id: 'w1', label: 'Dinding Utara & Selatan', length: 8, height: 3 },
  { id: 'w2', label: 'Dinding Timur & Barat', length: 6, height: 3 },
];

export const PaintCoverageCalculator: React.FC = () => {
  const [walls, setWalls] = useState<Wall[]>(DEFAULT_WALLS);
  const [deduction, setDeduction] = useState(3.5);
  const [coverage, setCoverage] = useState(11);
  const [coats, setCoats] = useState(2);
  const [pricePerLiter, setPricePerLiter] = useState(75000);

  const res = calcPaintCoverage(walls, deduction, coverage, coats, pricePerLiter);

  const copyText = `Estimasi Cat Dinding:\nLuas Dinding Kotor: ${formatNumber(res.grossWallArea)} m²\nLuas Bukaan Pintu/Jendela: ${formatNumber(deduction)} m²\nLuas Bersih: ${formatNumber(res.netArea)} m²\nTotal Area (${coats} lapis): ${formatNumber(res.totalCoatArea)} m²\nKebutuhan Cat: ${formatNumber(res.requiredLiters, 1)} liter (≈ ${res.gallons25L} galon 2,5 L)\nEstimasi Biaya: ${formatRupiah(res.estimatedCost)}`;

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <ToolActionBar
          copyText={copyText}
          onReset={() => {
            setWalls(DEFAULT_WALLS);
            setDeduction(3.5);
            setCoverage(11);
            setCoats(2);
            setPricePerLiter(75000);
          }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-neutral-900">Daftar Bidang Dinding</span>
            <button
              type="button"
              onClick={() =>
                setWalls((p) => [...p, { id: safeId('wall'), label: `Dinding ${p.length + 1}`, length: 4, height: 3 }])
              }
              className="sk-btn-secondary py-1.5 px-3 text-xs"
            >
              <Plus className="h-3.5 w-3.5" /> Tambah Dinding
            </button>
          </div>

          <div className="space-y-2.5">
            {walls.map((w) => (
              <div key={w.id} className="grid grid-cols-12 items-end gap-2 rounded-lg border border-neutral-200 bg-neutral-50/70 p-3">
                <div className="col-span-5">
                  <label className="sk-label">Nama Bidang</label>
                  <input className="sk-input py-1.5" value={w.label} onChange={(e) => setWalls((p) => p.map((x) => (x.id === w.id ? { ...x, label: e.target.value } : x)))} />
                </div>
                <div className="col-span-3">
                  <label className="sk-label">Panjang (m)</label>
                  <input type="number" min={0} step={0.1} className="sk-input py-1.5" value={w.length} onChange={(e) => setWalls((p) => p.map((x) => (x.id === w.id ? { ...x, length: safeNumber(e.target.value) } : x)))} />
                </div>
                <div className="col-span-3">
                  <label className="sk-label">Tinggi (m)</label>
                  <input type="number" min={0} step={0.1} className="sk-input py-1.5" value={w.height} onChange={(e) => setWalls((p) => p.map((x) => (x.id === w.id ? { ...x, height: safeNumber(e.target.value) } : x)))} />
                </div>
                <div className="col-span-1 flex justify-end">
                  <button
                    type="button"
                    aria-label="Hapus dinding"
                    onClick={() => setWalls((p) => (p.length > 1 ? p.filter((x) => x.id !== w.id) : p))}
                    className="rounded-lg p-1.5 text-neutral-400 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="sk-label">Pengurangan Pintu & Jendela (m²)</label>
              <input type="number" min={0} step={0.1} className="sk-input" value={deduction} onChange={(e) => setDeduction(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Daya Sebar Cat (m² / liter)</label>
              <input type="number" min={1} step={0.5} className="sk-input" value={coverage} onChange={(e) => setCoverage(safeNumber(e.target.value, 10))} />
            </div>
            <div>
              <label className="sk-label">Jumlah Lapisan</label>
              <select className="sk-input" value={coats} onChange={(e) => setCoats(safeNumber(e.target.value, 2))}>
                <option value={1}>1 Lapis</option>
                <option value={2}>2 Lapis (Standar)</option>
                <option value={3}>3 Lapis</option>
              </select>
            </div>
            <div>
              <label className="sk-label">Harga Cat per Liter (Rp)</label>
              <input type="number" min={0} className="sk-input" value={pricePerLiter} onChange={(e) => setPricePerLiter(safeNumber(e.target.value))} />
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-2 tabular-nums">
            <div className="rounded-xl border border-lime-300 bg-lime-50 p-5">
              <p className="text-xs font-semibold text-lime-900">Volume Cat Dibutuhkan</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
                {formatNumber(res.requiredLiters, 1)} <span className="text-base font-semibold">liter</span>
              </p>
              <p className="mt-1 text-xs text-neutral-700">Setara ± {res.gallons25L} galon (2,5 L)</p>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-[#f7f8f6] p-5">
              <p className="text-xs font-medium text-neutral-500">Estimasi Biaya Cat</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-neutral-950">{formatRupiah(res.estimatedCost)}</p>
              {res.pails20L > 0 && (
                <p className="mt-1 text-xs text-neutral-600">
                  Opsi hemat: {res.pails20L} pail (20 L){res.additionalGallons > 0 ? ` + ${res.additionalGallons} galon` : ''}
                </p>
              )}
            </div>
          </div>

          <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white px-5 tabular-nums">
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Luas Dinding Kotor</span>
              <span className="font-semibold">{formatNumber(res.grossWallArea)} m²</span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Pengurangan Pintu/Jendela</span>
              <span className="font-semibold">- {formatNumber(deduction)} m²</span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Luas Bersih</span>
              <span className="font-semibold">{formatNumber(res.netArea)} m²</span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Total Bidang ({coats} lapis)</span>
              <span className="font-semibold">{formatNumber(res.totalCoatArea)} m²</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
