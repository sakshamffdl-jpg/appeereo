import React from 'react';

interface BrandLogoProps {
  className?: string;
  variant?: 'white' | 'blue' | 'black';
  alt?: string;
}

/**
 * Renders the official Appeereo monogram logo with 100% transparent background (no white box).
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = 'h-8 w-auto',
  variant = 'white',
  alt = 'Appeereo Logo',
}) => {
  const src =
    variant === 'blue'
      ? '/assets/aistudio/logo-blue-transparent.png'
      : variant === 'black'
      ? '/assets/aistudio/logo-black-transparent.png'
      : '/assets/aistudio/logo-white-transparent.png';

  return (
    <img
      src={src}
      alt={alt}
      className={`object-contain select-none shrink-0 ${className}`}
      loading="eager"
    />
  );
};
