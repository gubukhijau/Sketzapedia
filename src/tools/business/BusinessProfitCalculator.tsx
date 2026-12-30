import React, { useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatPercent, formatRupiah, safeNumber } from '../../lib/format';
import { calcBusinessProfit } from '../engines/calculations';
import { ToolActionBar } from '../ToolActionBar';

const DEFAULTS = {
  hppPerUnit: 25000,
  sellingPrice: 55000,
  monthlyUnits: 600,
  monthlyOpex: 9000000,
};

export const BusinessProfitCalculator: React.FC = () => {
  const [hpp, setHpp] = useState(DEFAULTS.hppPerUnit);
  const [price, setPrice] = useState(DEFAULTS.sellingPrice);
  const [units, setUnits] = useState(DEFAULTS.monthlyUnits);
  const [opex, setOpex] = useState(DEFAULTS.monthlyOpex);

  const res = calcBusinessProfit(hpp, price, units, opex);

  const chartData = [
    { name: 'Omzet', nilai: res.revenue },
    { name: 'Total HPP', nilai: res.totalHpp },
    { name: 'Operasional', nilai: opex },
    { name: 'Laba Bersih', nilai: Math.max(0, res.netProfit) },
  ];

  const copyText = `Ringkasan Laba Bisnis:\nOmzet: ${formatRupiah(res.revenue)}\nTotal HPP: ${formatRupiah(res.totalHpp)}\nLaba Kotor: ${formatRupiah(res.grossProfit)} (${formatPercent(res.grossMarginPct)})\nBiaya Operasional: ${formatRupiah(opex)}\nLaba Bersih: ${formatRupiah(res.netProfit)} (${formatPercent(res.netMarginPct)})\nBEP: ${res.bepUnits !== null ? `${res.bepUnits} unit (${formatRupiah(res.bepRevenue ?? 0)})` : 'Tidak tercapai (harga <= HPP)'}`;

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <ToolActionBar
          copyText={copyText}
          onReset={() => {
            setHpp(DEFAULTS.hppPerUnit);
            setPrice(DEFAULTS.sellingPrice);
            setUnits(DEFAULTS.monthlyUnits);
            setOpex(DEFAULTS.monthlyOpex);
          }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div>
            <label className="sk-label">Modal / HPP per Unit (Rp)</label>
            <input type="number" min={0} className="sk-input" value={hpp} onChange={(e) => setHpp(safeNumber(e.target.value))} />
          </div>
          <div>
            <label className="sk-label">Harga Jual per Unit (Rp)</label>
            <input type="number" min={0} className="sk-input" value={price} onChange={(e) => setPrice(safeNumber(e.target.value))} />
          </div>
          <div>
            <label className="sk-label">Target Penjualan per Bulan (unit)</label>
            <input type="number" min={0} className="sk-input" value={units} onChange={(e) => setUnits(safeNumber(e.target.value))} />
          </div>
          <div>
            <label className="sk-label">Biaya Operasional Tetap / Bulan (Rp)</label>
            <input type="number" min={0} className="sk-input" value={opex} onChange={(e) => setOpex(safeNumber(e.target.value))} />
            <p className="mt-1 text-xs text-neutral-500">Contoh: sewa tempat, gaji staf, listrik, internet, iklan rutin.</p>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-neutral-200 bg-[#f7f8f6] p-5">
              <p className="text-xs font-medium text-neutral-500">Laba Bersih / Bulan</p>
              <p className={`mt-1 font-display text-2xl font-extrabold tabular-nums ${res.netProfit < 0 ? 'text-red-700' : 'text-neutral-950'}`}>
                {formatRupiah(res.netProfit)}
              </p>
              <p className="mt-1 text-xs text-neutral-600 tabular-nums">
                Margin bersih {formatPercent(res.netMarginPct)}
              </p>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-lime-50 p-5">
              <p className="text-xs font-medium text-lime-900">Titik Impas (BEP)</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-neutral-950 tabular-nums">
                {res.bepUnits !== null ? `${res.bepUnits.toLocaleString('id-ID')} unit` : 'Belum tercapai'}
              </p>
              <p className="mt-1 text-xs text-neutral-700 tabular-nums">
                {res.bepRevenue !== null ? `Setara omzet ${formatRupiah(res.bepRevenue)}` : 'Harga jual harus lebih besar dari HPP'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 rounded-xl border border-neutral-200 p-5 sm:grid-cols-3 tabular-nums">
            <div>
              <p className="text-xs text-neutral-500">Total Omzet</p>
              <p className="mt-1 text-sm font-bold text-neutral-950">{formatRupiah(res.revenue)}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">Laba Kotor</p>
              <p className="mt-1 text-sm font-bold text-neutral-950">{formatRupiah(res.grossProfit)}</p>
              <p className="text-[11px] text-neutral-500">{formatPercent(res.grossMarginPct)}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">Laba Kotor / Unit</p>
              <p className="mt-1 text-sm font-bold text-neutral-950">{formatRupiah(res.grossProfitPerUnit)}</p>
            </div>
          </div>

          <div className="h-56 w-full rounded-xl border border-neutral-200 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#525252' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#525252' }} tickFormatter={(v) => `${Math.round(v / 1000000)}jt`} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v) => formatRupiah(Number(Array.isArray(v) ? v[0] : v ?? 0))} />
                <Bar dataKey="nilai" fill="#84cc16" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
