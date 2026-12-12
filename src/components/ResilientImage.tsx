import React, { useState } from 'react';
import { BrandMark } from './GeometricMark';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  priority = false,
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-[#29201B] via-[#352A24] to-[#34483A] flex flex-col items-center justify-center p-6 text-center text-[#F8F4EC]"
        role="img"
        aria-label={alt}
      >
        <BrandMark className="w-10 h-10 text-[#C29A60] mb-3" />
        <p className="font-serif text-lg text-[#F8F4EC] max-w-xs">{fallbackTitle || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`brightness-[1.03] contrast-[1.02] saturate-[1.02] ${className}`}
    />
  );
};
