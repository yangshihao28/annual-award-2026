import { motion } from 'framer-motion';

interface DoodleProps {
  className?: string;
  color?: string;
}

/** Delicate botanical / editorial ink butterfly for our INFP 小蝴蝶 */
export function ButterflyDoodle({
  className = '',
  color = 'currentColor',
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Left upper & lower wings */}
      <path
        d="M31 26C25 14 11 6 6 12C2 17 9 27 21 29C12 31 8 39 14 44C19 48 28 40 31 31"
        stroke={color}
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right upper & lower wings */}
      <path
        d="M33 26C39 14 53 6 58 12C62 17 55 27 43 29C52 31 56 39 50 44C45 48 36 40 33 31"
        stroke={color}
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner wing accents */}
      <circle cx="17" cy="18" r="2.2" stroke={color} strokeWidth="1" opacity="0.7" />
      <circle cx="47" cy="18" r="2.2" stroke={color} strokeWidth="1" opacity="0.7" />
      <path
        d="M21 37C23 36 25 34 27 32M43 37C41 36 39 34 37 32"
        stroke={color}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Body & antennae */}
      <path
        d="M32 18V39M32 19C30 13 27 9 24 8M32 19C34 13 37 9 40 8"
        stroke={color}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="24" cy="8" r="1.2" fill={color} />
      <circle cx="40" cy="8" r="1.2" fill={color} />
    </svg>
  );
}

