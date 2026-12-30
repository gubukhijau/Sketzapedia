import React, { useState } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatRupiah, safeNumber } from '../../lib/format';
import { calcLoanSimulation, LoanMethod } from '../engines/calculations';
import { ToolActionBar } from '../ToolActionBar';

export const LoanSimulator: React.FC = () => {
  const [principal, setPrincipal] = useState(100000000);
  const [rate, setRate] = useState(10);
  const [tenor, setTenor] = useState(36);
  const [method, setMethod] = useState<LoanMethod>('anuitas');
  const [showAllRows, setShowAllRows] = useState(false);

  const res = calcLoanSimulation(principal, rate, tenor, method);
  const chartData = res.schedule.filter((_, idx) => idx === 0 || (idx + 1) % Math.max(1, Math.floor(tenor / 12)) === 0 || idx === res.schedule.length - 1);
  const visibleRows = showAllRows ? res.schedule : res.schedule.slice(0, 12);

  const copyText = `Simulasi Cicilan (${method.toUpperCase()}):\nPokok Pinjaman: ${formatRupiah(principal)}\nBunga: ${rate}% / tahun · Tenor ${tenor} bulan\nCicilan Bulan ke-1: ${formatRupiah(res.firstMonthPayment)}\nTotal Bunga: ${formatRupiah(res.totalInterest)}\nTotal Pengembalian: ${formatRupiah(res.totalRepayment)}`;

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <ToolActionBar
          copyText={copyText}
          onReset={() => {
            setPrincipal(100000000);
            setRate(10);
            setTenor(36);
            setMethod('anuitas');
            setShowAllRows(false);
          }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <div>
            <label className="sk-label">Pokok Pinjaman (Rp)</label>
            <input type="number" min={0} step={1000000} className="sk-input" value={principal} onChange={(e) => setPrincipal(safeNumber(e.target.value))} />
          </div>
          <div>
            <label className="sk-label">Suku Bunga per Tahun (%)</label>
            <input type="number" min={0} max={100} step={0.1} className="sk-input" value={rate} onChange={(e) => setRate(safeNumber(e.target.value))} />
          </div>
          <div>
            <label className="sk-label">Tenor (Bulan)</label>
            <input type="number" min={1} max={360} className="sk-input" value={tenor} onChange={(e) => setTenor(safeNumber(e.target.value, 12))} />
          </div>
          <div>
            <label className="sk-label">Metode Perhitungan Bunga</label>
            <select className="sk-input" value={method} onChange={(e) => setMethod(e.target.value as LoanMethod)}>
              <option value="anuitas">Anuitas (Tetap per bulan, KPR/Bank)</option>
              <option value="efektif">Efektif / Sliding (Menurun)</option>
              <option value="flat">Flat (Bunga dari pokok awal)</option>
            </select>
          </div>
          <p className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-xs leading-relaxed text-neutral-600">
            Disclaimer edukasi: Hasil hanya simulasi. Cicilan aktual lembaga keuangan dapat mencakup biaya provisi, admin, asuransi, atau bunga mengambang (floating).
          </p>
        </div>

        <div className="space-y-5 lg:col-span-8">
          <div className="grid gap-4 sm:grid-cols-3 tabular-nums">
            <div className="rounded-xl border border-lime-300 bg-lime-50 p-5">
              <p className="text-xs font-semibold text-lime-900">
                {method === 'efektif' ? 'Cicilan Bulan ke-1' : 'Cicilan per Bulan'}
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-neutral-950">
                {formatRupiah(res.firstMonthPayment)}
              </p>
              {method === 'efektif' && (
                <p className="mt-1 text-xs text-neutral-700">Bulan terakhir: {formatRupiah(res.lastMonthPayment)}</p>
              )}
            </div>
            <div className="rounded-xl border border-neutral-200 bg-[#f7f8f6] p-5">
              <p className="text-xs text-neutral-500">Total Bunga</p>
              <p className="mt-1 font-display text-xl font-bold text-neutral-950">{formatRupiah(res.totalInterest)}</p>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-[#f7f8f6] p-5">
              <p className="text-xs text-neutral-500">Total Pengembalian</p>
              <p className="mt-1 font-display text-xl font-bold text-neutral-950">{formatRupiah(res.totalRepayment)}</p>
            </div>
          </div>

          <div className="h-52 w-full rounded-xl border border-neutral-200 p-4">
            <p className="mb-2 text-xs font-medium text-neutral-500">Grafik Penurunan Sisa Pokok Pinjaman</p>
            <ResponsiveContainer width="100%" height="88%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#525252' }} tickFormatter={(v) => `Bln ${v}`} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#525252' }} tickFormatter={(v) => `${Math.round(v / 1000000)}jt`} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v) => formatRupiah(Number(Array.isArray(v) ? v[0] : v ?? 0))} labelFormatter={(l) => `Bulan ke-${l}`} />
                <Area type="monotone" dataKey="remainingBalance" stroke="#65a30d" fill="#d9f99d" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
        <table className="w-full min-w-[540px] border-collapse text-left text-xs tabular-nums">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50 text-neutral-600">
              <th className="px-4 py-3 font-semibold">Bulan</th>
              <th className="px-4 py-3 text-right font-semibold">Angsuran Pokok</th>
              <th className="px-4 py-3 text-right font-semibold">Bunga</th>
              <th className="px-4 py-3 text-right font-semibold">Total Cicilan</th>
              <th className="px-4 py-3 text-right font-semibold">Sisa Pokok</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {visibleRows.map((row) => (
              <tr key={row.month} className="hover:bg-neutral-50">
                <td className="px-4 py-2.5 font-medium text-neutral-900">{row.month}</td>
                <td className="px-4 py-2.5 text-right text-neutral-700">{formatRupiah(row.principalPart)}</td>
                <td className="px-4 py-2.5 text-right text-neutral-700">{formatRupiah(row.interestPart)}</td>
                <td className="px-4 py-2.5 text-right font-semibold text-neutral-950">{formatRupiah(row.payment)}</td>
                <td className="px-4 py-2.5 text-right text-neutral-600">{formatRupiah(row.remainingBalance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {res.schedule.length > 12 && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setShowAllRows((prev) => !prev)}
            className="sk-btn-secondary"
          >
            {showAllRows ? 'Tampilkan 12 Bulan Pertama' : `Tampilkan Semua ${res.schedule.length} Bulan`}
          </button>
        </div>
      )}
    </div>
  );
};
