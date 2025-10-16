'use client';
import React, { useState } from 'react';

export function ImageWithFallback({ 
  src, 
  alt, 
  className, 
  fallbackSrc = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face" 
}: { 
  src: string; 
  alt: string; 
  className: string; 
  fallbackSrc?: string;
}) {
  const [error, setError] = useState(false);

  return (
    <img
      src={error ? fallbackSrc : src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  );
}