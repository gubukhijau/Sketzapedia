import React, { useState } from 'react';
import { formatRupiah, safeNumber } from '../../lib/format';
import { calcSalaryOvertime } from '../engines/calculations';
import { ToolActionBar } from '../ToolActionBar';

const DEFAULTS = {
  basicSalary: 6000000,
  workingDays: 22,
  workingHours: 8,
  weekdayOtHours: 6,
  holidayOtHours: 4,
  allowances: 750000,
  deductions: 350000,
  divisor: 173,
  wdFirst: 1.5,
  wdNext: 2.0,
  hdMult: 2.0,
};

export const SalaryOvertimeCalculator: React.FC = () => {
  const [basic, setBasic] = useState(DEFAULTS.basicSalary);
  const [workingDays, setWorkingDays] = useState(DEFAULTS.workingDays);
  const [workingHours, setWorkingHours] = useState(DEFAULTS.workingHours);
  const [wdOt, setWdOt] = useState(DEFAULTS.weekdayOtHours);
  const [hdOt, setHdOt] = useState(DEFAULTS.holidayOtHours);
  const [allowances, setAllowances] = useState(DEFAULTS.allowances);
  const [deductions, setDeductions] = useState(DEFAULTS.deductions);
  const [divisor, setDivisor] = useState(DEFAULTS.divisor);
  const [wdFirst, setWdFirst] = useState(DEFAULTS.wdFirst);
  const [wdNext, setWdNext] = useState(DEFAULTS.wdNext);
  const [hdMult, setHdMult] = useState(DEFAULTS.hdMult);

  const res = calcSalaryOvertime(basic, allowances, deductions, wdOt, hdOt, divisor, wdFirst, wdNext, hdMult);

  const copyText = `Estimasi Gaji & Lembur:\nGaji Pokok: ${formatRupiah(basic)}\nUpah per Jam (/${divisor}): ${formatRupiah(res.hourlyRate)}\nLembur Hari Kerja (${wdOt} jam): ${formatRupiah(res.weekdayOvertimePay)}\nLembur Hari Libur (${hdOt} jam): ${formatRupiah(res.holidayOvertimePay)}\nTunjangan: ${formatRupiah(allowances)}\nPotongan: -${formatRupiah(deductions)}\nEstimasi Take-Home Pay: ${formatRupiah(res.takeHomePay)}`;

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <ToolActionBar
          copyText={copyText}
          onReset={() => {
            setBasic(DEFAULTS.basicSalary);
            setWorkingDays(DEFAULTS.workingDays);
            setWorkingHours(DEFAULTS.workingHours);
            setWdOt(DEFAULTS.weekdayOtHours);
            setHdOt(DEFAULTS.holidayOtHours);
            setAllowances(DEFAULTS.allowances);
            setDeductions(DEFAULTS.deductions);
            setDivisor(DEFAULTS.divisor);
            setWdFirst(DEFAULTS.wdFirst);
            setWdNext(DEFAULTS.wdNext);
            setHdMult(DEFAULTS.hdMult);
          }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="sk-label">Gaji Pokok Bulanan (Rp)</label>
              <input type="number" min={0} className="sk-input" value={basic} onChange={(e) => setBasic(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Tunjangan Tambahan (Rp)</label>
              <input type="number" min={0} className="sk-input" value={allowances} onChange={(e) => setAllowances(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Hari Kerja / Bulan</label>
              <input type="number" min={1} max={31} className="sk-input" value={workingDays} onChange={(e) => setWorkingDays(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Jam Kerja / Hari</label>
              <input type="number" min={1} max={12} className="sk-input" value={workingHours} onChange={(e) => setWorkingHours(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Lembur Hari Kerja (Jam)</label>
              <input type="number" min={0} className="sk-input" value={wdOt} onChange={(e) => setWdOt(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Lembur Hari Libur (Jam)</label>
              <input type="number" min={0} className="sk-input" value={hdOt} onChange={(e) => setHdOt(safeNumber(e.target.value))} />
            </div>
            <div className="sm:col-span-2">
              <label className="sk-label">Potongan Rutin (BPJS, PPh 21, Kasbon, dll) (Rp)</label>
              <input type="number" min={0} className="sk-input" value={deductions} onChange={(e) => setDeductions(safeNumber(e.target.value))} />
            </div>
          </div>

          <details className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <summary className="cursor-pointer text-xs font-semibold text-neutral-800">
              Ubah Asumsi Perhitungan Lembur
            </summary>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <label className="sk-label">Pembagi Jam</label>
                <input type="number" min={1} className="sk-input" value={divisor} onChange={(e) => setDivisor(safeNumber(e.target.value, 173))} />
              </div>
              <div>
                <label className="sk-label">Jam ke-1 (×)</label>
                <input type="number" step={0.1} min={1} className="sk-input" value={wdFirst} onChange={(e) => setWdFirst(safeNumber(e.target.value, 1.5))} />
              </div>
              <div>
                <label className="sk-label">Jam 2+ (×)</label>
                <input type="number" step={0.1} min={1} className="sk-input" value={wdNext} onChange={(e) => setWdNext(safeNumber(e.target.value, 2))} />
              </div>
              <div>
                <label className="sk-label">Libur (×)</label>
                <input type="number" step={0.1} min={1} className="sk-input" value={hdMult} onChange={(e) => setHdMult(safeNumber(e.target.value, 2))} />
              </div>
            </div>
          </details>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-xl border border-lime-300 bg-lime-50 p-6">
            <p className="text-xs font-semibold text-lime-900">Estimasi Take-Home Pay</p>
            <p className="mt-1 font-display text-3xl font-extrabold text-neutral-950 tabular-nums">
              {formatRupiah(res.takeHomePay)}
            </p>
            <p className="mt-2 text-xs text-neutral-700 tabular-nums">
              Upah lembur per jam: {formatRupiah(res.hourlyRate)} ({workingDays} hari × {workingHours} jam standar).
            </p>
          </div>

          <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white px-5 tabular-nums">
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Gaji Pokok</span>
              <span className="font-semibold">{formatRupiah(basic)}</span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Tunjangan</span>
              <span className="font-semibold">{formatRupiah(allowances)}</span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Lembur Hari Kerja ({wdOt} jam)</span>
              <span className="font-semibold">{formatRupiah(res.weekdayOvertimePay)}</span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Lembur Hari Libur ({hdOt} jam)</span>
              <span className="font-semibold">{formatRupiah(res.holidayOvertimePay)}</span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Total Bruto</span>
              <span className="font-semibold">{formatRupiah(res.grossPay)}</span>
            </div>
            <div className="flex justify-between py-3 text-sm text-red-700">
              <span>Potongan</span>
              <span className="font-semibold">- {formatRupiah(deductions)}</span>
            </div>
          </div>

          <p className="text-xs text-neutral-500">
            Catatan: Hasil merupakan simulasi edukasi. Perhitungan resmi dapat berbeda mengikuti kebijakan internal perusahaan dan aturan PPh 21/BPJS yang berlaku.
          </p>
        </div>
      </div>
    </div>
  );
};
