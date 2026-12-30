import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatNumber, formatRupiah, safeId, safeNumber } from '../../lib/format';
import { ApplianceInput, calcElectricityCost } from '../engines/calculations';
import { ToolActionBar } from '../ToolActionBar';

const TARIFF_PRESETS = [
  { label: 'R-1/TR 900 VA (RTM)', price: 1352 },
  { label: 'R-1/TR 1.300 VA', price: 1444.7 },
  { label: 'R-1/TR 2.200 VA', price: 1444.7 },
  { label: 'R-2/TR 3.500–5.500 VA', price: 1699.53 },
  { label: 'R-3/TR ≥ 6.600 VA', price: 1699.53 },
];

const DEFAULT_DEVICES = (): ApplianceInput[] => [
  { id: 'd1', name: 'AC 1/2 PK (rata-rata)', watt: 400, qty: 1, hoursPerDay: 8, daysPerMonth: 30 },
  { id: 'd2', name: 'Kulkas 2 Pintu', watt: 120, qty: 1, hoursPerDay: 24, daysPerMonth: 30 },
  { id: 'd3', name: 'Lampu LED', watt: 10, qty: 6, hoursPerDay: 6, daysPerMonth: 30 },
  { id: 'd4', name: 'Laptop Kerja', watt: 65, qty: 1, hoursPerDay: 8, daysPerMonth: 22 },
];

export const ElectricityCostCalculator: React.FC = () => {
  const [tariff, setTariff] = useState(1444.7);
  const [devices, setDevices] = useState<ApplianceInput[]>(DEFAULT_DEVICES);

  const res = calcElectricityCost(devices, tariff);

  const copyText = `Estimasi Biaya Listrik PLN:\nTarif: Rp ${tariff}/kWh\nTotal Pemakaian: ${formatNumber(res.totalKwh, 1)} kWh / bulan\nBiaya Harian: ${formatRupiah(res.dailyCost)}\nBiaya Bulanan: ${formatRupiah(res.monthlyCost)}\nBiaya Tahunan: ${formatRupiah(res.yearlyCost)}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Pilih golongan tarif PLN"
            className="sk-input w-auto"
            value={tariff}
            onChange={(e) => setTariff(safeNumber(e.target.value, 1444.7))}
          >
            {TARIFF_PRESETS.map((t) => (
              <option key={t.label} value={t.price}>
                {t.label} (Rp {t.price}/kWh)
              </option>
            ))}
          </select>
          <input
            type="number"
            min={0}
            step={1}
            aria-label="Tarif manual per kWh"
            className="sk-input w-32"
            value={tariff}
            onChange={(e) => setTariff(safeNumber(e.target.value))}
          />
        </div>
        <ToolActionBar
          copyText={copyText}
          onReset={() => {
            setTariff(1444.7);
            setDevices(DEFAULT_DEVICES());
          }}
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
        <table className="w-full min-w-[700px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50 text-xs text-neutral-600">
              <th className="px-4 py-3 font-semibold">Nama Perangkat</th>
              <th className="px-3 py-3 font-semibold w-24">Watt</th>
              <th className="px-3 py-3 font-semibold w-20">Qty</th>
              <th className="px-3 py-3 font-semibold w-24">Jam/Hari</th>
              <th className="px-3 py-3 font-semibold w-24">Hari/Bln</th>
              <th className="px-3 py-3 text-right font-semibold w-24">kWh/Bln</th>
              <th className="px-4 py-3 text-right font-semibold w-32">Biaya/Bln</th>
              <th className="px-2 py-3 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 tabular-nums">
            {res.breakdown.map((d) => (
              <tr key={d.id}>
                <td className="px-4 py-2.5">
                  <input
                    className="sk-input py-1.5"
                    value={d.name}
                    onChange={(e) => setDevices((p) => p.map((x) => (x.id === d.id ? { ...x, name: e.target.value } : x)))}
                  />
                </td>
                <td className="px-3 py-2.5">
                  <input type="number" min={0} className="sk-input py-1.5" value={d.watt} onChange={(e) => setDevices((p) => p.map((x) => (x.id === d.id ? { ...x, watt: safeNumber(e.target.value) } : x)))} />
                </td>
                <td className="px-3 py-2.5">
                  <input type="number" min={0} className="sk-input py-1.5" value={d.qty} onChange={(e) => setDevices((p) => p.map((x) => (x.id === d.id ? { ...x, qty: safeNumber(e.target.value) } : x)))} />
                </td>
                <td className="px-3 py-2.5">
                  <input type="number" min={0} max={24} step={0.5} className="sk-input py-1.5" value={d.hoursPerDay} onChange={(e) => setDevices((p) => p.map((x) => (x.id === d.id ? { ...x, hoursPerDay: safeNumber(e.target.value) } : x)))} />
                </td>
                <td className="px-3 py-2.5">
                  <input type="number" min={0} max={31} className="sk-input py-1.5" value={d.daysPerMonth} onChange={(e) => setDevices((p) => p.map((x) => (x.id === d.id ? { ...x, daysPerMonth: safeNumber(e.target.value) } : x)))} />
                </td>
                <td className="px-3 py-2.5 text-right text-neutral-700">{formatNumber(d.monthlyKwh, 1)}</td>
                <td className="px-4 py-2.5 text-right font-semibold text-neutral-950">{formatRupiah(d.monthlyCost)}</td>
                <td className="px-2 py-2.5">
                  <button
                    type="button"
                    aria-label="Hapus perangkat"
                    onClick={() => setDevices((p) => (p.length > 1 ? p.filter((x) => x.id !== d.id) : p))}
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

      <button
        type="button"
        onClick={() =>
          setDevices((p) => [...p, { id: safeId('dev'), name: 'Perangkat Baru', watt: 100, qty: 1, hoursPerDay: 4, daysPerMonth: 30 }])
        }
        className="sk-btn-secondary"
      >
        <Plus className="h-4 w-4" /> Tambah Perangkat
      </button>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 tabular-nums">
          <div className="rounded-xl border border-lime-300 bg-lime-50 p-5 sm:col-span-2">
            <p className="text-xs font-semibold text-lime-900">Estimasi Tagihan Bulanan</p>
            <p className="mt-1 font-display text-3xl font-extrabold text-neutral-950">{formatRupiah(res.monthlyCost)}</p>
            <p className="mt-1 text-xs text-neutral-700">{formatNumber(res.totalKwh, 1)} kWh / bulan</p>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-[#f7f8f6] p-4">
            <p className="text-xs text-neutral-500">Rata-rata Harian</p>
            <p className="mt-1 font-display text-lg font-bold text-neutral-950">{formatRupiah(res.dailyCost)}</p>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-[#f7f8f6] p-4">
            <p className="text-xs text-neutral-500">Proyeksi Tahunan</p>
            <p className="mt-1 font-display text-lg font-bold text-neutral-950">{formatRupiah(res.yearlyCost)}</p>
          </div>
        </div>

        <div className="h-56 rounded-xl border border-neutral-200 p-4 lg:col-span-7">
          <p className="mb-2 text-xs font-medium text-neutral-500">Kontribusi Biaya per Perangkat (Rp/bulan)</p>
          <ResponsiveContainer width="100%" height="88%">
            <BarChart data={res.breakdown.map((b) => ({ name: b.name.slice(0, 14), biaya: Math.round(b.monthlyCost) }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#525252' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#525252' }} tickFormatter={(v) => `${Math.round(v / 1000)}rb`} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => formatRupiah(Number(Array.isArray(v) ? v[0] : v ?? 0))} />
              <Bar dataKey="biaya" fill="#84cc16" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
