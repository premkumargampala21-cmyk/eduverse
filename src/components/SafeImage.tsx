import { useEffect, useState, type ReactNode } from 'react';
import { ImageOff } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackGradient?: string;
  fallbackNode?: ReactNode;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackGradient = 'from-slate-100 via-indigo-50 to-slate-100',
  fallbackNode,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  if (!src || failed) {
    if (fallbackNode) {
      return <div className={`w-full h-full ${className}`}>{fallbackNode}</div>;
    }
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br ${fallbackGradient} text-slate-700 border border-dashed border-slate-300 p-4 text-center gap-1.5 min-h-[160px] ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-7 h-7 text-slate-500" />
        <span className="font-display font-bold text-xs sm:text-sm text-indigo-950">
          {language === 'te'
            ? 'ఈ అంశానికి చిత్రం అందుబాటులో లేదు'
            : 'Image unavailable for this topic'}
        </span>
        {(fallbackTitle || alt) && (
          <span className="text-[11px] text-slate-600 max-w-[220px] leading-snug">
            {fallbackTitle || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-indigo-50 via-sky-50 to-indigo-50 animate-pulse"
        />
      )}
      <img
        key={src}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`${className} transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}
