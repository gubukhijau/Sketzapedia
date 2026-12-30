import React, { useState } from 'react';
import { safeNumber } from '../../lib/format';
import { ToolActionBar } from '../ToolActionBar';

interface SizePreset {
  id: string;
  platform: string;
  label: string;
  width: number;
  height: number;
  note: string;
}

const PRESETS: SizePreset[] = [
  { id: 'ig-feed-45', platform: 'Instagram', label: 'Feed Portrait', width: 1080, height: 1350, note: 'Paling optimal memenuhi layar ponsel.' },
  { id: 'ig-feed-11', platform: 'Instagram', label: 'Feed Square', width: 1080, height: 1080, note: 'Aman untuk grid profil dan carousel.' },
  { id: 'ig-story', platform: 'Instagram', label: 'Story & Reels', width: 1080, height: 1920, note: 'Sisakan margin aman atas & bawah ±250 px.' },
  { id: 'tt-video', platform: 'TikTok', label: 'Video Vertikal', width: 1080, height: 1920, note: 'Hindari teks penting di pojok kanan bawah.' },
  { id: 'tt-cover', platform: 'TikTok', label: 'Cover Profil', width: 1080, height: 1440, note: 'Bagian tengah 1:1 tampil di grid profil.' },
  { id: 'fb-post', platform: 'Facebook', label: 'Feed Post', width: 1200, height: 630, note: 'Ideal juga untuk tautan pratinjau OpenGraph.' },
  { id: 'fb-cover', platform: 'Facebook', label: 'Cover Halaman', width: 1640, height: 624, note: 'Pusatkan teks agar tidak terpotong di mobile.' },
  { id: 'yt-thumb', platform: 'YouTube', label: 'Thumbnail Video', width: 1280, height: 720, note: 'Gunakan maksimal 3–5 kata dengan kontras tinggi.' },
  { id: 'yt-banner', platform: 'YouTube', label: 'Banner Channel', width: 2560, height: 1440, note: 'Area aman semua perangkat: 1546 × 423 px.' },
  { id: 'yt-shorts', platform: 'YouTube', label: 'Shorts', width: 1080, height: 1920, note: 'Format vertikal penuh layar ponsel.' },
];

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export const SocialMediaSizeFinder: React.FC = () => {
  const [platformFilter, setPlatformFilter] = useState('Semua');
  const [selected, setSelected] = useState<SizePreset>(PRESETS[0]);
  const [customW, setCustomW] = useState(1080);
  const [customH, setCustomH] = useState(1350);

  const platforms = ['Semua', 'Instagram', 'TikTok', 'Facebook', 'YouTube', 'Kustom'];
  const activeW = platformFilter === 'Kustom' ? Math.max(100, customW) : selected.width;
  const activeH = platformFilter === 'Kustom' ? Math.max(100, customH) : selected.height;
  const div = gcd(Math.round(activeW), Math.round(activeH)) || 1;
  const ratio = `${Math.round(activeW / div)}:${Math.round(activeH / div)}`;

  const handleDownloadGuide = () => {
    const canvas = document.createElement('canvas');
    canvas.width = Math.min(2560, Math.round(activeW));
    canvas.height = Math.min(2560, Math.round(activeH));
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#F7F8F6';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#84CC16';
    ctx.lineWidth = Math.max(6, Math.round(canvas.width * 0.008));
    ctx.strokeRect(ctx.lineWidth / 2, ctx.lineWidth / 2, canvas.width - ctx.lineWidth, canvas.height - ctx.lineWidth);

    // Safe zone guide (8%)
    const pad = Math.round(Math.min(canvas.width, canvas.height) * 0.08);
    ctx.setLineDash([16, 12]);
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 3;
    ctx.strokeRect(pad, pad, canvas.width - pad * 2, canvas.height - pad * 2);
    ctx.setLineDash([]);

    ctx.fillStyle = '#111827';
    ctx.textAlign = 'center';
    const fontSize = Math.max(28, Math.round(Math.min(canvas.width, canvas.height) * 0.075));
    ctx.font = `bold ${fontSize}px sans-serif`;
    ctx.fillText(`${activeW} × ${activeH} px`, canvas.width / 2, canvas.height / 2);

    ctx.fillStyle = '#4D7C0F';
    ctx.font = `600 ${Math.round(fontSize * 0.48)}px sans-serif`;
    ctx.fillText(
      platformFilter === 'Kustom' ? `Ukuran Kustom · Rasio ${ratio}` : `${selected.platform} ${selected.label} · ${ratio}`,
      canvas.width / 2,
      canvas.height / 2 + fontSize * 0.75,
    );

    ctx.fillStyle = '#64748B';
    ctx.font = `400 ${Math.round(fontSize * 0.3)}px sans-serif`;
    ctx.fillText('SKETZAPEDIA.COM · Garis putus-putus = area aman konten', canvas.width / 2, canvas.height - pad / 2);

    const link = document.createElement('a');
    link.download = `size-guide-${activeW}x${activeH}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const filtered = PRESETS.filter((p) => platformFilter === 'Semua' || p.platform === platformFilter);

  const previewScale = Math.min(260 / activeW, 260 / activeH);
  const previewW = Math.round(activeW * previewScale);
  const previewH = Math.round(activeH * previewScale);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
        <div className="flex flex-wrap gap-2">
          {platforms.map((pl) => (
            <button
              key={pl}
              type="button"
              onClick={() => setPlatformFilter(pl)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                platformFilter === pl ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {pl}
            </button>
          ))}
        </div>
        <ToolActionBar
          copyText={`${platformFilter === 'Kustom' ? 'Ukuran Kustom' : `${selected.platform} - ${selected.label}`}: ${activeW} × ${activeH} px (Rasio ${ratio})`}
          onDownload={handleDownloadGuide}
          downloadLabel="Unduh Panduan PNG"
          onReset={() => {
            setPlatformFilter('Semua');
            setSelected(PRESETS[0]);
            setCustomW(1080);
            setCustomH(1350);
          }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-6">
          {platformFilter === 'Kustom' ? (
            <div className="grid grid-cols-2 gap-4 rounded-xl border border-neutral-200 p-5">
              <div>
                <label className="sk-label">Lebar (px)</label>
                <input type="number" min={100} max={5000} className="sk-input" value={customW} onChange={(e) => setCustomW(safeNumber(e.target.value, 1080))} />
              </div>
              <div>
                <label className="sk-label">Tinggi (px)</label>
                <input type="number" min={100} max={5000} className="sk-input" value={customH} onChange={(e) => setCustomH(safeNumber(e.target.value, 1080))} />
              </div>
            </div>
          ) : (
            <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
              {filtered.map((p) => {
                const active = selected.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelected(p)}
                    className={`flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors cursor-pointer ${
                      active ? 'bg-lime-50' : 'hover:bg-neutral-50'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-neutral-950">
                        {p.platform} · {p.label}
                      </p>
                      <p className="text-xs text-neutral-500">{p.note}</p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-neutral-800 whitespace-nowrap tabular-nums">
                      {p.width} × {p.height}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-neutral-200 bg-[#f7f8f6] p-8 lg:col-span-6">
          <div
            className="relative flex flex-col items-center justify-center rounded-lg border-2 border-lime-500 bg-white shadow-sm"
            style={{ width: previewW, height: previewH }}
          >
            <div className="pointer-events-none absolute inset-[8%] rounded border border-dashed border-neutral-300" />
            <p className="font-mono text-sm font-bold text-neutral-950 tabular-nums">
              {activeW} × {activeH}
            </p>
            <p className="mt-1 text-xs font-medium text-lime-800 tabular-nums">Rasio {ratio}</p>
          </div>
          <p className="mt-5 text-center text-xs text-neutral-500">
            Garis putus-putus menunjukkan area aman teks dan logo (8% margin dari tepi).
          </p>
        </div>
      </div>
    </div>
  );
};
