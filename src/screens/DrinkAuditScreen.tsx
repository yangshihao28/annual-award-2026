import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { FriendProfile } from '../types/profile';
import { EditorialStamp } from '../components/ui/EditorialStamp';
import { DarkroomImage } from '../components/ui/DarkroomImage';
import {
  CheersBurstDoodle,
  CurvedArrow,
  DizzySpirals,
  WavyUnderline,
} from '../components/ui/ZineDoodles';
import { playGlassClink, playPourTick, playStamp } from '../utils/sfx';

interface DrinkAuditScreenProps {
  profile: FriendProfile;
}

const BOWL_TOP_Y = 26;
const BOWL_BOTTOM_Y = 118;
const BOWL_HEIGHT = BOWL_BOTTOM_Y - BOWL_TOP_Y;

export function DrinkAuditScreen({ profile }: DrinkAuditScreenProps) {
  const { drinkAudit } = profile;
  const isBottomless = drinkAudit.mode === 'bottomless';
  const accentGold = profile.theme?.accentGold ?? '#D48A27';
  const maxCap = drinkAudit.maxCapacityPercent;

  const [level, setLevel] = useState(0);
  const [overflowStage, setOverflowStage] = useState<
    'none' | '120' | '360' | '999' | 'inf'
  >('none');
  const [showPassed15Tip, setShowPassed15Tip] = useState(false);
  const [isPouring, setIsPouring] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [shakeCount, setShakeCount] = useState(0);

  const levelRef = useRef(0);
  const overHoldRef = useRef(0);
  const isPouringRef = useRef(false);
  const isLockedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);
  const lastTickSoundRef = useRef(0);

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
        if (timestamp - lastTickSoundRef.current > 140) {
          lastTickSoundRef.current = timestamp;
          playPourTick(levelRef.current / Math.max(15, maxCap));
        }

        if (!isBottomless) {
          // Lightweight mode: locks hard at 15% (~0.85s)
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
            playStamp();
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
          // Bottomless mode: rockets past 15% -> 50% -> 100%, then 0.35s hold -> 120 -> 360 -> 999 -> ∞%
          const pourRate = 100 / 1.15;
          if (levelRef.current < 100) {
            const next = Math.min(100, levelRef.current + pourRate * dtSec);
            levelRef.current = next;
            setLevel(next);
            if (next >= 15 && next < 62) {
              setShowPassed15Tip(true);
            }
          } else {
            overHoldRef.current += dtSec;
            const oh = overHoldRef.current;
            if (oh < 0.11) {
              setOverflowStage('120');
            } else if (oh < 0.23) {
              setOverflowStage('360');
            } else if (oh < 0.35) {
              setOverflowStage('999');
            } else {
              setOverflowStage('inf');
              isPouringRef.current = false;
              isLockedRef.current = true;
              setIsPouring(false);
              setIsLocked(true);
              setShakeCount((c) => c + 1);
              playGlassClink();
              window.setTimeout(() => playStamp(), 90);
              try {
                navigator.vibrate?.([30, 40, 60]);
              } catch {
                // Ignore unsupported environments
              }
              stopLoop();
              return;
            }
          }
          rafRef.current = window.requestAnimationFrame(step);
        }
      } else {
        // Released early: smoothly settle back
        overHoldRef.current = 0;
        setOverflowStage('none');
        const drainRate = isBottomless ? 75 : maxCap / 0.65;
        const next = Math.max(0, levelRef.current - drainRate * dtSec);
        levelRef.current = next;
        setLevel(next);
        if (next < 15) setShowPassed15Tip(false);
        if (next > 0) {
          rafRef.current = window.requestAnimationFrame(step);
        } else {
          stopLoop();
        }
      }
    },
    [isBottomless, maxCap, stopLoop]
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
    overHoldRef.current = 0;
    isPouringRef.current = false;
    isLockedRef.current = false;
    setLevel(0);
    setOverflowStage('none');
    setShowPassed15Tip(false);
    setIsPouring(false);
    setIsLocked(false);
  };

  useEffect(() => {
    return () => stopLoop();
  }, [stopLoop]);

  const displayPercentText =
    overflowStage === 'inf'
      ? '∞%'
      : overflowStage !== 'none'
        ? `${overflowStage}%`
        : `${Math.round(level)}%`;

  const liquidTopY = BOWL_BOTTOM_Y - (Math.min(100, level) / 100) * BOWL_HEIGHT;
  const limit15Y = BOWL_BOTTOM_Y - 0.15 * BOWL_HEIGHT;
  const liquidFillColor = isBottomless ? accentGold : '#B83B28';
  const liquidTopColor = isBottomless ? '#E5A63E' : '#C83E2B';

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3.5 text-[#1C1B19] ${
        isBottomless ? 'bg-sunlit-cream' : 'bg-paper-ivory'
      }`}
    >
      {/* Faint giant background percentage */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute -right-2 top-14 select-none text-[116px] leading-none font-semibold text-[#1C1B19]/[0.04] italic"
      >
        {isBottomless ? '∞%' : `${maxCap}%`}
      </span>

      {/* Audit Header */}
      <div className="relative z-10 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <span className="editorial-mono truncate text-[9px] text-[#706B62]">
            {drinkAudit.kicker ?? 'FIELD AUDIT · ALCOHOL TOLERANCE'}
          </span>
          <span className="editorial-mono shrink-0 -rotate-1 rounded-[2px] border border-[#1C1B19]/25 bg-[#FCFBF8] px-1.5 py-0.5 text-[8px] text-[#1C1B19]">
            {isBottomless ? '⚔ ENFJ 宝剑哥 · 山东酒神' : 'SUBJECT: 你 · JIAXIN'}
          </span>
        </div>

        <div className="mt-1.5 flex items-baseline justify-between gap-2">
          <div>
            <h2 className="editorial-title text-[20px] leading-[1.3] font-bold text-[#1C1B19]">
              {drinkAudit.headline}
            </h2>
            {drinkAudit.subKicker ? (
              <span
                className="editorial-mono mt-0.5 block text-[8px] font-medium"
                style={{ color: accentGold }}
              >
                {drinkAudit.subKicker}
              </span>
            ) : (
              <WavyUnderline color="#C83E2B" className="h-2 w-24 opacity-80" />
            )}
          </div>
          <span
            className={`editorial-mono shrink-0 text-[10.5px] font-medium tabular-nums ${
              isLocked ? 'text-[#C83E2B]' : 'text-[#1C1B19]'
            }`}
          >
            {isLocked && isBottomless ? '∞% · OVERFLOW' : `[${displayPercentText}]`}
          </span>
        </div>
      </div>

      {/* Central Wine Glass Calibration Diagram */}
      <div className="relative z-10 my-1 flex min-h-0 flex-1 flex-col items-center justify-center">
        <motion.div
          key={`glass-shake-${shakeCount}`}
          animate={
            shakeCount > 0 && isLocked
              ? isBottomless
                ? { x: [0, -7, 7, -6, 6, -3, 3, 0], y: [0, -4, 0, -3, 0] }
                : { x: [0, -8, 8, -5, 5, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.48, ease: 'easeInOut' }}
          className="relative flex w-full max-w-[310px] items-center justify-center pt-5"
        >
          {/* Floating Rim Doodles on Completion (Dizzy for lightweight, Cheers Burst for bottomless) */}
          <AnimatePresence>
            {isLocked && (
              <motion.div
                key={`rim-fx-${shakeCount}`}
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
                  {isBottomless ? (
                    <CheersBurstDoodle color={accentGold} className="h-11 w-36" />
                  ) : (
                    <DizzySpirals className="h-11 w-36" />
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Left live readout */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 text-left">
            <span className="editorial-mono block text-[8px] text-[#706B62]">
              CURRENT
            </span>
            <span
              className={`font-display text-[36px] leading-none font-semibold tabular-nums ${
                isLocked ? 'text-[#C83E2B]' : 'text-[#1C1B19]'
              }`}
            >
              {displayPercentText}
            </span>
            <span className="editorial-mono mt-1 block text-[8px] text-[#706B62]">
              {isLocked
                ? isBottomless
                  ? 'OVERFLOW'
                  : 'KO · LOCKED'
                : isPouring
                  ? 'POURING...'
                  : 'STANDBY'}
            </span>
            {!isLocked && !isBottomless && (
              <div className="mt-3 flex items-center gap-0.5 text-[#C83E2B]">
                <span className="text-[9.5px] font-medium">到这秒趴</span>
                <CurvedArrow color="#C83E2B" className="h-4 w-6 rotate-[16deg]" />
              </div>
            )}
            {!isLocked && isBottomless && (
              <div className="mt-3 flex items-center gap-0.5" style={{ color: accentGold }}>
                <span className="text-[9.5px] font-medium">继续按别松手!</span>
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
              <clipPath id={`audit-wine-bowl-clip-${profile.slug}`}>
                <path d="M37 27 L103 27 L99.5 67 C97.5 97 83 116 70 116 C57 116 42.5 97 40.5 67 Z" />
              </clipPath>
            </defs>

            {isPouring && !isLocked && (
              <line
                x1="70"
                y1="2"
                x2="70"
                y2={liquidTopY}
                stroke={liquidFillColor}
                strokeWidth="2.2"
                strokeDasharray="4 3"
                opacity="0.82"
              />
            )}

            <g clipPath={`url(#audit-wine-bowl-clip-${profile.slug})`}>
              <rect
                x="32"
                y={liquidTopY}
                width="76"
                height={Math.max(0, BOWL_BOTTOM_Y - liquidTopY + 4)}
                fill={liquidFillColor}
                fillOpacity="0.78"
              />
              {level > 0.5 && (
                <ellipse
                  cx="70"
                  cy={liquidTopY}
                  rx="34"
                  ry="2.6"
                  fill={liquidTopColor}
                  fillOpacity="0.55"
                />
              )}
            </g>

            {/* 15% Reference Redline */}
            <line
              x1="34"
              y1={limit15Y}
              x2="115"
              y2={limit15Y}
              stroke="#C83E2B"
              strokeWidth="1.1"
              strokeDasharray="3 2.5"
            />

            {/* Bowl outline */}
            <path
              d="M36 26 L104 26 L100.5 67 C98.5 98 83.5 118 70 118 C56.5 118 41.5 98 39.5 67 Z"
              stroke="#1C1B19"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line
              x1="44"
              y1="32"
              x2="45.5"
              y2="58"
              stroke="#1C1B19"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <line x1="70" y1="118" x2="70" y2="177" stroke="#1C1B19" strokeWidth="1.5" />
            <line
              x1="45"
              y1="177"
              x2="95"
              y2="177"
              stroke="#1C1B19"
              strokeWidth="1.5"
              strokeLinecap="square"
            />
            <line
              x1="54"
              y1="174"
              x2="86"
              y2="174"
              stroke="#1C1B19"
              strokeOpacity="0.32"
              strokeWidth="1"
            />

            {/* Calibration ruler ticks + aligned labels */}
            <line x1="108" y1="26" x2="116" y2="26" stroke="#1C1B19" strokeOpacity="0.45" strokeWidth="1" />
            <text
              x="120"
              y="29"
              fill={isBottomless && level >= 99 ? '#C83E2B' : '#706B62'}
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="0.08em"
            >
              100%
            </text>

            <line x1="106" y1="72" x2="116" y2="72" stroke="#1C1B19" strokeOpacity="0.45" strokeWidth="1" />
            <text
              x="120"
              y="75"
              fill="#706B62"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="0.08em"
            >
              50%
            </text>

            <line x1="104" y1={limit15Y} x2="116" y2={limit15Y} stroke="#C83E2B" strokeWidth="1.2" />
            <text
              x="120"
              y={limit15Y + 2.5}
              fill="#C83E2B"
              fontSize="7.5"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              {isBottomless ? '15% 常人线' : '15% 极限红线'}
            </text>

            <line x1="104" y1="118" x2="116" y2="118" stroke="#1C1B19" strokeOpacity="0.45" strokeWidth="1" />
            <text
              x="120"
              y="121"
              fill="#706B62"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="0.08em"
            >
              0%
            </text>
          </svg>

          {/* Bottomless mode teasing callout when passing 15% */}
          <AnimatePresence>
            {isBottomless && showPassed15Tip && !isLocked && (
              <motion.div
                key="passed-15-tip"
                initial={{ opacity: 0, x: 8, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                className="pointer-events-none absolute right-0 bottom-14 z-20 rounded-[2px] border border-[#C83E2B] bg-[#FCFBF8] px-2 py-0.5 text-[9px] font-medium text-[#C83E2B] shadow-sm"
              >
                15% · 普通人已趴菜
              </motion.div>
            )}
          </AnimatePresence>

          {/* Center-Upper Stamp on Trigger */}
          <AnimatePresence>
            {isLocked && (
              <div
                className={`pointer-events-none absolute inset-x-0 z-20 flex items-center justify-center ${
                  isBottomless ? 'top-14 -translate-x-4' : 'top-9 -translate-x-2'
                }`}
              >
                <EditorialStamp
                  key={`drink-stamp-${shakeCount}`}
                  title={drinkAudit.stampText}
                  subtitle={
                    drinkAudit.stampSub ??
                    (isBottomless
                      ? '∞% · OVERFLOW'
                      : `LIMIT REACHED · ${maxCap}% MAX`)
                  }
                  accentColor="#C83E2B"
                  rotate={-7}
                  size={isBottomless ? 'sm' : 'md'}
                />
              </div>
            )}
          </AnimatePresence>

          {/* Friend 1 Hilarious Duotone KO Sticker */}
          <AnimatePresence>
            {isLocked && !isBottomless && drinkAudit.koStickerImage && (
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
                  className="relative w-[68px] rounded-[2px] border-2 border-[#FCFBF8] bg-[#FCFBF8] p-0.5 shadow-[0_8px_20px_rgba(28,27,25,0.18)]"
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
                  <span className="absolute -top-3.5 left-10 whitespace-nowrap rounded-[2px] border border-[#1C1B19] bg-[#FCFBF8] px-1.5 py-0.5 text-[8.5px] font-medium text-[#1C1B19] shadow-[1.5px_1.5px_0px_#C83E2B]">
                    不装了，我先趴为敬!
                  </span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Bottom Hold-to-Pour Button or Warm Footnote */}
      <div className="relative z-10 shrink-0 border-t border-dashed border-[rgba(28,27,25,0.2)] pt-3">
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
                  boxShadow: `3px 3px 0px ${isBottomless ? accentGold : '#C83E2B'}`,
                }}
                className="no-callout relative flex min-h-[48px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-[2px] border border-[#1C1B19] bg-[#1C1B19] px-4 py-3 text-[#F6F2EA] select-none touch-none active:translate-x-[1px] active:translate-y-[1px]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 transition-[width] duration-75"
                  style={{
                    width: `${Math.min(100, (level / maxCap) * 100)}%`,
                    backgroundColor: isBottomless
                      ? 'rgba(212, 138, 39, 0.85)'
                      : 'rgba(200, 62, 43, 0.82)',
                  }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  <span className="editorial-title text-[13px] font-semibold tracking-[0.08em]">
                    {isPouring
                      ? isBottomless && level >= 100
                        ? '正在爆表溢出!!'
                        : '正在倾倒...'
                      : '长按倒酒'}
                  </span>
                  <span className="editorial-mono text-[9.5px] opacity-80">
                    · HOLD TO POUR
                  </span>
                </span>
              </button>
              <span className="editorial-mono text-[8.5px] text-[#706B62]">
                {isBottomless
                  ? 'PRESS & HOLD · 见证山东 ENFJ 酒量爆表瞬间'
                  : 'PRESS & HOLD · 测测你的真实酒桌战力'}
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
              <blockquote
                className="rounded-[2px] border border-dashed bg-[#FCFBF8] py-2 pr-3 pl-3"
                style={{
                  borderColor: isBottomless
                    ? 'rgba(212,138,39,0.55)'
                    : 'rgba(200,62,43,0.45)',
                }}
              >
                <p className="editorial-body text-[12.5px] text-[#1C1B19]">
                  “{drinkAudit.warmFootnote}”
                </p>
              </blockquote>

              <div className="flex items-center justify-between">
                <span className="editorial-mono text-[8.5px] text-[#706B62]">
                  {isBottomless
                    ? 'VERDICT · 千杯不醉酒神认证 ★'
                    : 'CONCLUSION · 气氛组首席 MVP ★'}
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="editorial-mono flex min-h-[32px] cursor-pointer items-center gap-1 rounded-[2px] border border-[#1C1B19]/30 bg-[#FCFBF8] px-2.5 py-1 text-[9px] text-[#1C1B19] transition-colors hover:bg-[#1C1B19] hover:text-[#F6F2EA]"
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
