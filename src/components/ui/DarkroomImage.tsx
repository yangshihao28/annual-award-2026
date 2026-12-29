import { useEffect, useRef, useState } from 'react';

interface DarkroomImageProps {
  src?: string;
  alt: string;
  aspectLabel: string;
  filenameHint: string;
  className?: string;
  imgClassName?: string;
  preserveAspect?: boolean;
  placeholderAspectClass?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'auto' | 'sync';
  compact?: boolean;
  hideTopMeta?: boolean;
}

export function DarkroomImage({
  src,
  alt,
  aspectLabel,
  filenameHint,
  className = '',
  imgClassName = '',
  preserveAspect = false,
  placeholderAspectClass = '',
  loading = 'eager',
  decoding = 'async',
  compact = false,
  hideTopMeta = false,
}: DarkroomImageProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(
    src ? 'loading' : 'error'
  );
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!src) {
      setStatus('error');
      return;
    }
    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth > 0) {
        setStatus('loaded');
      } else {
        setStatus('error');
      }
    } else {
      setStatus('loading');
    }
  }, [src]);

  const showPlaceholder = status !== 'loaded';

  return (
    <div
      role={showPlaceholder ? 'img' : undefined}
      aria-label={showPlaceholder ? alt : undefined}
      className={`relative overflow-hidden ${
        showPlaceholder ? `bg-[#191917] text-[#EDE9E0] select-none ${placeholderAspectClass}` : 'bg-[#161614]'
      } ${className}`}
    >
      {/* Hidden/Loading probe image or visible loaded image */}
      {src && status !== 'error' && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={loading}
          decoding={decoding}
          draggable={false}
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth > 0) {
              setStatus('loaded');
            } else {
              setStatus('error');
            }
          }}
          onError={() => setStatus('error')}
          className={
            status === 'loaded'
              ? preserveAspect
                ? `block h-auto w-full select-none ${imgClassName}`
                : `block h-full w-full object-cover select-none ${imgClassName}`
              : 'pointer-events-none absolute h-0 w-0 opacity-0'
          }
        />
      )}

      {/* Editorial Darkroom Viewfinder Placeholder Plate */}
      {showPlaceholder && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at center, rgba(237,233,224,0.04) 0%, rgba(10,10,9,0.52) 100%)',
            }}
          />

          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
          >
            <line
              x1="0"
              y1="0"
              x2="100"
              y2="100"
              stroke="rgba(237,233,224,0.10)"
              strokeWidth="0.5"
              strokeDasharray="2 2.5"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="100"
              y1="0"
              x2="0"
              y2="100"
              stroke="rgba(237,233,224,0.10)"
              strokeWidth="0.5"
              strokeDasharray="2 2.5"
              vectorEffect="non-scaling-stroke"
            />
            <rect
              x="4"
              y="4"
              width="92"
              height="92"
              fill="none"
              stroke="rgba(237,233,224,0.09)"
              strokeWidth="0.6"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <svg
              width={compact ? '28' : '44'}
              height={compact ? '28' : '44'}
              viewBox="0 0 44 44"
              fill="none"
            >
              <circle
                cx="22"
                cy="22"
                r="11"
                stroke="rgba(237,233,224,0.28)"
                strokeWidth="0.8"
              />
              <line x1="22" y1="3" x2="22" y2="14" stroke="rgba(237,233,224,0.34)" strokeWidth="0.8" />
              <line x1="22" y1="30" x2="22" y2="41" stroke="rgba(237,233,224,0.34)" strokeWidth="0.8" />
              <line x1="3" y1="22" x2="14" y2="22" stroke="rgba(237,233,224,0.34)" strokeWidth="0.8" />
              <line x1="30" y1="22" x2="41" y2="22" stroke="rgba(237,233,224,0.34)" strokeWidth="0.8" />
              <circle cx="22" cy="22" r="1.2" fill="rgba(237,233,224,0.55)" />
            </svg>
          </div>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 left-2 h-2 w-2 border-t border-l border-[#EDE9E0]/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-2 h-2 w-2 border-t border-r border-[#EDE9E0]/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-2 h-2 w-2 border-b border-l border-[#EDE9E0]/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 bottom-2 h-2 w-2 border-r border-b border-[#EDE9E0]/35"
          />

          {!compact && !hideTopMeta && (
            <div className="pointer-events-none absolute inset-x-5 top-3 flex items-center justify-between">
              <span className="editorial-mono text-[8px] text-[#8E897F]">DARKROOM PLATE</span>
              <span className="editorial-mono text-[8px] text-[#8E897F]">{aspectLabel}</span>
            </div>
          )}

          <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 flex justify-center ${
              compact ? 'px-1.5 pb-1.5' : 'px-3 pb-2.5'
            }`}
          >
            <div
              className={`editorial-mono max-w-full truncate border border-[#EDE9E0]/15 bg-[#0E0E0D]/80 text-[#EDE9E0]/80 ${
                compact
                  ? 'px-1.5 py-0.5 text-[7.5px] tracking-[0.06em]'
                  : 'px-2 py-0.5 text-[9px]'
              }`}
            >
              DROP: {filenameHint} · {aspectLabel}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
