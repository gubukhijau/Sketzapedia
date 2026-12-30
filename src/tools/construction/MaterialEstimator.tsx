import React, { useState } from 'react';
import { formatNumber, safeNumber } from '../../lib/format';
import { exportSummaryPdf } from '../../lib/pdfExport';
import {
  calcMaterialEstimation,
  ConstructionWorkType,
  DEFAULT_MATERIAL_COEFFS,
  MaterialCoeff,
} from '../engines/calculations';
import { ToolActionBar } from '../ToolActionBar';

const WORK_LABELS: Record<ConstructionWorkType, string> = {
  bata_merah: 'Pasang Dinding Bata Merah',
  hebel: 'Pasang Dinding Bata Ringan (Hebel)',
  plesteran: 'Plesteran Dinding',
  acian: 'Acian Dinding',
  cor_beton: 'Cor Beton (1:2:3)',
};

export const MaterialEstimator: React.FC = () => {
  const [workType, setWorkType] = useState<ConstructionWorkType>('bata_merah');
  const [length, setLength] = useState(10);
  const [widthOrHeight, setWidthOrHeight] = useState(3);
  const [thicknessCm, setThicknessCm] = useState(10);
  const [wastePct, setWastePct] = useState(5);
  const [bagWeight, setBagWeight] = useState<40 | 50>(40);
  const [coeff, setCoeff] = useState<MaterialCoeff>({ ...DEFAULT_MATERIAL_COEFFS.bata_merah });

  const handleWorkChange = (wt: ConstructionWorkType) => {
    setWorkType(wt);
    setCoeff({ ...DEFAULT_MATERIAL_COEFFS[wt] });
  };

  const res = calcMaterialEstimation(workType, length, widthOrHeight, thicknessCm, wastePct, bagWeight, coeff);

  const summaryRows: [string, string][] = [
    ['Jenis Pekerjaan', WORK_LABELS[workType]],
    [`Volume Bersih (${coeff.basisUnit})`, `${formatNumber(res.netBasis)} ${coeff.basisUnit}`],
    [`Volume + Waste ${wastePct}%`, `${formatNumber(res.grossBasis)} ${coeff.basisUnit}`],
    ['Kebutuhan Semen (kg)', `${formatNumber(res.cementKg, 1)} kg`],
    [`Jumlah Sak Semen (${bagWeight} kg)`, `${res.cementBags} sak`],
  ];
  if (coeff.sandM3 > 0) summaryRows.push(['Pasir', `${formatNumber(res.sandM3, 2)} m³`]);
  if (coeff.gravelM3 > 0) summaryRows.push(['Batu Split / Kerikil', `${formatNumber(res.gravelM3, 2)} m³`]);
  if (coeff.unitCount > 0) summaryRows.push([coeff.unitLabel || 'Unit Bata', `${res.unitsNeeded.toLocaleString('id-ID')} pcs`]);

  const copyText = summaryRows.map(([k, v]) => `${k}: ${v}`).join('\n');

  const handleReset = () => {
    setWorkType('bata_merah');
    setLength(10);
    setWidthOrHeight(3);
    setThicknessCm(10);
    setWastePct(5);
    setBagWeight(40);
    setCoeff({ ...DEFAULT_MATERIAL_COEFFS.bata_merah });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <ToolActionBar
          copyText={copyText}
          onDownload={() =>
            exportSummaryPdf(
              'Estimasi Material Bangunan',
              [{ heading: 'Rincian Estimasi', rows: summaryRows }],
              'Catatan: Koefisien bersifat estimasi umum Indonesia. Sesuaikan dengan kondisi lapangan dan merek material.',
            )
          }
          downloadLabel="Unduh PDF"
          onReset={handleReset}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div>
            <label className="sk-label">Jenis Pekerjaan</label>
            <select
              className="sk-input"
              value={workType}
              onChange={(e) => handleWorkChange(e.target.value as ConstructionWorkType)}
            >
              {Object.entries(WORK_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="sk-label">Panjang Bidang (meter)</label>
              <input type="number" min={0} step={0.1} className="sk-input" value={length} onChange={(e) => setLength(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">{workType === 'cor_beton' ? 'Lebar Bidang (meter)' : 'Tinggi / Lebar (meter)'}</label>
              <input type="number" min={0} step={0.1} className="sk-input" value={widthOrHeight} onChange={(e) => setWidthOrHeight(safeNumber(e.target.value))} />
            </div>
            {workType === 'cor_beton' && (
              <div>
                <label className="sk-label">Ketebalan Cor (cm)</label>
                <input type="number" min={1} className="sk-input" value={thicknessCm} onChange={(e) => setThicknessCm(safeNumber(e.target.value))} />
              </div>
            )}
            <div>
              <label className="sk-label">Cadangan Sisa / Waste (%)</label>
              <input type="number" min={0} max={50} className="sk-input" value={wastePct} onChange={(e) => setWastePct(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Kemasan Sak Semen</label>
              <select className="sk-input" value={bagWeight} onChange={(e) => setBagWeight(Number(e.target.value) as 40 | 50)}>
                <option value={40}>Sak 40 kg</option>
                <option value={50}>Sak 50 kg</option>
              </select>
            </div>
          </div>

          <details className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <summary className="cursor-pointer text-xs font-semibold text-neutral-800">
              Sesuaikan Koefisien Material per {coeff.basisUnit}
            </summary>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <label className="sk-label">Semen (kg/{coeff.basisUnit})</label>
                <input type="number" step={0.05} min={0} className="sk-input" value={coeff.cementKg} onChange={(e) => setCoeff((p) => ({ ...p, cementKg: safeNumber(e.target.value) }))} />
              </div>
              <div>
                <label className="sk-label">Pasir (m³/{coeff.basisUnit})</label>
                <input type="number" step={0.001} min={0} className="sk-input" value={coeff.sandM3} onChange={(e) => setCoeff((p) => ({ ...p, sandM3: safeNumber(e.target.value) }))} />
              </div>
              <div>
                <label className="sk-label">Split (m³/{coeff.basisUnit})</label>
                <input type="number" step={0.01} min={0} className="sk-input" value={coeff.gravelM3} onChange={(e) => setCoeff((p) => ({ ...p, gravelM3: safeNumber(e.target.value) }))} />
              </div>
              <div>
                <label className="sk-label">Unit Bata/{coeff.basisUnit}</label>
                <input type="number" step={0.5} min={0} className="sk-input" value={coeff.unitCount} onChange={(e) => setCoeff((p) => ({ ...p, unitCount: safeNumber(e.target.value) }))} />
              </div>
            </div>
          </details>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-lime-300 bg-lime-50 p-5">
              <p className="text-xs font-medium text-lime-900">Semen ({bagWeight} kg)</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-neutral-950 tabular-nums">
                {res.cementBags} <span className="text-base font-semibold">sak</span>
              </p>
              <p className="mt-1 text-xs text-neutral-700 tabular-nums">{formatNumber(res.cementKg, 1)} kg total</p>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-[#f7f8f6] p-5">
              <p className="text-xs font-medium text-neutral-500">Volume Kerja (+ waste)</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-neutral-950 tabular-nums">
                {formatNumber(res.grossBasis, 2)} <span className="text-base font-semibold">{coeff.basisUnit}</span>
              </p>
              <p className="mt-1 text-xs text-neutral-600 tabular-nums">Bersih: {formatNumber(res.netBasis, 2)} {coeff.basisUnit}</p>
            </div>
          </div>

          <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white px-5 tabular-nums">
            {summaryRows.map(([label, value]) => (
              <div key={label} className="flex justify-between py-3 text-sm">
                <span className="text-neutral-600">{label}</span>
                <span className="font-semibold text-neutral-950">{value}</span>
              </div>
            ))}
          </div>

          <p className="text-xs text-neutral-500">
            Estimasi berbasis koefisien umum. Ukuran bata lokal dan ketebalan adukan dapat memengaruhi kebutuhan akhir di lokasi proyek.
          </p>
        </div>
      </div>
    </div>
  );
};
