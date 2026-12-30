import React, { useState } from 'react';
import { formatPercent, formatRupiah, safeNumber } from '../../lib/format';
import { calcProductPricing } from '../engines/calculations';
import { ToolActionBar } from '../ToolActionBar';

export const ProductPricingCalculator: React.FC = () => {
  const [capital, setCapital] = useState(45000);
  const [packaging, setPackaging] = useState(3000);
  const [shippingSubsidy, setShippingSubsidy] = useState(2000);
  const [mpFee, setMpFee] = useState(8);
  const [affFee, setAffFee] = useState(5);
  const [targetMode, setTargetMode] = useState<'margin' | 'nominal'>('margin');
  const [targetVal, setTargetVal] = useState(20);

  const res = calcProductPricing(capital, packaging, shippingSubsidy, mpFee, affFee, targetMode, targetVal);

  const copyText = `Rekomendasi Harga Jual Produk:\nModal + Packing + Subsidi: ${formatRupiah(res.baseCost)}\nBiaya Admin (${mpFee}%): ${formatRupiah(res.marketplaceFeeRp)}\nKomisi Afiliasi (${affFee}%): ${formatRupiah(res.affiliateFeeRp)}\nHarga Jual Rekomendasi: ${formatRupiah(res.recommendedPrice)}\nLaba Bersih per Pcs: ${formatRupiah(res.netProfit)} (${formatPercent(res.actualMarginPct)})`;

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <ToolActionBar
          copyText={copyText}
          onReset={() => {
            setCapital(45000);
            setPackaging(3000);
            setShippingSubsidy(2000);
            setMpFee(8);
            setAffFee(5);
            setTargetMode('margin');
            setTargetVal(20);
          }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="sk-label">Modal Produk / HPP (Rp)</label>
              <input type="number" min={0} className="sk-input" value={capital} onChange={(e) => setCapital(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Biaya Kemasan / Packing (Rp)</label>
              <input type="number" min={0} className="sk-input" value={packaging} onChange={(e) => setPackaging(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Subsidi Ongkir / Voucher (Rp)</label>
              <input type="number" min={0} className="sk-input" value={shippingSubsidy} onChange={(e) => setShippingSubsidy(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Biaya Admin Marketplace (%)</label>
              <input type="number" min={0} max={50} step={0.1} className="sk-input" value={mpFee} onChange={(e) => setMpFee(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Komisi Afiliasi / Program (%)</label>
              <input type="number" min={0} max={50} step={0.1} className="sk-input" value={affFee} onChange={(e) => setAffFee(safeNumber(e.target.value))} />
            </div>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 space-y-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => { setTargetMode('margin'); setTargetVal(20); }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  targetMode === 'margin' ? 'bg-neutral-900 text-white' : 'bg-white border border-neutral-200 text-neutral-700'
                }`}
              >
                Target Margin (%)
              </button>
              <button
                type="button"
                onClick={() => { setTargetMode('nominal'); setTargetVal(15000); }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  targetMode === 'nominal' ? 'bg-neutral-900 text-white' : 'bg-white border border-neutral-200 text-neutral-700'
                }`}
              >
                Target Laba (Rp)
              </button>
            </div>
            <div>
              <label className="sk-label">
                {targetMode === 'margin' ? 'Target Margin Bersih (%)' : 'Target Laba Bersih per Unit (Rp)'}
              </label>
              <input type="number" min={0} className="sk-input bg-white" value={targetVal} onChange={(e) => setTargetVal(safeNumber(e.target.value))} />
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          {!res.valid ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
              Total persentase biaya admin, afiliasi, dan target margin mencapai 100% atau lebih. Kurangi salah satu persentase agar harga jual dapat dihitung.
            </div>
          ) : (
            <>
              <div className="rounded-xl border border-lime-300 bg-lime-50 p-6">
                <p className="text-xs font-semibold text-lime-900">Rekomendasi Harga Jual</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-neutral-950 tabular-nums">
                  {formatRupiah(res.recommendedPrice)}
                </p>
                <p className="mt-2 text-xs text-neutral-700 tabular-nums">
                  Dibulatkan ke ratusan rupiah terdekat · Margin aktual {formatPercent(res.actualMarginPct)}
                </p>
              </div>

              <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white px-5 tabular-nums">
                <div className="flex justify-between py-3 text-sm">
                  <span className="text-neutral-600">Total Biaya Pokok + Packing + Subsidi</span>
                  <span className="font-semibold">{formatRupiah(res.baseCost)}</span>
                </div>
                <div className="flex justify-between py-3 text-sm">
                  <span className="text-neutral-600">Admin Marketplace ({mpFee}%)</span>
                  <span className="font-semibold">{formatRupiah(res.marketplaceFeeRp)}</span>
                </div>
                <div className="flex justify-between py-3 text-sm">
                  <span className="text-neutral-600">Komisi Afiliasi ({affFee}%)</span>
                  <span className="font-semibold">{formatRupiah(res.affiliateFeeRp)}</span>
                </div>
                <div className="flex justify-between py-3 text-sm">
                  <span className="font-semibold text-neutral-950">Laba Bersih per Unit</span>
                  <span className="font-bold text-lime-800">{formatRupiah(res.netProfit)}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
