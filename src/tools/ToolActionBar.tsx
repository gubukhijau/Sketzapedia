import React, { useState } from 'react';
import { Check, Copy, Download, RotateCcw, Save, Trash2 } from 'lucide-react';
import { copyToClipboard } from '../lib/format';

interface ToolActionBarProps {
  onReset: () => void;
  copyText?: string;
  onDownload?: () => void;
  downloadLabel?: string;
  onSaveDraft?: () => Promise<void> | void;
  onDeleteDraft?: () => Promise<void> | void;
  draftSavedLabel?: string;
}

export const ToolActionBar: React.FC<ToolActionBarProps> = ({
  onReset,
  copyText,
  onDownload,
  downloadLabel = 'Unduh Hasil',
  onSaveDraft,
  onDeleteDraft,
  draftSavedLabel,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!copyText) return;
    const ok = await copyToClipboard(copyText);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="no-print flex flex-wrap items-center gap-2.5">
      {onDownload && (
        <button type="button" onClick={onDownload} className="sk-btn-primary">
          <Download className="h-4 w-4" />
          {downloadLabel}
        </button>
      )}
      {copyText && (
        <button type="button" onClick={handleCopy} className="sk-btn-dark">
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? 'Tersalin' : 'Salin Hasil'}
        </button>
      )}
      {onSaveDraft && (
        <button type="button" onClick={onSaveDraft} className="sk-btn-secondary">
          <Save className="h-4 w-4" />
          Simpan Draf
        </button>
      )}
      {onDeleteDraft && (
        <button type="button" onClick={onDeleteDraft} className="sk-btn-secondary text-red-700 hover:text-red-800">
          <Trash2 className="h-4 w-4" />
          Hapus Draf
        </button>
      )}
      <button type="button" onClick={onReset} className="sk-btn-secondary">
        <RotateCcw className="h-4 w-4" />
        Reset
      </button>
      {draftSavedLabel && (
        <span className="text-xs font-medium text-lime-800">{draftSavedLabel}</span>
      )}
    </div>
  );
};
