import React, { useState } from 'react';
import { safeNumber } from '../../lib/format';
import { calcPrintLayout } from '../engines/calculations';
import { ToolActionBar } from '../ToolActionBar';

const PAPER_PRESETS = [
  { label: 'Kartu Nama (90×55)', w: 90, h: 55 },
  { label: 'A5 (148×210)', w: 148, h: 210 },
  { label: 'A4 (210×297)', w: 210, h: 297 },
  { label: 'F4 / Folio (215×330)', w: 215, h: 330 },
  { label: 'A3 (297×420)', w: 297, h: 420 },
  { label: 'Brosur DL (99×210)', w: 99, h: 210 },
];

const SHEET_PRESETS = [
  { label: 'A3+ (325×485 mm)', w: 325, h: 485 },
  { label: 'Plano Kecil (610×860 mm)', w: 610, h: 860 },
  { label: 'Plano Besar (790×1090 mm)', w: 790, h: 1090 },
];

export const PrintLayoutCalculator: React.FC = () => {
  const [w, setW] = useState(90);
  const [h, setH] = useState(55);
  const [bleed, setBleed] = useState(3);
  const [safeMargin, setSafeMargin] = useState(5);
  const [dpi, setDpi] = useState(300);
  const [sheetIdx, setSheetIdx] = useState(0);

  const sheet = SHEET_PRESETS[sheetIdx];
  const res = calcPrintLayout(w, h, bleed, safeMargin, dpi, sheet.w, sheet.h);

  const copyText = `Spesifikasi Layout Cetak:\nUkuran Jadi: ${w} × ${h} mm\nUkuran Total (+bleed ${bleed} mm): ${res.totalW} × ${res.totalH} mm\nArea Aman Teks: ${res.safeW} × ${res.safeH} mm\nResolusi (${dpi} DPI): ${res.pxW} × ${res.pxH} px\nIsi per Lembar ${sheet.label}: ${res.itemsPerSheet} pcs (${res.orientation})`;

  const scale = Math.min(260 / res.totalW, 180 / res.totalH);

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <ToolActionBar
          copyText={copyText}
          onReset={() => {
            setW(90);
            setH(55);
            setBleed(3);
            setSafeMargin(5);
            setDpi(300);
            setSheetIdx(0);
          }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div>
            <p className="sk-label">Preset Ukuran Jadi</p>
            <div className="flex flex-wrap gap-2">
              {PAPER_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => { setW(p.w); setH(p.h); }}
                  className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:border-lime-500 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="sk-label">Lebar Jadi (mm)</label>
              <input type="number" min={10} className="sk-input" value={w} onChange={(e) => setW(safeNumber(e.target.value, 10))} />
            </div>
            <div>
              <label className="sk-label">Tinggi Jadi (mm)</label>
              <input type="number" min={10} className="sk-input" value={h} onChange={(e) => setH(safeNumber(e.target.value, 10))} />
            </div>
            <div>
              <label className="sk-label">Bleed per Sisi (mm)</label>
              <input type="number" min={0} max={20} className="sk-input" value={bleed} onChange={(e) => setBleed(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Safe Margin Dalam (mm)</label>
              <input type="number" min={0} max={30} className="sk-input" value={safeMargin} onChange={(e) => setSafeMargin(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Target Resolusi (DPI)</label>
              <select className="sk-input" value={dpi} onChange={(e) => setDpi(safeNumber(e.target.value, 300))}>
                <option value={300}>300 DPI (Cetak Berkualitas Tinggi)</option>
                <option value={200}>200 DPI (Poster / Majalah)</option>
                <option value={150}>150 DPI (Banner / Spanduk Sedang)</option>
                <option value={72}>72 DPI (Billboard Jarak Jauh)</option>
              </select>
            </div>
            <div>
              <label className="sk-label">Ukuran Lembar Mesin Cetak</label>
              <select className="sk-input" value={sheetIdx} onChange={(e) => setSheetIdx(Number(e.target.value))}>
                {SHEET_PRESETS.map((s, idx) => <option key={s.label} value={idx}>{s.label}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-2 tabular-nums">
            <div className="rounded-xl border border-lime-300 bg-lime-50 p-5">
              <p className="text-xs font-semibold text-lime-900">Isi per Lembar Cetak</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
                {res.itemsPerSheet} <span className="text-base font-semibold">pcs</span>
              </p>
              <p className="mt-1 text-xs text-neutral-700">{res.orientation} pada {sheet.label}</p>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-[#f7f8f6] p-5">
              <p className="text-xs font-medium text-neutral-500">Ukuran Kanvas ({dpi} DPI)</p>
              <p className="mt-1 font-mono text-lg font-bold text-neutral-950">
                {res.pxW} × {res.pxH} px
              </p>
              <p className="mt-1 text-xs text-neutral-600">{res.totalW} × {res.totalH} mm (termasuk bleed)</p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-neutral-200 bg-white p-6">
            <div
              className="relative flex items-center justify-center border border-red-400 bg-red-50/60"
              style={{ width: res.totalW * scale, height: res.totalH * scale }}
            >
              <div
                className="relative flex items-center justify-center border border-neutral-900 bg-white"
                style={{ width: w * scale, height: h * scale }}
              >
                <div
                  className="flex items-center justify-center border border-dashed border-lime-600 bg-lime-50/40"
                  style={{ width: res.safeW * scale, height: res.safeH * scale }}
                >
                  <span className="font-mono text-[10px] font-semibold text-neutral-700">
                    {w}×{h}mm
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-4 text-[11px] text-neutral-600">
              <span>Merah: Bleed ({bleed} mm)</span>
              <span>Hitam: Garis Potong ({w}×{h} mm)</span>
              <span>Lime putus-putus: Area Aman ({res.safeW}×{res.safeH} mm)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
