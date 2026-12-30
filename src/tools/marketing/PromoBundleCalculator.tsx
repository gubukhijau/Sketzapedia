import React, { useState } from 'react';
import { formatNumber, formatPercent, formatRupiah, safeNumber } from '../../lib/format';
import { calcPromoBundle } from '../engines/calculations';
import { ToolActionBar } from '../ToolActionBar';

export const PromoBundleCalculator: React.FC = () => {
  const [normalPrice, setNormalPrice] = useState(50000);
  const [hpp, setHpp] = useState(25000);
  const [qty, setQty] = useState(3);
  const [discType, setDiscType] = useState<'percent' | 'nominal'>('percent');
  const [discValue, setDiscValue] = useState(20);
  const [bonusCost, setBonusCost] = useState(0);

  const res = calcPromoBundle(normalPrice, hpp, qty, discType, discValue, bonusCost);

  const copyText = `Simulasi Promo & Bundle:\nHarga Normal Paket (${qty} pcs): ${formatRupiah(res.normalBundleTotal)}\nHemat Pembeli: ${formatRupiah(res.discountAmount)}\nHarga Promo Paket: ${formatRupiah(res.promoPrice)} (${formatRupiah(res.pricePerUnitPromo)}/pcs)\nLaba Bersih Setelah Promo: ${formatRupiah(res.promoProfit)} (${formatPercent(res.promoMarginPct)})`;

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <ToolActionBar
          copyText={copyText}
          onReset={() => {
            setNormalPrice(50000);
            setHpp(25000);
            setQty(3);
            setDiscType('percent');
            setDiscValue(20);
            setBonusCost(0);
          }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="sk-label">Harga Normal / Unit (Rp)</label>
              <input type="number" min={0} className="sk-input" value={normalPrice} onChange={(e) => setNormalPrice(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Modal / HPP per Unit (Rp)</label>
              <input type="number" min={0} className="sk-input" value={hpp} onChange={(e) => setHpp(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Jumlah Item dalam Bundle</label>
              <input type="number" min={1} className="sk-input" value={qty} onChange={(e) => setQty(safeNumber(e.target.value, 1))} />
            </div>
            <div>
              <label className="sk-label">Biaya Bonus / Hadiah Tambahan (Rp)</label>
              <input type="number" min={0} className="sk-input" value={bonusCost} onChange={(e) => setBonusCost(safeNumber(e.target.value))} />
            </div>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 space-y-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => { setDiscType('percent'); setDiscValue(20); }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  discType === 'percent' ? 'bg-neutral-900 text-white' : 'bg-white border border-neutral-200 text-neutral-700'
                }`}
              >
                Diskon Persen (%)
              </button>
              <button
                type="button"
                onClick={() => { setDiscType('nominal'); setDiscValue(25000); }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  discType === 'nominal' ? 'bg-neutral-900 text-white' : 'bg-white border border-neutral-200 text-neutral-700'
                }`}
              >
                Potongan Nominal (Rp)
              </button>
            </div>
            <div>
              <label className="sk-label">{discType === 'percent' ? 'Besaran Diskon (%)' : 'Nominal Potongan (Rp)'}</label>
              <input type="number" min={0} className="sk-input bg-white" value={discValue} onChange={(e) => setDiscValue(safeNumber(e.target.value))} />
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-2 tabular-nums">
            <div className="rounded-xl border border-lime-300 bg-lime-50 p-5">
              <p className="text-xs font-semibold text-lime-900">Harga Promo Paket</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-neutral-950">{formatRupiah(res.promoPrice)}</p>
              <p className="mt-1 text-xs text-neutral-700">{formatRupiah(res.pricePerUnitPromo)} / unit</p>
            </div>
            <div className={`rounded-xl border p-5 ${res.promoProfit < 0 ? 'border-red-300 bg-red-50' : 'border-neutral-200 bg-[#f7f8f6]'}`}>
              <p className="text-xs font-medium text-neutral-600">Laba Setelah Promo</p>
              <p className={`mt-1 font-display text-2xl font-extrabold ${res.promoProfit < 0 ? 'text-red-700' : 'text-neutral-950'}`}>
                {formatRupiah(res.promoProfit)}
              </p>
              <p className="mt-1 text-xs text-neutral-600">Margin {formatPercent(res.promoMarginPct)}</p>
            </div>
          </div>

          <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white px-5 tabular-nums">
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Harga Normal Paket ({qty} pcs)</span>
              <span className="font-semibold line-through text-neutral-500">{formatRupiah(res.normalBundleTotal)}</span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Penghematan Pembeli</span>
              <span className="font-semibold text-lime-800">{formatRupiah(res.discountAmount)}</span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Laba Sebelum Promo</span>
              <span className="font-semibold">{formatRupiah(res.normalProfit)}</span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Target Kenaikan Volume Impas Laba</span>
              <span className="font-semibold">
                {res.volumeMultiplierNeeded !== null ? `${formatNumber(res.volumeMultiplierNeeded, 2)}× transaksi` : 'Rugi per transaksi'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
