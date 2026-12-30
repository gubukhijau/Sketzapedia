import React, { useEffect, useState } from 'react';
import { safeNumber } from '../../lib/format';
import { ToolActionBar } from '../ToolActionBar';

const FONT_OPTIONS = [
  'Plus Jakarta Sans',
  'DM Sans',
  'Bricolage Grotesque',
  'Manrope',
  'Outfit',
  'Playfair Display',
  'Fraunces',
  'Lora',
  'Source Serif 4',
  'Archivo',
];

const CURATED_PAIRINGS = [
  { name: 'Modern Bisnis', heading: 'Plus Jakarta Sans', body: 'DM Sans' },
  { name: 'Editorial Hangat', heading: 'Fraunces', body: 'DM Sans' },
  { name: 'Studio Kreatif', heading: 'Bricolage Grotesque', body: 'Manrope' },
  { name: 'Majalah Klasik', heading: 'Playfair Display', body: 'Lora' },
  { name: 'Tegas & Industrial', heading: 'Archivo', body: 'DM Sans' },
];

export const FontPairingGenerator: React.FC = () => {
  const [headingFont, setHeadingFont] = useState('Plus Jakarta Sans');
  const [bodyFont, setBodyFont] = useState('DM Sans');
  const [headingSize, setHeadingSize] = useState(36);
  const [bodySize, setBodySize] = useState(16);
  const [lineHeight, setLineHeight] = useState(1.65);
  const [sampleTitle, setSampleTitle] = useState('Desain Bersih Membuat Pesan Mudah Dipahami');
  const [sampleBody, setSampleBody] = useState(
    'Kombinasi huruf judul dan paragraf yang seimbang membantu pembaca memindai informasi penting tanpa kelelahan mata di layar ponsel maupun desktop.',
  );

  useEffect(() => {
    const fonts = Array.from(new Set([headingFont, bodyFont]));
    const families = fonts.map((f) => `family=${encodeURIComponent(f).replace(/%20/g, '+')}:wght@400;600;700`).join('&');
    const id = 'sk-font-preview-link';
    let link = document.getElementById(id) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    link.href = `https://fonts.googleapis.com/css2?${families}&display=swap`;
  }, [headingFont, bodyFont]);

  const cssSnippet = `@import url('https://fonts.googleapis.com/css2?family=${headingFont.replace(/ /g, '+')}:wght@600;700&family=${bodyFont.replace(/ /g, '+')}:wght@400;500&display=swap');\n\nh1, h2, h3 {\n  font-family: '${headingFont}', sans-serif;\n}\n\nbody, p {\n  font-family: '${bodyFont}', sans-serif;\n  font-size: ${bodySize}px;\n  line-height: ${lineHeight};\n}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
        <div className="flex flex-wrap gap-2">
          {CURATED_PAIRINGS.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => {
                setHeadingFont(p.heading);
                setBodyFont(p.body);
              }}
              className="rounded-lg bg-neutral-100 px-3 py-1.5 text-xs font-medium text-neutral-800 hover:bg-lime-200 cursor-pointer"
            >
              {p.name}
            </button>
          ))}
        </div>
        <ToolActionBar
          copyText={cssSnippet}
          onReset={() => {
            setHeadingFont('Plus Jakarta Sans');
            setBodyFont('DM Sans');
            setHeadingSize(36);
            setBodySize(16);
            setLineHeight(1.65);
          }}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label className="sk-label">Font Judul (Heading)</label>
          <select className="sk-input" value={headingFont} onChange={(e) => setHeadingFont(e.target.value)}>
            {FONT_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>
        <div>
          <label className="sk-label">Font Isi (Body)</label>
          <select className="sk-input" value={bodyFont} onChange={(e) => setBodyFont(e.target.value)}>
            {FONT_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>
        <div>
          <label className="sk-label">Ukuran Judul ({headingSize}px)</label>
          <input type="range" min={22} max={56} className="w-full mt-2.5 accent-lime-600" value={headingSize} onChange={(e) => setHeadingSize(safeNumber(e.target.value, 36))} />
        </div>
        <div>
          <label className="sk-label">Ukuran Isi ({bodySize}px)</label>
          <input type="range" min={13} max={22} className="w-full mt-2.5 accent-lime-600" value={bodySize} onChange={(e) => setBodySize(safeNumber(e.target.value, 16))} />
        </div>
        <div>
          <label className="sk-label">Line Height ({lineHeight})</label>
          <input type="range" min={1.2} max={2} step={0.05} className="w-full mt-2.5 accent-lime-600" value={lineHeight} onChange={(e) => setLineHeight(safeNumber(e.target.value, 1.65))} />
        </div>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-8 space-y-4">
        <p className="text-xs text-neutral-500">
          Pratinjau Langsung · Heading: {headingFont} · Body: {bodyFont}
        </p>
        <input
          value={sampleTitle}
          onChange={(e) => setSampleTitle(e.target.value)}
          className="w-full border-0 bg-transparent p-0 font-bold text-neutral-950 focus:outline-none focus:ring-0"
          style={{ fontFamily: `'${headingFont}', sans-serif`, fontSize: `${headingSize}px`, lineHeight: 1.15 }}
        />
        <textarea
          value={sampleBody}
          onChange={(e) => setSampleBody(e.target.value)}
          rows={3}
          className="w-full resize-none border-0 bg-transparent p-0 text-neutral-700 focus:outline-none focus:ring-0"
          style={{ fontFamily: `'${bodyFont}', sans-serif`, fontSize: `${bodySize}px`, lineHeight }}
        />
      </div>

      <div className="rounded-xl border border-neutral-200 bg-neutral-950 p-4 font-mono text-xs text-lime-300 overflow-x-auto">
        <pre>{cssSnippet}</pre>
      </div>
    </div>
  );
};
