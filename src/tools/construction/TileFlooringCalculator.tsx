import React, { useState } from 'react';
import { formatNumber, formatRupiah, safeNumber } from '../../lib/format';
import { calcTileFlooring } from '../engines/calculations';
import { ToolActionBar } from '../ToolActionBar';

const TILE_PRESETS = [
  { label: '30 × 30 cm', w: 30, l: 30, pcs: 11 },
  { label: '40 × 40 cm', w: 40, l: 40, pcs: 6 },
  { label: '50 × 50 cm', w: 50, l: 50, pcs: 4 },
  { label: '60 × 60 cm', w: 60, l: 60, pcs: 4 },
  { label: '60 × 120 cm', w: 60, l: 120, pcs: 2 },
];

export const TileFlooringCalculator: React.FC = () => {
  const [roomL, setRoomL] = useState(4);
  const [roomW, setRoomW] = useState(3.5);
  const [tileL, setTileL] = useState(60);
  const [tileW, setTileW] = useState(60);
  const [pcsPerBox, setPcsPerBox] = useState(4);
  const [pricePerBox, setPricePerBox] = useState(195000);
  const [allowance, setAllowance] = useState(10);

  const res = calcTileFlooring(roomL, roomW, tileL, tileW, pcsPerBox, pricePerBox, allowance);

  const cols = Math.min(18, Math.max(1, Math.ceil((roomL * 100) / Math.max(10, tileL))));
  const rows = Math.min(14, Math.max(1, Math.ceil((roomW * 100) / Math.max(10, tileW))));

  const copyText = `Estimasi Keramik / Granit:\nLuas Ruangan: ${formatNumber(res.roomArea)} m² (+${allowance}% = ${formatNumber(res.areaWithAllowance)} m²)\nUkuran Keping: ${tileL} × ${tileW} cm\nJumlah Keping: ${res.totalTiles} pcs\nJumlah Dus: ${res.totalBoxes} dus (${pcsPerBox} pcs/dus)\nEstimasi Biaya Material: ${formatRupiah(res.estimatedCost)}`;

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <ToolActionBar
          copyText={copyText}
          onReset={() => {
            setRoomL(4);
            setRoomW(3.5);
            setTileL(60);
            setTileW(60);
            setPcsPerBox(4);
            setPricePerBox(195000);
            setAllowance(10);
          }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="sk-label">Panjang Ruangan (m)</label>
              <input type="number" min={0} step={0.1} className="sk-input" value={roomL} onChange={(e) => setRoomL(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Lebar Ruangan (m)</label>
              <input type="number" min={0} step={0.1} className="sk-input" value={roomW} onChange={(e) => setRoomW(safeNumber(e.target.value))} />
            </div>
          </div>

          <div>
            <p className="sk-label">Preset Ukuran Keramik / Granit</p>
            <div className="flex flex-wrap gap-2">
              {TILE_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setTileL(p.l);
                    setTileW(p.w);
                    setPcsPerBox(p.pcs);
                  }}
                  className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:border-lime-500 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="sk-label">Panjang Keping (cm)</label>
              <input type="number" min={5} className="sk-input" value={tileL} onChange={(e) => setTileL(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Lebar Keping (cm)</label>
              <input type="number" min={5} className="sk-input" value={tileW} onChange={(e) => setTileW(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Isi per Dus (keping)</label>
              <input type="number" min={1} className="sk-input" value={pcsPerBox} onChange={(e) => setPcsPerBox(safeNumber(e.target.value, 1))} />
            </div>
            <div>
              <label className="sk-label">Harga per Dus (Rp)</label>
              <input type="number" min={0} className="sk-input" value={pricePerBox} onChange={(e) => setPricePerBox(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Cadangan Potongan (%)</label>
              <input type="number" min={0} max={35} className="sk-input" value={allowance} onChange={(e) => setAllowance(safeNumber(e.target.value))} />
            </div>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-2 tabular-nums">
            <div className="rounded-xl border border-lime-300 bg-lime-50 p-5">
              <p className="text-xs font-semibold text-lime-900">Kebutuhan Dus</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
                {res.totalBoxes} <span className="text-base font-semibold">dus</span>
              </p>
              <p className="mt-1 text-xs text-neutral-700">{res.totalTiles} keping termasuk cadangan {allowance}%</p>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-[#f7f8f6] p-5">
              <p className="text-xs font-medium text-neutral-500">Estimasi Biaya Material</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-neutral-950">{formatRupiah(res.estimatedCost)}</p>
              <p className="mt-1 text-xs text-neutral-600">Daya tutup {formatNumber(res.boxCoverageM2, 2)} m²/dus</p>
            </div>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-4">
            <p className="mb-3 text-xs font-medium text-neutral-500">
              Ilustrasi Susunan Lantai ({roomL} × {roomW} m · {formatNumber(res.roomArea, 2)} m²)
            </p>
            <div
              className="grid gap-1 bg-neutral-100 p-2 rounded-lg"
              style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: cols * rows }).map((_, idx) => (
                <div key={idx} className="aspect-square rounded-[2px] border border-neutral-300 bg-white" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
