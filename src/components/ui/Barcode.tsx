interface BarcodeProps {
  color?: string;
  width?: number;
  height?: number;
  className?: string;
}

const BARS: Array<[number, number]> = [
  [0, 1.5],
  [3, 1],
  [5.5, 2.5],
  [9.5, 1],
  [12, 1.5],
  [15.5, 3],
  [20, 1],
  [22.5, 1.5],
  [25.5, 1],
  [28, 2.5],
  [32, 1],
  [34.5, 2],
  [38.5, 1],
  [41, 3],
  [45.5, 1],
  [48, 1.5],
  [51.5, 1],
  [54, 2.5],
  [58, 1],
  [60.5, 1.5],
  [64, 2],
  [67.5, 1],
  [70, 2.5],
  [74, 1],
  [76.5, 1.5],
  [79.5, 1],
  [82, 2],
  [85.5, 1.5],
];

export function Barcode({
  color = '#EDE9E0',
  width = 88,
  height = 24,
  className = '',
}: BarcodeProps) {
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox="0 0 88 24"
      fill="none"
      className={className}
    >
      {BARS.map(([x, w], idx) => (
        <rect
          key={idx}
          x={x}
          y={0}
          width={w}
          height={idx === 0 || idx === 1 || idx === BARS.length - 1 ? 24 : 21}
          fill={color}
          opacity={0.86}
        />
      ))}
    </svg>
  );
}