/** Dashed butterfly flight trail */
export function FlightTrail({
  className = '',
  color = 'currentColor',
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 110 42"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 34C22 38 30 12 46 16C60 19 49 34 39 28C31 23 44 6 68 10C84 13 94 22 106 8"
        stroke={color}
        strokeWidth="1.15"
        strokeDasharray="3 4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Rotating circular risograph editorial stamp / postage seal */
interface RotatingSealProps {
  ringText: string;
  centerTop: string;
  centerBottom?: string;
  color?: string;
  size?: number;
  className?: string;
  idSuffix: string;
}

export function RotatingSeal({
  ringText,
  centerTop,
  centerBottom,
  color = '#CC3A28',
  size = 86,
  className = '',
  idSuffix,
}: RotatingSealProps) {
  const pathId = `seal-circle-${idSuffix}`;

  return (
    <div
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={`pointer-events-none select-none ${className}`}
    >
      <div className="relative flex h-full w-full items-center justify-center">
        <motion.svg
          viewBox="0 0 100 100"
          className="h-full w-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          <defs>
            <path
              id={pathId}
              d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
            />
          </defs>
          <circle
            cx="50"
            cy="50"
            r="46"
            stroke={color}
            strokeWidth="1"
            strokeDasharray="2.5 2"
            fill="none"
            opacity="0.7"
          />
          <circle
            cx="50"
            cy="50"
            r="25"
            stroke={color}
            strokeWidth="0.8"
            fill="none"
            opacity="0.5"
          />
          <text
            fill={color}
            fontSize="7.4"
            fontFamily="JetBrains Mono, Noto Sans SC, monospace"
            letterSpacing="0.16em"
          >
            <textPath href={`#${pathId}`} startOffset="0%">
              {ringText}
            </textPath>
          </text>
        </motion.svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
          <span
            className="editorial-title text-[12px] font-bold"
            style={{ color }}
          >
            {centerTop}
          </span>
          {centerBottom && (
            <span
              className="editorial-mono mt-0.5 text-[6.5px]"
              style={{ color, opacity: 0.85 }}
            >
              {centerBottom}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/** Archival translucent drafting/washi masking tape strip */
interface MaskingTapeProps {
  className?: string;
  tone?: 'paper' | 'dark' | 'vermilion' | 'gold';
}

export function MaskingTape({
  className = '',
  tone = 'paper',
}: MaskingTapeProps) {
  const fillMap = {
    paper: 'rgba(235, 227, 206, 0.82)',
    dark: 'rgba(237, 233, 224, 0.16)',
    vermilion: 'rgba(204, 58, 40, 0.24)',
    gold: 'rgba(196, 164, 114, 0.3)',
  };
  const strokeMap = {
    paper: 'rgba(22, 22, 20, 0.14)',
    dark: 'rgba(237, 233, 224, 0.2)',
    vermilion: 'rgba(204, 58, 40, 0.42)',
    gold: 'rgba(196, 164, 114, 0.45)',
  };

  return (
    <svg
      viewBox="0 0 88 22"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M3 2L84 1L87 6L84 11L87 16L83 21L4 20L1 15L4 10L1 5L3 2Z"
        fill={fillMap[tone]}
        stroke={strokeMap[tone]}
        strokeWidth="0.8"
      />
      <line
        x1="12"
        y1="7"
        x2="74"
        y2="6.5"
        stroke={strokeMap[tone]}
        strokeWidth="0.5"
        strokeDasharray="6 4"
      />
    </svg>
  );
}

/** Editorial 4-point starburst cluster */
export function SparkleCluster({
  className = '',
  color = 'currentColor',
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 46 42"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 4C18.5 13 20 15.5 29 16C20 16.5 18.5 19 18 28C17.5 19 16 16.5 7 16C16 15.5 17.5 13 18 4Z"
        fill={color}
      />
      <path
        d="M36 22C36.3 27 37.2 28.2 42 28.5C37.2 28.8 36.3 30 36 35C35.7 30 34.8 28.8 30 28.5C34.8 28.2 35.7 27 36 22Z"
        fill={color}
        opacity="0.72"
      />
      <circle cx="9" cy="33" r="1.6" fill={color} opacity="0.6" />
    </svg>
  );
}

/** Hand-drawn curved pointer arrow */
export function CurvedArrow({
  className = '',
  color = 'currentColor',
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 64 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 29C17 11 38 6 56 16"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M48 9L57 16.5L47 21"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-drawn expressive ink underline */
export function WavyUnderline({
  className = '',
  color = '#CC3A28',
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 120 12"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2 7C20 2 38 11 58 6C78 1 98 10 118 4"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M8 10.5C32 6.5 64 11 112 7.5"
        stroke={color}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

/** Playful editorial "加薪++" lucky tag / ticket badge for Liu Jiaxin */
export function JiaxinLuckyTag({
  className = '',
  label = '加薪++ · OFFER BUFF',
  variant = 'vermilion',
}: {
  className?: string;
  label?: string;
  variant?: 'vermilion' | 'gold' | 'ink';
}) {
  const styles = {
    vermilion: 'border-[#C83E2B] bg-[#FCFBF8]/90 text-[#C83E2B]',
    gold: 'border-[#B5945B] bg-[#B5945B]/14 text-[#7D5E26]',
    ink: 'border-[#1C1B19] bg-[#1C1B19] text-[#F6F2EA]',
  }[variant];

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 select-none ${styles} ${className}`}
    >
      <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2" />
        <path
          d="M5.4 4.8L8 7.6L10.6 4.8M8 7.6V11.8M5.8 8.7H10.2M5.8 10.4H10.2"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="editorial-mono text-[8.5px] font-medium tracking-[0.08em]">
        {label}
      </span>
    </div>
  );
}

/** Bespoke ink sketches for each Chronicle chapter */
export function ChronicleChapterDoodle({
  nodeId,
  className = '',
  color = '#161614',
}: {
  nodeId: string;
  className?: string;
  color?: string;
}) {
  if (nodeId.includes('nikon')) {
    // Telephoto lens barrel + cute perched little bird on branch!
    return (
      <svg viewBox="0 0 58 42" fill="none" aria-hidden="true" className={className}>
        {/* Telephoto lens */}
        <rect x="6" y="18" width="22" height="12" rx="1.5" stroke={color} strokeWidth="1.3" />
        <rect x="28" y="15" width="9" height="18" rx="1" stroke={color} strokeWidth="1.3" />
        <line x1="12" y1="18" x2="12" y2="30" stroke="#D48A27" strokeWidth="1.5" />
        <line x1="16" y1="18" x2="16" y2="30" stroke={color} strokeWidth="0.9" strokeDasharray="2 2" />
        {/* Tiny perched bird */}
        <path
          d="M42 15C44 11 49 11 51 14C52 16 50 19 46 20L41 21L42 15Z"
          stroke={color}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path d="M51 14L54 13.5L51.5 16" stroke="#C83E2B" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="48.5" cy="14" r="0.9" fill={color} />
        <line x1="40" y1="24" x2="54" y2="21" stroke={color} strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      </svg>
    );
  }
  if (nodeId.includes('quzhou')) {
    // Plot-twist sweet hearts + sparkle burst!
    return (
      <svg viewBox="0 0 54 40" fill="none" aria-hidden="true" className={className}>
        <path
          d="M22 30C15 24.5 11 20.5 11 16.2C11 13.2 13.4 11 16.2 11C18.2 11 20 12.1 22 14C24 12.1 25.8 11 27.8 11C30.6 11 33 13.2 33 16.2C33 20.5 29 24.5 22 30Z"
          stroke="#C83E2B"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M41 10L42.2 14L46.2 15.2L42.2 16.4L41 20.4L39.8 16.4L35.8 15.2L39.8 14L41 10Z"
          fill="#D48A27"
        />
        <circle cx="42" cy="28" r="2" stroke={color} strokeWidth="1.1" />
      </svg>
    );
  }
  if (nodeId.includes('paddock')) {
    // Checkered race flag + VIP pass star
    return (
      <svg viewBox="0 0 54 40" fill="none" aria-hidden="true" className={className}>
        <line x1="12" y1="8" x2="12" y2="34" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M12 10C19 7 26 13 36 10V23C26 26 19 20 12 23V10Z"
          stroke={color}
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <rect x="13" y="11" width="6" height="5" fill={color} opacity="0.85" />
        <rect x="25" y="12" width="6" height="5" fill={color} opacity="0.85" />
        <rect x="19" y="16" width="6" height="5" fill="#C83E2B" opacity="0.85" />
        <path d="M44 12L45 15L48 16L45 17L44 20L43 17L40 16L43 15L44 12Z" fill="#D48A27" />
      </svg>
    );
  }
  if (nodeId === 'yaqi-yunnan') {
    // Sunlit Yunnan clouds & mountain peaks
    return (
      <svg viewBox="0 0 54 40" fill="none" aria-hidden="true" className={className}>
        <circle cx="40" cy="11" r="4" stroke="#D48A27" strokeWidth="1.3" />
        <path
          d="M6 32L18 17L28 28L37 18L49 32H6Z"
          stroke={color}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M10 15H22C24 15 25.5 13.7 25.5 12C25.5 10.4 24.2 9.2 22.5 9.2C22 7.2 20.1 6 18 6C15.5 6 13.6 7.8 13.4 10.1C11.4 10.3 10 11.7 10 13.4C10 14.3 10.2 15 10 15Z"
          stroke={color}
          strokeWidth="1.15"
          strokeLinejoin="round"
          opacity="0.7"
        />
      </svg>
    );
  }
  if (nodeId.includes('origin')) {
    // Open notebook + "+1" sparkle
    return (
      <svg viewBox="0 0 48 40" fill="none" aria-hidden="true" className={className}>
        <rect x="6" y="8" width="26" height="24" rx="1" stroke={color} strokeWidth="1.3" />
        <line x1="12" y1="8" x2="12" y2="32" stroke={color} strokeWidth="1" />
        <line x1="16" y1="15" x2="27" y2="15" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
        <line x1="16" y1="20" x2="25" y2="20" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
        <line x1="16" y1="25" x2="22" y2="25" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
        <path d="M38 10V18M34 14H42" stroke="#CC3A28" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (nodeId.includes('northeast')) {
    // Pine trees + mini roadtrip car
    return (
      <svg viewBox="0 0 54 40" fill="none" aria-hidden="true" className={className}>
        <path d="M12 27L16 14L20 27H12Z" stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
        <line x1="16" y1="27" x2="16" y2="32" stroke={color} strokeWidth="1.2" />
        <path
          d="M25 26H46V21L42 17H31L27 21V26Z"
          stroke={color}
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <circle cx="31" cy="27.5" r="2.5" stroke={color} strokeWidth="1.2" fill="#F3EFE6" />
        <circle cx="42" cy="27.5" r="2.5" stroke={color} strokeWidth="1.2" fill="#F3EFE6" />
        <line x1="4" y1="32" x2="50" y2="32" stroke="#CC3A28" strokeWidth="1" strokeDasharray="3 3" />
      </svg>
    );
  }
  if (nodeId.includes('yunnan')) {
    // Adorable waving "老鼠干" doll standing in front of Yunnan mountain peaks!
    return (
      <svg viewBox="0 0 56 42" fill="none" aria-hidden="true" className={className}>
        {/* Misty Yunnan mountain outline */}
        <path
          d="M4 34L15 20L24 29L35 16L52 34"
          stroke={color}
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.4"
        />
        {/* Cute little waving 老鼠干 doll */}
        <circle cx="27" cy="11" r="4" stroke={color} strokeWidth="1.35" fill="#F3EFE6" />
        <path d="M25.7 10.6H26.3M28 10.6H28.6" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
        <path
          d="M27 15V27M27 18L20 22M27 18L34 11M27 27L23 36M27 27L31 36"
          stroke={color}
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Waving motion lines next to raised hand */}
        <path
          d="M37 8.5C39 10 39 12.5 37.5 14M40.5 7C43 9.5 43 13 41 15.5"
          stroke="#CC3A28"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  // Guangzhou loyalty boarding pass / ferry ticket
  return (
    <svg viewBox="0 0 54 40" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6 12H48V18C45.8 18 44 19.5 44 21.5C44 23.5 45.8 25 48 25V31H6V25C8.2 25 10 23.5 10 21.5C10 19.5 8.2 18 6 18V12Z"
        stroke={color}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <line x1="34" y1="13" x2="34" y2="30" stroke={color} strokeWidth="1" strokeDasharray="2 2" />
      <path d="M14 21.5H27M14 17.5H23" stroke="#CC3A28" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="40" cy="21.5" r="2" fill="#CC3A28" />
    </svg>
  );
}

/** Playful comic-editorial dizzy spirals & stars when 15% alcohol limit hits */
export function DizzySpirals({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 54" fill="none" aria-hidden="true" className={className}>
      {/* Left dizzy spiral */}
      <path
        d="M28 28C28 24 32 22 35 25C38 28 36 34 30 35C23 36 18 30 20 22C22 14 31 10 40 13"
        stroke="#CC3A28"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Right dizzy spiral */}
      <path
        d="M128 25C128 22 131 20 134 22C137 24 136 29 131 30C125 31 121 26 123 19C125 13 132 10 139 12"
        stroke="#161614"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Popping stars & bubbles */}
      <path
        d="M80 6L81.5 12L87.5 13.5L81.5 15L80 21L78.5 15L72.5 13.5L78.5 12L80 6Z"
        fill="#CC3A28"
      />
      <circle cx="56" cy="18" r="3" stroke="#161614" strokeWidth="1.2" />
      <circle cx="104" cy="15" r="2.5" stroke="#CC3A28" strokeWidth="1.2" />
      <path
        d="M66 36L67 40L71 41L67 42L66 46L65 42L61 41L65 40L66 36Z"
        fill="#161614"
      />
      <circle cx="96" cy="36" r="1.8" fill="#CC3A28" />
    </svg>
  );
}

/** Charming minimalist retro-AI mascot peeking over the GPT Q&A terminal */
export function RetroBotDoodle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 46" fill="none" aria-hidden="true" className={className}>
      {/* Antenna */}
      <line x1="32" y1="6" x2="32" y2="14" stroke="#161614" strokeWidth="1.4" />
      <circle cx="32" cy="5" r="2.5" fill="#CC3A28" />
      {/* Head box */}
      <rect
        x="14"
        y="14"
        width="36"
        height="24"
        rx="2"
        fill="#F3EFE6"
        stroke="#161614"
        strokeWidth="1.5"
      />
      {/* Eyes */}
      <circle cx="25" cy="25" r="2.3" fill="#161614" />
      <circle cx="39" cy="25" r="2.3" fill="#161614" />
      {/* Smile */}
      <path
        d="M27 31C29 33 35 33 37 31"
        stroke="#161614"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Side ears */}
      <rect x="9" y="21" width="5" height="9" rx="1" fill="#161614" />
      <rect x="50" y="21" width="5" height="9" rx="1" fill="#161614" />
      {/* Tiny sparkle */}
      <path d="M55 7L56 10.5L59.5 11.5L56 12.5L55 16L54 12.5L50.5 11.5L54 10.5L55 7Z" fill="#CC3A28" />
    </svg>
  );
}

/** Camera shutter / flash starburst emblem for Screen 03 */
export function CameraFlashDoodle({
  className = '',
  color = '#C4A472',
}: DoodleProps) {
  return (
    <svg viewBox="0 0 56 44" fill="none" aria-hidden="true" className={className}>
      <rect x="7" y="13" width="34" height="24" rx="2" stroke={color} strokeWidth="1.35" />
      <path d="M16 13L19 8H29L32 13" stroke={color} strokeWidth="1.35" strokeLinejoin="round" />
      <circle cx="24" cy="25" r="7" stroke={color} strokeWidth="1.35" />
      <circle cx="24" cy="25" r="2.5" stroke={color} strokeWidth="1" opacity="0.7" />
      <circle cx="35" cy="18" r="1.4" fill="#CC3A28" />
      {/* Flash burst */}
      <path
        d="M46 4L47.2 9L52 10.2L47.2 11.4L46 16.4L44.8 11.4L40 10.2L44.8 9L46 4Z"
        fill="#CC3A28"
      />
    </svg>
  );
}

/** Vintage editorial corner flourish for Award Certificate & ExportPoster */
export function CertificateCorner({
  className = '',
  color = '#B5945B',
}: DoodleProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M2 20V2H20" stroke={color} strokeWidth="1.2" />
      <path d="M2 8H8V2" stroke={color} strokeWidth="0.9" opacity="0.7" />
      <circle cx="5" cy="5" r="1.2" fill={color} />
    </svg>
  );
}

/** Playful celebratory bubbles & cheers starburst for bottomless Drink Audit */
export function CheersBurstDoodle({
  className = '',
  color = '#D48A27',
}: DoodleProps) {
  return (
    <svg viewBox="0 0 160 54" fill="none" aria-hidden="true" className={className}>
      <path
        d="M80 4L82 12L90 14L82 16L80 24L78 16L70 14L78 12L80 4Z"
        fill={color}
      />
      <path
        d="M44 12L45.3 17L50 18.3L45.3 19.6L44 24.6L42.7 19.6L38 18.3L42.7 17L44 12Z"
        fill="#C83E2B"
      />
      <path
        d="M118 10L119.3 15L124 16.3L119.3 17.6L118 22.6L116.7 17.6L112 16.3L116.7 15L118 10Z"
        fill="#C83E2B"
      />
      <circle cx="60" cy="30" r="3.5" stroke={color} strokeWidth="1.3" />
      <circle cx="100" cy="28" r="4" stroke={color} strokeWidth="1.3" />
      <circle cx="28" cy="30" r="2.2" fill="#1C1B19" opacity="0.65" />
      <circle cx="132" cy="29" r="2.2" fill="#1C1B19" opacity="0.65" />
      <path d="M64 11C61 7 58 6 55 7" stroke="#1C1B19" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M96 11C99 7 102 6 105 7" stroke="#1C1B19" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/** Radiant mid-century Risograph Little Sun (ENFJ 小太阳) */
export function SunburstDoodle({
  className = '',
  color = '#D48A27',
  spin = false,
}: DoodleProps & { spin?: boolean }) {
  const svg = (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-full w-full">
      {/* Warm center disc with tiny joyful face */}
      <circle
        cx="32"
        cy="32"
        r="12"
        fill="#FFF8E7"
        stroke={color}
        strokeWidth="1.8"
      />
      <circle cx="28" cy="30.5" r="1.2" fill="#1C1B19" />
      <circle cx="36" cy="30.5" r="1.2" fill="#1C1B19" />
      <path
        d="M28.5 34.5C29.8 36.4 34.2 36.4 35.5 34.5"
        stroke="#C83E2B"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* 12 alternating long & short radiant sunbeams */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const r1 = 16;
        const r2 = idx % 2 === 0 ? 28 : 22.5;
        const x1 = 32 + Math.cos(rad) * r1;
        const y1 = 32 + Math.sin(rad) * r1;
        const x2 = 32 + Math.cos(rad) * r2;
        const y2 = 32 + Math.sin(rad) * r2;
        return (
          <line
            key={deg}
            x1={x1.toFixed(1)}
            y1={y1.toFixed(1)}
            x2={x2.toFixed(1)}
            y2={y2.toFixed(1)}
            stroke={idx % 2 === 0 ? color : '#2F6B4F'}
            strokeWidth={idx % 2 === 0 ? '1.8' : '1.3'}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );

  if (spin) {
    return (
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className={`pointer-events-none select-none ${className}`}
      >
        {svg}
      </motion.div>
    );
  }

  return (
    <div aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      {svg}
    </div>
  );
}

/** Playful editorial ink illustration of ENFJ "宝剑哥" (16P Protagonist raising a hero sword!) */
export function EnfjSwordKnightDoodle({
  className = '',
  color = '#2F6B4F',
}: DoodleProps) {
  return (
    <svg viewBox="0 0 68 64" fill="none" aria-hidden="true" className={className}>
      {/* Gleaming Hero Sword held high on the right */}
      <path
        d="M49 7L51.5 29L46.5 29L49 7Z"
        fill="#FFF8E7"
        stroke="#1C1B19"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <line x1="49" y1="12" x2="49" y2="28" stroke="#D48A27" strokeWidth="1" />
      {/* Sword crossguard & pommel */}
      <path d="M41.5 29H56.5" stroke="#D48A27" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="49" y1="29" x2="49" y2="36" stroke="#1C1B19" strokeWidth="2" strokeLinecap="round" />
      <circle cx="49" cy="37" r="1.8" fill="#D48A27" />

      {/* Sparkling glint near sword tip */}
      <path
        d="M59 8L60 11.5L63.5 12.5L60 13.5L59 17L58 13.5L54.5 12.5L58 11.5L59 8Z"
        fill="#D48A27"
      />
      <circle cx="40" cy="11" r="1.5" fill="#C83E2B" />

      {/* Fluttering hero cape behind character */}
      <path
        d="M25 27C16 29 11 38 9 48C15 47 21 44 25 41"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Cheerful ENFJ Protagonist head & hair */}
      <circle cx="29" cy="19" r="6.8" fill="#FFFDF8" stroke="#1C1B19" strokeWidth="1.5" />
      <path
        d="M23 17C24 12.5 33 11.5 35.5 16.5"
        stroke="#1C1B19"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="27.2" cy="19" r="0.95" fill="#1C1B19" />
      <circle cx="31.5" cy="19" r="0.95" fill="#1C1B19" />
      <path d="M27.5 21.8C28.8 23.2 30.8 23.2 31.8 21.8" stroke="#C83E2B" strokeWidth="1.2" strokeLinecap="round" />

      {/* Tunic body & dynamic heroic stance */}
      <path
        d="M24 26.5H34L36 43H22L24 26.5Z"
        fill={color}
        fillOpacity="0.22"
        stroke="#1C1B19"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Arm holding sword up + left arm on hip */}
      <path d="M34 30L47.5 32.5" stroke="#1C1B19" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24 30L18 35L22.5 38" stroke="#1C1B19" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Boots / legs */}
      <path d="M26 43L23 55M32 43L35.5 55" stroke="#1C1B19" strokeWidth="1.6" strokeLinecap="round" />
      {/* Ground underline */}
      <line x1="15" y1="56.5" x2="46" y2="56.5" stroke="#D48A27" strokeWidth="1.2" strokeDasharray="3 3" strokeLinecap="round" />
    </svg>
  );
}

/** Minimalist horizontal sword divider for ENFJ edition */
export function SwordDivider({
  className = '',
  color = '#D48A27',
}: DoodleProps) {
  return (
    <svg viewBox="0 0 180 14" fill="none" aria-hidden="true" className={className}>
      <line x1="2" y1="7" x2="72" y2="7" stroke={color} strokeWidth="1" opacity="0.55" />
      {/* Tiny horizontal sword emblem in center */}
      <line x1="78" y1="7" x2="104" y2="7" stroke="#1C1B19" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M100 4.5L105.5 7L100 9.5" stroke="#1C1B19" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="83" y1="3.5" x2="83" y2="10.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="77" cy="7" r="1.4" fill="#C83E2B" />
      <line x1="110" y1="7" x2="178" y2="7" stroke={color} strokeWidth="1" opacity="0.55" />
    </svg>
  );
}
