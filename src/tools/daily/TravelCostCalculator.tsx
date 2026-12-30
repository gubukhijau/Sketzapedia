import React, { useState } from 'react';
import { formatNumber, formatRupiah, safeNumber } from '../../lib/format';
import { calcTravelCost } from '../engines/calculations';
import { ToolActionBar } from '../ToolActionBar';

export const TravelCostCalculator: React.FC = () => {
  const [distance, setDistance] = useState(150);
  const [roundTrip, setRoundTrip] = useState(true);
  const [efficiency, setEfficiency] = useState(13);
  const [fuelPrice, setFuelPrice] = useState(12100);
  const [toll, setToll] = useState(160000);
  const [parking, setParking] = useState(25000);
  const [other, setOther] = useState(100000);
  const [passengers, setPassengers] = useState(4);

  const res = calcTravelCost(distance, roundTrip, efficiency, fuelPrice, toll, parking, other, passengers);

  const copyText = `Estimasi Biaya Perjalanan:\nTotal Jarak: ${formatNumber(res.totalDistance, 0)} km (${roundTrip ? 'PP' : 'Sekali Jalan'})\nKebutuhan BBM: ${formatNumber(res.litersNeeded, 1)} L (${formatRupiah(res.fuelCost)})\nTol: ${formatRupiah(toll)}\nParkir: ${formatRupiah(parking)}\nLainnya: ${formatRupiah(other)}\nTOTAL BIAYA: ${formatRupiah(res.totalCost)}\nPatungan (${passengers} orang): ${formatRupiah(res.costPerPerson)} / orang`;

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <ToolActionBar
          copyText={copyText}
          onReset={() => {
            setDistance(150);
            setRoundTrip(true);
            setEfficiency(13);
            setFuelPrice(12100);
            setToll(160000);
            setParking(25000);
            setOther(100000);
            setPassengers(4);
          }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="sk-label">Jarak Sekali Jalan (km)</label>
              <input type="number" min={0} className="sk-input" value={distance} onChange={(e) => setDistance(safeNumber(e.target.value))} />
            </div>
            <div className="flex items-end pb-2.5">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-800">
                <input
                  type="checkbox"
                  checked={roundTrip}
                  onChange={(e) => setRoundTrip(e.target.checked)}
                  className="h-4 w-4 rounded border-neutral-300 accent-lime-600"
                />
                Hitung Pulang–Pergi (2× jarak)
              </label>
            </div>
            <div>
              <label className="sk-label">Konsumsi BBM (km / liter)</label>
              <input type="number" min={1} step={0.5} className="sk-input" value={efficiency} onChange={(e) => setEfficiency(safeNumber(e.target.value, 10))} />
            </div>
            <div>
              <label className="sk-label">Harga BBM / Liter (Rp)</label>
              <input type="number" min={0} className="sk-input" value={fuelPrice} onChange={(e) => setFuelPrice(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Total Biaya Tol (Rp)</label>
              <input type="number" min={0} className="sk-input" value={toll} onChange={(e) => setToll(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Parkir (Rp)</label>
              <input type="number" min={0} className="sk-input" value={parking} onChange={(e) => setParking(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Biaya Lain (Makan/Snack) (Rp)</label>
              <input type="number" min={0} className="sk-input" value={other} onChange={(e) => setOther(safeNumber(e.target.value))} />
            </div>
            <div>
              <label className="sk-label">Jumlah Penumpang</label>
              <input type="number" min={1} max={50} className="sk-input" value={passengers} onChange={(e) => setPassengers(safeNumber(e.target.value, 1))} />
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <div className="grid gap-4 sm:grid-cols-2 tabular-nums">
            <div className="rounded-xl border border-lime-300 bg-lime-50 p-5">
              <p className="text-xs font-semibold text-lime-900">Total Biaya Perjalanan</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-neutral-950">{formatRupiah(res.totalCost)}</p>
              <p className="mt-1 text-xs text-neutral-700">{formatNumber(res.totalDistance, 0)} km total</p>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-[#f7f8f6] p-5">
              <p className="text-xs text-neutral-500">Patungan per Orang ({passengers})</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-neutral-950">{formatRupiah(res.costPerPerson)}</p>
              <p className="mt-1 text-xs text-neutral-600">{formatNumber(res.litersNeeded, 1)} liter BBM</p>
            </div>
          </div>

          <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white px-5 tabular-nums">
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Biaya BBM</span>
              <span className="font-semibold">{formatRupiah(res.fuelCost)}</span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Biaya Tol</span>
              <span className="font-semibold">{formatRupiah(toll)}</span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Parkir</span>
              <span className="font-semibold">{formatRupiah(parking)}</span>
            </div>
            <div className="flex justify-between py-3 text-sm">
              <span className="text-neutral-600">Pengeluaran Lain</span>
              <span className="font-semibold">{formatRupiah(other)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
