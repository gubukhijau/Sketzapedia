import React, { useMemo, useState } from 'react';
import { Check, Copy, Shuffle } from 'lucide-react';
import { copyToClipboard, downloadTextFile } from '../../lib/format';
import { contrastRatio, hexToRgb, hslToHex, rgbToHsl } from '../engines/calculations';
import { ToolActionBar } from '../ToolActionBar';

type HarmonyMode = 'complementary' | 'analogous' | 'triadic' | 'monochromatic';

export const BrandColorGenerator: React.FC = () => {
  const [baseHex, setBaseHex] = useState('#84CC16');
  const [mode, setMode] = useState<HarmonyMode>('analogous');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const palette = useMemo(() => {
    const valid = /^#[0-9a-fA-F]{6}$/.test(baseHex) ? baseHex.toUpperCase() : '#84CC16';
    const { r, g, b } = hexToRgb(valid);
    const { h, s, l } = rgbToHsl(r, g, b);

    const hexes: { label: string; hex: string }[] = [];
    if (mode === 'complementary') {
      hexes.push(
        { label: 'Utama Gelap', hex: hslToHex(h, s, Math.max(15, l - 22)) },
        { label: 'Warna Utama', hex: valid },
        { label: 'Utama Terang', hex: hslToHex(h, Math.max(20, s - 10), Math.min(92, l + 32)) },
        { label: 'Complementary', hex: hslToHex(h + 180, s, l) },
        { label: 'Aksen Gelap', hex: hslToHex(h + 180, s, Math.max(16, l - 24)) },
      );
    } else if (mode === 'analogous') {
      hexes.push(
        { label: 'Analog -45°', hex: hslToHex(h - 45, s, Math.max(25, l - 6)) },
        { label: 'Analog -22°', hex: hslToHex(h - 22, s, l) },
        { label: 'Warna Utama', hex: valid },
        { label: 'Analog +22°', hex: hslToHex(h + 22, s, l) },
        { label: 'Analog +45°', hex: hslToHex(h + 45, s, Math.max(20, l - 8)) },
      );
    } else if (mode === 'triadic') {
      hexes.push(
        { label: 'Warna Utama', hex: valid },
        { label: 'Utama Netral', hex: hslToHex(h, Math.max(12, s - 45), 94) },
        { label: 'Triadic +120°', hex: hslToHex(h + 120, s, l) },
        { label: 'Triadic +240°', hex: hslToHex(h + 240, s, l) },
        { label: 'Tinta Gelap', hex: hslToHex(h, 18, 12) },
      );
    } else {
      hexes.push(
        { label: '900 Gelap', hex: hslToHex(h, s, 18) },
        { label: '700 Sedang', hex: hslToHex(h, s, 32) },
        { label: '500 Utama', hex: valid },
        { label: '300 Lembut', hex: hslToHex(h, Math.max(25, s - 12), 72) },
        { label: '100 Latar', hex: hslToHex(h, Math.max(18, s - 28), 92) },
      );
    }
    return hexes.map((item) => {
      const rgb = hexToRgb(item.hex);
      const onWhite = contrastRatio(item.hex, '#FFFFFF');
      const onDark = contrastRatio(item.hex, '#111827');
      return {
        ...item,
        rgbText: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
        textColor: onDark >= onWhite ? '#111827' : '#FFFFFF',
        contrastWhite: onWhite,
        contrastDark: onDark,
      };
    });
  }, [baseHex, mode]);

  const handleCopy = async (code: string) => {
    await copyToClipboard(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1400);
  };

  const handleRandom = () => {
    const h = Math.floor(Math.random() * 360);
    const s = 55 + Math.floor(Math.random() * 30);
    const l = 40 + Math.floor(Math.random() * 20);
    setBaseHex(hslToHex(h, s, l));
  };

  const cssExport = `:root {\n${palette.map((c, i) => `  --brand-${i + 1}: ${c.hex}; /* ${c.label} */`).join('\n')}\n}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <input
              type="color"
              aria-label="Pilih warna utama"
              value={/^#[0-9a-fA-F]{6}$/.test(baseHex) ? baseHex : '#84CC16'}
              onChange={(e) => setBaseHex(e.target.value.toUpperCase())}
              className="h-10 w-12 cursor-pointer rounded-lg border border-neutral-200 bg-white p-0.5"
            />
            <input
              className="sk-input w-28 font-mono uppercase"
              value={baseHex}
              maxLength={7}
              onChange={(e) => setBaseHex(e.target.value.toUpperCase())}
            />
          </div>
          <button type="button" onClick={handleRandom} className="sk-btn-secondary">
            <Shuffle className="h-4 w-4" /> Acak
          </button>
        </div>

        <ToolActionBar
          copyText={cssExport}
          onDownload={() => downloadTextFile('sketzapedia-palette.css', cssExport, 'text/css')}
          downloadLabel="Ekspor CSS"
          onReset={() => {
            setBaseHex('#84CC16');
            setMode('analogous');
          }}
        />
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih skema harmoni">
        {([
          { id: 'analogous', label: 'Analogous' },
          { id: 'complementary', label: 'Complementary' },
          { id: 'triadic', label: 'Triadic' },
          { id: 'monochromatic', label: 'Monochromatic' },
        ] as { id: HarmonyMode; label: string }[]).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              mode === m.id ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {palette.map((c) => (
          <div key={c.label + c.hex} className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
            <div
              className="flex h-32 flex-col justify-end p-4"
              style={{ backgroundColor: c.hex, color: c.textColor }}
            >
              <span className="text-xs font-semibold opacity-90">{c.label}</span>
              <span className="font-mono text-base font-bold">{c.hex}</span>
            </div>
            <div className="space-y-2 p-3 text-xs">
              <button
                type="button"
                onClick={() => handleCopy(c.hex)}
                className="flex w-full items-center justify-between rounded-md bg-neutral-50 px-2.5 py-1.5 font-mono text-neutral-800 hover:bg-neutral-100 cursor-pointer"
              >
                <span>{c.hex}</span>
                {copiedCode === c.hex ? <Check className="h-3.5 w-3.5 text-lime-700" /> : <Copy className="h-3.5 w-3.5 text-neutral-400" />}
              </button>
              <button
                type="button"
                onClick={() => handleCopy(c.rgbText)}
                className="flex w-full items-center justify-between rounded-md bg-neutral-50 px-2.5 py-1.5 font-mono text-[11px] text-neutral-700 hover:bg-neutral-100 cursor-pointer"
              >
                <span>{c.rgbText}</span>
                {copiedCode === c.rgbText ? <Check className="h-3.5 w-3.5 text-lime-700" /> : <Copy className="h-3.5 w-3.5 text-neutral-400" />}
              </button>
              <p className="pt-1 text-[11px] text-neutral-500 tabular-nums">
                Kontras Putih: {c.contrastWhite.toFixed(1)}:1 · Hitam: {c.contrastDark.toFixed(1)}:1
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-neutral-200 bg-neutral-950 p-4 font-mono text-xs text-lime-300 overflow-x-auto">
        <pre>{cssExport}</pre>
      </div>
    </div>
  );
};
