import React, { useMemo, useState } from 'react';
import { downloadTextFile } from '../../lib/format';
import { ToolActionBar } from '../ToolActionBar';

export const ContentBriefGenerator: React.FC = () => {
  const [topic, setTopic] = useState('Cara memilih cat tembok yang tahan lembap');
  const [audience, setAudience] = useState('Pemilik rumah baru usia 25–40 tahun');
  const [platform, setPlatform] = useState('Instagram Reels');
  const [objective, setObjective] = useState('Edukasi');
  const [tone, setTone] = useState('Ramah & Praktis');

  const brief = useMemo(() => {
    const cleanTopic = topic.trim() || 'topik produk Anda';
    const cleanAud = audience.trim() || 'calon pelanggan';

    const headlines = [
      `3 Hal Wajib Dicek Sebelum ${cleanTopic}`,
      `Kesalahan Umum ${cleanAud} Saat Membahas ${cleanTopic}`,
      `Panduan Singkat: ${cleanTopic} Tanpa Bingung`,
      `Mengapa Banyak Orang Keliru Soal ${cleanTopic}?`,
    ];

    const hookMap: Record<string, string> = {
      Edukasi: `"Kalau kamu ${cleanAud.toLowerCase()}, berhenti dulu 10 detik sebelum memutuskan soal ${cleanTopic.toLowerCase()}."`,
      Awareness: `"Pernah nggak sih merasa bingung sendiri setiap kali berurusan dengan ${cleanTopic.toLowerCase()}?"`,
      Penjualan: `"Ini alasan kenapa ${cleanAud.toLowerCase()} mulai beralih ke solusi yang lebih hemat untuk ${cleanTopic.toLowerCase()}."`,
      Engagement: `"Setuju atau nggak kalau ${cleanTopic.toLowerCase()} sering jadi bagian paling bikin pusing? Tulis pengalamanmu!"`,
    };

    const ctaMap: Record<string, string> = {
      Edukasi: 'Simpan postingan ini supaya mudah dibuka kembali saat dibutuhkan.',
      Awareness: 'Bagikan ke teman atau rekan kerja yang sedang menghadapi masalah serupa.',
      Penjualan: 'Klik tautan di bio atau kirim pesan untuk konsultasi dan daftar harga terbaru.',
      Engagement: 'Tulis pilihan atau pengalaman terbaikmu di kolom komentar.',
    };

    const outline = [
      `1. Pembuka (0–3 detik): Tampilkan visual masalah nyata terkait ${cleanTopic.toLowerCase()} dengan hook utama.`,
      `2. Konteks Singkat (3–10 detik): Jelaskan mengapa topik ini penting bagi ${cleanAud.toLowerCase()}.`,
      `3. Poin Inti 1–3 (10–35 detik): Sampaikan 3 langkah konkret menggunakan bahasa ${tone.toLowerCase()} tanpa istilah berbelit.`,
      `4. Contoh Cepat (35–45 detik): Berikan perbandingan sebelum/sesudah atau angka sederhana.`,
      `5. Penutup & CTA (45–55 detik): ${ctaMap[objective] ?? ctaMap.Edukasi}`,
    ];

    const caption = [
      `${headlines[0]}`,
      '',
      `Banyak ${cleanAud.toLowerCase()} menghabiskan waktu dan biaya lebih besar hanya karena melewatkan dasar penting dari ${cleanTopic.toLowerCase()}.`,
      '',
      'Ringkasan poin yang dibahas:',
      '• Mulai dari kebutuhan aktual, bukan sekadar tren.',
      '• Bandingkan kualitas dan total biaya pemakaian jangka panjang.',
      '• Uji atau hitung estimasi awal sebelum mengambil keputusan besar.',
      '',
      `${ctaMap[objective] ?? ctaMap.Edukasi}`,
    ].join('\n');

    const fullBrief = [
      `CONTENT BRIEF — ${platform.toUpperCase()}`,
      `Topik: ${cleanTopic}`,
      `Audiens: ${cleanAud}`,
      `Tujuan: ${objective}`,
      `Gaya Bahasa: ${tone}`,
      '',
      'IDE HEADLINE:',
      ...headlines.map((h, i) => `${i + 1}. ${h}`),
      '',
      'HOOK PEMBUKA:',
      hookMap[objective] ?? hookMap.Edukasi,
      '',
      'KERANGKA KONTEN:',
      ...outline,
      '',
      'DRAF CAPTION:',
      caption,
    ].join('\n');

    return { headlines, hook: hookMap[objective] ?? hookMap.Edukasi, outline, caption, cta: ctaMap[objective] ?? ctaMap.Edukasi, fullBrief };
  }, [topic, audience, platform, objective, tone]);

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <ToolActionBar
          copyText={brief.fullBrief}
          onDownload={() => downloadTextFile('content-brief-sketzapedia.txt', brief.fullBrief)}
          downloadLabel="Unduh Brief TXT"
          onReset={() => {
            setTopic('Cara memilih cat tembok yang tahan lembap');
            setAudience('Pemilik rumah baru usia 25–40 tahun');
            setPlatform('Instagram Reels');
            setObjective('Edukasi');
            setTone('Ramah & Praktis');
          }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div>
            <label className="sk-label">Topik Konten</label>
            <input className="sk-input" value={topic} onChange={(e) => setTopic(e.target.value)} />
          </div>
          <div>
            <label className="sk-label">Target Audiens</label>
            <input className="sk-input" value={audience} onChange={(e) => setAudience(e.target.value)} />
          </div>
          <div>
            <label className="sk-label">Platform Utama</label>
            <select className="sk-input" value={platform} onChange={(e) => setPlatform(e.target.value)}>
              <option>Instagram Reels</option>
              <option>Instagram Carousel</option>
              <option>TikTok Video</option>
              <option>YouTube Shorts</option>
              <option>YouTube Long-form</option>
              <option>Artikel Blog / LinkedIn</option>
            </select>
          </div>
          <div>
            <label className="sk-label">Tujuan Konten</label>
            <select className="sk-input" value={objective} onChange={(e) => setObjective(e.target.value)}>
              <option>Edukasi</option>
              <option>Awareness</option>
              <option>Penjualan</option>
              <option>Engagement</option>
            </select>
          </div>
          <div>
            <label className="sk-label">Gaya Bahasa (Tone)</label>
            <select className="sk-input" value={tone} onChange={(e) => setTone(e.target.value)}>
              <option>Ramah & Praktis</option>
              <option>Profesional & Lugas</option>
              <option>Santai & Percakapan</option>
              <option>Tegas & Informatif</option>
            </select>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-xl border border-lime-300 bg-lime-50 p-5">
            <p className="text-xs font-semibold text-lime-900">Hook Pembuka (3 Detik Pertama)</p>
            <p className="mt-1.5 text-sm font-semibold leading-relaxed text-neutral-950">{brief.hook}</p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-5">
            <h3 className="font-display text-sm font-bold text-neutral-950">Ide Headline</h3>
            <ul className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-neutral-700">
              {brief.headlines.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-5">
            <h3 className="font-display text-sm font-bold text-neutral-950">Kerangka Struktur ({platform})</h3>
            <ul className="mt-3 space-y-2 text-sm text-neutral-700">
              {brief.outline.map((line) => <li key={line}>{line}</li>)}
            </ul>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-[#f7f8f6] p-5">
            <h3 className="font-display text-sm font-bold text-neutral-950">Draf Caption</h3>
            <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-neutral-700">{brief.caption}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};
