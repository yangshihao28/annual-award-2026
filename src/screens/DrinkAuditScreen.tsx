import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { FriendProfile } from '../types/profile';
import { EditorialStamp } from '../components/ui/EditorialStamp';
import { DarkroomImage } from '../components/ui/DarkroomImage';
import {
  CurvedArrow,
  DizzySpirals,
  WavyUnderline,
} from '../components/ui/ZineDoodles';

interface DrinkAuditScreenProps {
  profile: FriendProfile;
}

const BOWL_TOP_Y = 26;
const BOWL_BOTTOM_Y = 118;
const BOWL_HEIGHT = BOWL_BOTTOM_Y - BOWL_TOP_Y;

export function DrinkAuditScreen({ profile }: DrinkAuditScreenProps) {
  const { drinkAudit } = profile;
  const maxCap = drinkAudit.maxCapacityPercent;

  const [level, setLevel] = useState(0);
  const [isPouring, setIsPouring] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [shakeCount, setShakeCount] = useState(0);

  const levelRef = useRef(0);
  const isPouringRef = useRef(false);
  const isLockedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    lastFrameRef.current = null;
  }, []);

  const step = useCallback(
    (timestamp: number) => {
      if (isLockedRef.current) {
        stopLoop();
        return;
      }

      if (lastFrameRef.current === null) {
        lastFrameRef.current = timestamp;
      }
      const dtSec = Math.min((timestamp - lastFrameRef.current) / 1000, 0.08);
      lastFrameRef.current = timestamp;

      if (isPouringRef.current) {
        const pourRate = maxCap / 0.85;
        const next = Math.min(maxCap, levelRef.current + pourRate * dtSec);
        levelRef.current = next;
        setLevel(next);

        if (next >= maxCap) {
          isPouringRef.current = false;
          isLockedRef.current = true;
          setIsPouring(false);
          setIsLocked(true);
          setShakeCount((c) => c + 1);
          try {
            navigator.vibrate?.(40);
          } catch {
            // Ignore unsupported environments
          }
          stopLoop();
          return;
        }
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        const drainRate = maxCap / 0.65;
        const next = Math.max(0, levelRef.current - drainRate * dtSec);
        levelRef.current = next;
        setLevel(next);
        if (next > 0) {
          rafRef.current = window.requestAnimationFrame(step);
        } else {
          stopLoop();
        }
      }
    },
    [maxCap, stopLoop]
  );

  const startLoop = useCallback(() => {
    if (rafRef.current === null) {
      lastFrameRef.current = null;
      rafRef.current = window.requestAnimationFrame(step);
    }
  }, [step]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (isLockedRef.current) return;
    isPouringRef.current = true;
    setIsPouring(true);
    startLoop();
  };

  const handlePointerEnd = () => {
    if (!isPouringRef.current) return;
    isPouringRef.current = false;
    setIsPouring(false);
    if (!isLockedRef.current && levelRef.current > 0) {
      startLoop();
    }
  };

  const handleReset = () => {
    stopLoop();
    levelRef.current = 0;
    isPouringRef.current = false;
    isLockedRef.current = false;
    setLevel(0);
    setIsPouring(false);
    setIsLocked(false);
  };

  useEffect(() => {
    return () => stopLoop();
  }, [stopLoop]);

  const displayPercent = Math.round(level);
  const liquidTopY = BOWL_BOTTOM_Y - (level / 100) * BOWL_HEIGHT;
  const limitLineY = BOWL_BOTTOM_Y - (maxCap / 100) * BOWL_HEIGHT;

  return (
    <div className="bg-archival-dots relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3.5 text-[#161614]">
      {/* Faint giant background percentage */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute -right-2 top-14 select-none text-[120px] leading-none font-semibold text-[#161614]/[0.04] italic"
      >
        {maxCap}%
      </span>

      {/* Audit Header */}
      <div className="relative z-10 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <span className="editorial-mono text-[9px] text-[#6E6A62]">
            FIELD AUDIT · ALCOHOL TOLERANCE
          </span>
          <span className="editorial-mono -rotate-1 rounded-[2px] border border-[#161614]/30 bg-[#F7F3EA] px-1.5 py-0.5 text-[8px] text-[#161614]">
            SUBJECT: {profile.slug === 'friend1' ? '你 · MISS JIAXIN' : 'GUEST'}
          </span>
        </div>

        <div className="mt-1.5 flex items-baseline justify-between">
          <div>
            <h2 className="editorial-title text-[21px] leading-[1.3] font-bold text-[#161614]">
              {drinkAudit.headline}
            </h2>
            <WavyUnderline color="#CC3A28" className="h-2 w-24 opacity-80" />
          </div>
          <span
            className={`editorial-mono text-[11px] font-medium tabular-nums ${
              isLocked ? 'text-[#CC3A28]' : 'text-[#161614]'
            }`}
          >
            [{String(displayPercent).padStart(2, '0')}%]
          </span>
        </div>
      </div>

      {/* Central Wine Glass Calibration Diagram */}
      <div className="relative z-10 my-1 flex min-h-0 flex-1 flex-col items-center justify-center">
        <motion.div
          key={`glass-shake-${shakeCount}`}
          animate={
            shakeCount > 0 && isLocked
              ? { x: [0, -8, 8, -5, 5, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.42, ease: 'easeInOut' }}
          className="relative flex w-full max-w-[310px] items-center justify-center pt-5"
        >
          {/* Playful Dizzy Spirals & Stars floating right over the wine glass rim */}
          <AnimatePresence>
            {isLocked && (
              <motion.div
                key={`dizzy-${shakeCount}`}
                initial={{ opacity: 0, scale: 0.5, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="pointer-events-none absolute -top-2 left-1/2 z-20 -translate-x-1/2"
              >
                <motion.div
                  animate={{ rotate: [-3, 3, -3] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <DizzySpirals className="h-11 w-36" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
          {/* Left live readout + cheeky margin note */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 text-left">
            <span className="editorial-mono block text-[8px] text-[#6E6A62]">
              CURRENT
            </span>
            <span
              className={`font-display text-[36px] leading-none font-semibold tabular-nums ${
                isLocked ? 'text-[#CC3A28]' : 'text-[#161614]'
              }`}
            >
              {displayPercent}
              <span className="text-[16px]">%</span>
            </span>
            <span className="editorial-mono mt-1 block text-[8px] text-[#6E6A62]">
              {isLocked ? 'KO · LOCKED' : isPouring ? 'POURING...' : 'STANDBY'}
            </span>
            {!isLocked && (
              <div className="mt-3 flex items-center gap-0.5 text-[#CC3A28]">
                <span className="text-[9.5px] font-medium">到这秒趴</span>
                <CurvedArrow color="#CC3A28" className="h-4 w-6 rotate-[16deg]" />
              </div>
            )}
          </div>

          {/* 1.5px Minimalist Ink Wine Glass SVG + Precision Aligned Scale */}
          <svg
            viewBox="0 0 140 200"
            overflow="visible"
            className="h-[205px] w-[144px] translate-x-2 sm:h-[225px] sm:w-[158px]"
            fill="none"
            aria-label="酒桌战力高脚杯刻度图"
          >
            <defs>
              <clipPath id="audit-wine-bowl-clip">
                <path d="M37 27 L103 27 L99.5 67 C97.5 97 83 116 70 116 C57 116 42.5 97 40.5 67 Z" />
              </clipPath>
            </defs>

            {isPouring && !isLocked && (
              <line
                x1="70"
                y1="2"
                x2="70"
                y2={liquidTopY}
                stroke="#B8432E"
                strokeWidth="2"
                strokeDasharray="4 3"
                opacity="0.75"
              />
            )}

            <g clipPath="url(#audit-wine-bowl-clip)">
              <rect
                x="32"
                y={liquidTopY}
                width="76"
                height={Math.max(0, BOWL_BOTTOM_Y - liquidTopY + 4)}
                fill="#B33B29"
                fillOpacity="0.72"
              />
              {level > 0.5 && (
                <ellipse
                  cx="70"
                  cy={liquidTopY}
                  rx="34"
                  ry="2.6"
                  fill="#CC3A28"
                  fillOpacity="0.5"
                />
              )}
            </g>

            {/* 15% Limit Redline across bowl */}
            <line
              x1="34"
              y1={limitLineY}
              x2="115"
              y2={limitLineY}
              stroke="#CC3A28"
              strokeWidth="1.1"
              strokeDasharray="3 2.5"
            />

            {/* Bowl outline */}
            <path
              d="M36 26 L104 26 L100.5 67 C98.5 98 83.5 118 70 118 C56.5 118 41.5 98 39.5 67 Z"
              stroke="#161614"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line
              x1="44"
              y1="32"
              x2="45.5"
              y2="58"
              stroke="#161614"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <line x1="70" y1="118" x2="70" y2="177" stroke="#161614" strokeWidth="1.5" />
            <line
              x1="45"
              y1="177"
              x2="95"
              y2="177"
              stroke="#161614"
              strokeWidth="1.5"
              strokeLinecap="square"
            />
            <line
              x1="54"
              y1="174"
              x2="86"
              y2="174"
              stroke="#161614"
              strokeOpacity="0.35"
              strokeWidth="1"
            />

            {/* Calibration ruler ticks + mathematically aligned labels */}
            <line x1="108" y1="26" x2="116" y2="26" stroke="#161614" strokeOpacity="0.45" strokeWidth="1" />
            <text
              x="120"
              y="29"
              fill="#6E6A62"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="0.08em"
            >
              100%
            </text>

            <line x1="106" y1="72" x2="116" y2="72" stroke="#161614" strokeOpacity="0.45" strokeWidth="1" />
            <text
              x="120"
              y="75"
              fill="#6E6A62"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="0.08em"
            >
              50%
            </text>

            <line x1="104" y1={limitLineY} x2="116" y2={limitLineY} stroke="#CC3A28" strokeWidth="1.2" />
            <text
              x="120"
              y={limitLineY + 2.5}
              fill="#CC3A28"
              fontSize="7.8"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              {maxCap}% 极限红线
            </text>

            <line x1="104" y1="118" x2="116" y2="118" stroke="#161614" strokeOpacity="0.45" strokeWidth="1" />
            <text
              x="120"
              y="121"
              fill="#6E6A62"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="0.08em"
            >
              0%
            </text>
          </svg>

          {/* Center-Upper Vermilion Stamp on 15% Lock (clears 15% redline label on right) */}
          <AnimatePresence>
            {isLocked && (
              <div className="pointer-events-none absolute inset-x-0 top-9 z-20 flex -translate-x-3 items-center justify-center">
                <EditorialStamp
                  key={`drink-stamp-${shakeCount}`}
                  title={drinkAudit.stampText}
                  subtitle={`LIMIT REACHED · ${maxCap}% MAX`}
                  rotate={-9}
                  size="md"
                  className="!bg-[#F7F3EA]/94 shadow-[0_6px_18px_rgba(22,22,20,0.2)]"
                />
              </div>
            )}
          </AnimatePresence>

          {/* Hilarious Risograph Duotone KO Meme Sticker popping in bottom-left */}
          <AnimatePresence>
            {isLocked && drinkAudit.koStickerImage && (
              <motion.div
                key={`ko-sticker-${shakeCount}`}
                initial={{ scale: 0, rotate: -26, opacity: 0 }}
                animate={{ scale: 1, rotate: -8, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 340,
                  damping: 16,
                  delay: 0.14,
                }}
                className="pointer-events-none absolute -bottom-1 left-0 z-30 flex flex-col items-start"
              >
                <motion.div
                  animate={{ rotate: [-3, 4, -3] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative w-[68px] rounded-[2px] border-2 border-[#F7F3EA] bg-[#F7F3EA] p-0.5 shadow-[3px_4px_12px_rgba(22,22,20,0.28)]"
                >
                  <div className="aspect-square w-full overflow-hidden">
                    <DarkroomImage
                      src={drinkAudit.koStickerImage}
                      alt="瞬间趴菜彩蛋贴纸"
                      aspectLabel="1:1"
                      filenameHint="sticker-ko.webp"
                      compact
                      hideTopMeta
                      className="h-full w-full"
                    />
                  </div>
                  <span className="absolute -top-3.5 left-10 whitespace-nowrap rounded-[2px] border border-[#161614] bg-[#F7F3EA] px-1.5 py-0.5 text-[8.5px] font-medium text-[#161614] shadow-[1.5px_1.5px_0px_#CC3A28]">
                    不装了，我先趴为敬!
                  </span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Bottom Interactive Hold-to-Pour Button or Warm Footnote */}
      <div className="relative z-10 shrink-0 border-t border-dashed border-[rgba(22,22,20,0.2)] pt-3">
        <AnimatePresence mode="wait">
          {!isLocked ? (
            <motion.div
              key="pour-controls"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center gap-2"
            >
              <button
                type="button"
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerEnd}
                onPointerCancel={handlePointerEnd}
                onPointerLeave={handlePointerEnd}
                onContextMenu={(e) => e.preventDefault()}
                style={{
                  WebkitTouchCallout: 'none',
                  WebkitUserSelect: 'none',
                  userSelect: 'none',
                }}
                className="no-callout relative flex min-h-[48px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-[2px] border border-[#161614] bg-[#161614] px-4 py-3 text-[#F3EFE6] shadow-[3px_3px_0px_#CC3A28] select-none touch-none active:translate-x-[1px] active:translate-y-[1px]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 bg-[#CC3A28]/80 transition-[width] duration-75"
                  style={{ width: `${Math.min(100, (level / maxCap) * 100)}%` }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  <span className="editorial-title text-[13px] font-semibold tracking-[0.08em]">
                    {isPouring ? '正在倾倒...' : '长按倒酒'}
                  </span>
                  <span className="editorial-mono text-[9.5px] opacity-80">
                    · HOLD TO POUR
                  </span>
                </span>
              </button>
              <span className="editorial-mono text-[8.5px] text-[#6E6A62]">
                PRESS &amp; HOLD · 测测你的真实酒桌战力
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="warm-footnote"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-2.5"
            >
              <blockquote className="rounded-[2px] border border-dashed border-[#CC3A28]/45 bg-[#F7F3EA] py-2 pr-3 pl-3">
                <p className="editorial-body text-[12.5px] text-[#161614]">
                  “{drinkAudit.warmFootnote}”
                </p>
              </blockquote>

              <div className="flex items-center justify-between">
                <span className="editorial-mono text-[8.5px] text-[#6E6A62]">
                  CONCLUSION · 气氛组首席 MVP ★
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="editorial-mono flex min-h-[32px] cursor-pointer items-center gap-1 rounded-[2px] border border-[#161614]/35 bg-[#F7F3EA] px-2.5 py-1 text-[9px] text-[#161614] transition-colors hover:bg-[#161614] hover:text-[#F3EFE6]"
                >
                  <RotateCcw className="h-3 w-3" strokeWidth={1.7} />
                  <span>再测一次</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
