import {useState} from 'react';
import {Shirt} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Gazipaşa Tekstil',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EFF2F6] to-[#E2E8F0] p-6 text-center text-[#516072] ${className}`}
      >
        <Shirt className="h-8 w-8 stroke-[1.5] text-[#1B3A5C]/70" aria-hidden="true" />
        <span className="font-display text-lg font-semibold text-[#16212C]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
