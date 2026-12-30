import React, { useState } from 'react';
import { LayoutGrid } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-neutral-100 p-6 text-center text-neutral-500 ${className}`}
        role="img"
        aria-label={alt}
      >
        <LayoutGrid className="h-7 w-7 text-lime-700" strokeWidth={1.6} />
        {fallbackTitle && <span className="max-w-xs text-xs font-medium text-neutral-600">{fallbackTitle}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
