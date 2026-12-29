interface CropMarksProps {
  theme: 'dark' | 'light';
}

function CrossMark({ color }: { color: string }) {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
      <line x1="4" y1="0" x2="4" y2="8" stroke={color} strokeWidth="1" />
      <line x1="0" y1="4" x2="8" y2="4" stroke={color} strokeWidth="1" />
    </svg>
  );
}

export function CropMarks({ theme }: CropMarksProps) {
  const color =
    theme === 'dark' ? 'rgba(237, 233, 224, 0.32)' : 'rgba(22, 22, 20, 0.28)';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
      <div className="absolute top-2 left-2">
        <CrossMark color={color} />
      </div>
      <div className="absolute top-2 right-2">
        <CrossMark color={color} />
      </div>
      <div className="absolute bottom-2 left-2">
        <CrossMark color={color} />
      </div>
      <div className="absolute right-2 bottom-2">
        <CrossMark color={color} />
      </div>
    </div>
  );
}
