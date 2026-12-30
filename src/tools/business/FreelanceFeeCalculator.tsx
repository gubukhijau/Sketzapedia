import React, { useState } from 'react';
import { formatRupiah, safeNumber } from '../../lib/format';
import { calcFreelanceFee } from '../engines/calculations';
import { ToolActionBar } from '../ToolActionBar';

const DEFAULTS = {
  desiredMonthlyIncome: 12000000,
  monthlyOpsCost: 1500000,
  billableHoursPerWeek: 25,
  projectHours: 24,
  complexityMultiplier: 1.25,
  revisionBufferPct: 15,
};

export const FreelanceFeeCalculator: React.FC = () => {
  const [income, setIncome] = useState(DEFAULTS.desiredMonthlyIncome);
  const [ops, setOps] = useState(DEFAULTS.monthlyOpsCost);
  const [weeklyHours, setWeeklyHours] = useState(DEFAULTS.billableHoursPerWeek);
  const [projectHours, setProjectHours] = useState(DEFAULTS.projectHours);
  const [complexity, setComplexity] = useState(DEFAULTS.complexityMultiplier);
  const [buffer, setBuffer] = useState(DEFAULTS.revisionBufferPct);

  const res = calcFreelanceFee(income, ops, weeklyHours, projectHours, complexity, buffer);

  const copyText = `Rekomendasi Biaya Freelance:\nTarif Minimum / Jam: ${formatRupiah(res.baseHourlyRate)}\nEstimasi Durasi: ${projectHours} jam\nBatas Bawah Negosiasi: ${formatRupiah(res.negotiationFloor)}\nRekomendasi Harga Proyek: ${formatRupiah(res.recommendedFee)}\nHarga Penawaran Awal (+15%): ${formatRupiah(res.negotiationStart)}`;

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <ToolActionBar
          copyText={copyText}
          onReset={() => {
            setIncome(DEFAULTS.desiredMonthlyIncome);
            setOps(DEFAULTS.monthlyOpsCost);
            setWeeklyHours(DEFAULTS.billableHoursPerWeek);
            setProjectHours(DEFAULTS.projectHours);
            setComplexity(DEFAULTS.complexityMultiplier);
            setBuffer(DEFAULTS.revisionBufferPct);
          }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="sk-label">Target Penghasilan / Bulan (Rp)</label>
              <input type="number" min={0} className="sk-input" value={income} onChange={(e) => setIncome(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Biaya Operasional / Bulan (Rp)</label>
              <input type="number" min={0} className="sk-input" value={ops} onChange={(e) => setOps(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Jam Produktif / Minggu</label>
              <input type="number" min={4} max={60} className="sk-input" value={weeklyHours} onChange={(e) => setWeeklyHours(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Durasi Proyek (Jam)</label>
              <input type="number" min={1} className="sk-input" value={projectHours} onChange={(e) => setProjectHours(safeNumber(e.target.value))} />
            </div>
          </div>

          <div>
            <label className="sk-label">Tingkat Kompleksitas Proyek</label>
            <select className="sk-input" value={complexity} onChange={(e) => setComplexity(safeNumber(e.target.value, 1))}>
              <option value={1}>Ringan / Rutin (1,0×)</option>
              <option value={1.25}>Menengah / Kustom (1,25×)</option>
              <option value={1.5}>Kompleks / Tenggat Ketat (1,5×)</option>
              <option value={1.8}>Strategis / Prioritas Tinggi (1,8×)</option>
            </select>
          </div>

          <div>
            <label className="sk-label">Cadangan Revisi & Risiko (%)</label>
            <input type="number" min={0} max={100} className="sk-input" value={buffer} onChange={(e) => setBuffer(safeNumber(e.target.value))} />
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-xl border border-lime-300 bg-lime-50 p-6">
            <p className="text-xs font-semibold text-lime-900">Rekomendasi Biaya Proyek</p>
            <p className="mt-1 font-display text-3xl font-extrabold text-neutral-950 tabular-nums">
              {formatRupiah(res.recommendedFee)}
            </p>
            <p className="mt-2 text-xs text-neutral-700 tabular-nums">
              Tarif dasar setara {formatRupiah(res.baseHourlyRate)} / jam ({res.monthlyHours} jam billable/bulan).
            </p>
          </div>

          <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white px-5 tabular-nums">
            <div className="flex justify-between py-3.5 text-sm">
              <span className="text-neutral-600">Biaya Dasar ({projectHours} jam)</span>
              <span className="font-semibold text-neutral-900">{formatRupiah(res.baseProjectFee)}</span>
            </div>
            <div className="flex justify-between py-3.5 text-sm">
              <span className="text-neutral-600">Setelah Faktor Kompleksitas ({complexity}×)</span>
              <span className="font-semibold text-neutral-900">{formatRupiah(res.complexityFee)}</span>
            </div>
            <div className="flex justify-between py-3.5 text-sm">
              <span className="text-neutral-600">Cadangan Revisi ({buffer}%)</span>
              <span className="font-semibold text-neutral-900">{formatRupiah(res.bufferAmount)}</span>
            </div>
            <div className="flex justify-between py-3.5 text-sm">
              <span className="text-neutral-600">Batas Bawah Negosiasi</span>
              <span className="font-semibold text-neutral-900">{formatRupiah(res.negotiationFloor)}</span>
            </div>
            <div className="flex justify-between py-3.5 text-sm">
              <span className="text-neutral-600">Saran Harga Buka Awal (+15%)</span>
              <span className="font-bold text-lime-800">{formatRupiah(res.negotiationStart)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
