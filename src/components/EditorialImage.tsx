import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'THE EDIT',
  fallbackSubtitle = 'Archival Editorial Plate',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#F3EFE8] border border-[#E2DDD8] flex flex-col items-center justify-center p-8 text-center"
      >
        <div className="w-12 h-px bg-[#6B0F1A] mb-4" />
        <p className="font-serif text-xl text-[#111111] tracking-wide">{fallbackTitle}</p>
        <p className="text-xs text-[#5C5752] mt-1 tracking-wider">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
