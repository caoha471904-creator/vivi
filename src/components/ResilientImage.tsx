import { useState } from 'react';
import { Briefcase } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EAE6DF] text-[#6B655E] p-6 text-center ${className}`}
      >
        <Briefcase className="w-7 h-7 stroke-[1.35] mb-2 text-[#8B8379]" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-[#57524C]">
          {fallbackLabel || alt}
        </span>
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
