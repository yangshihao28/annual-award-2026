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

const CRATE_LABELS = [
  '第 1 箱 · 热个身',
  '第 2 箱 · 刚开头',
  '第 3 箱 · 还能聊',
  '第 4 箱 · 老板加冰',
  '第 5 箱 · 搬空冰柜',
];

/**
 * Editorial ink-and-color beer crate SVG (6 green bottles poking out of a
 * classic Shandong plastic beer crate).
 */
function BeerCrateIllustration({
  index,
  accentGold,
}: {
  index: number;
  accentGold: string;
}) {
  const isAlt = index % 2 === 1;
  const crateFill = isAlt ? '#D48A27' : '#2F6B4F';
  const crateInner = isAlt ? '#BA731B' : '#23533C';

  return (
    <svg
      viewBox="0 0 132 42"
      fill="none"
      className="h-[34px] w-[118px] drop-shadow-[0_2px_2px_rgba(28,27,25,0.16)] sm:h-[36px] sm:w-[126px]"
      aria-hidden="true"
    >
      {/* 6 Beer bottle tops poking out neatly */}
      {[18, 37, 56, 75, 94, 113].map((bx, i) => (
        <g key={i}>
          {/* Bottle shoulder + neck */}
          <path
            d={`M${bx - 5.5} 14 L${bx - 3.5} 8 L${bx - 2.6} 3.5 L${bx + 2.6} 3.5 L${bx + 3.5} 8 L${bx + 5.5} 14 Z`}
            fill="#4B7F52"
            stroke="#1C1B19"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Bottle specular glint */}
          <line
            x1={bx - 1.6}
            y1="6"
            x2={bx - 2.2}
            y2="11.5"
            stroke="#FCFBF8"
            strokeWidth="0.9"
            strokeOpacity="0.65"
            strokeLinecap="round"
          />
          {/* Golden crown cap */}
          <rect
            x={bx - 3.2}
            y="1.5"
            width="6.4"
            height="2.5"
            rx="0.8"
            fill={accentGold}
            stroke="#1C1B19"
            strokeWidth="1"
          />
        </g>
      ))}

      {/* Main plastic beer crate body */}
      <rect
        x="4"
        y="12"
        width="124"
        height="28"
        rx="2"
        fill={crateFill}
        stroke="#1C1B19"
        strokeWidth="1.5"
      />
      {/* Top rim lip */}
      <rect
        x="2"
        y="11"
        width="128"
        height="4.5"
        rx="1.2"
        fill={crateFill}
        stroke="#1C1B19"
        strokeWidth="1.4"
      />
      {/* Inner recessed side panels */}
      <rect
        x="9"
        y="19"
        width="22"
        height="15"
        rx="1.5"
        fill={crateInner}
        stroke="#1C1B19"
        strokeWidth="1"
      />
      <rect
        x="101"
        y="19"
        width="22"
        height="15"
        rx="1.5"
        fill={crateInner}
        stroke="#1C1B19"
        strokeWidth="1"
      />
      {/* Handle slot cutouts */}
      <rect x="13" y="21.5" width="14" height="4" rx="2" fill="#FBF6EC" stroke="#1C1B19" strokeWidth="1" />
      <rect x="105" y="21.5" width="14" height="4" rx="2" fill="#FBF6EC" stroke="#1C1B19" strokeWidth="1" />

      {/* Center white-paper beer label plaque */}
      <rect
        x="36"
        y="18.5"
        width="60"
        height="16"
        rx="1.5"
        fill="#FCFBF8"
        stroke="#1C1B19"
        strokeWidth="1.2"
      />
      <text
        x="66"
        y="29.5"
        textAnchor="middle"
        fill="#1C1B19"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        啤 · 12瓶 #{String(index + 1).padStart(2, '0')}
      </text>
    </svg>
  );
}

export function DrinkAuditScreen({ profile }: DrinkAuditScreenProps) {
  const { drinkAudit } = profile;
  const isBottomless = drinkAudit.mode === 'bottomless';
  const accentGold = profile.theme?.accentGold ?? '#D48A27';
  const maxCap = drinkAudit.maxCapacityPercent;

  const [level, setLevel] = useState(0);
  const [overflowStage, setOverflowStage] = useState<
    'none' | '6' | '12' | '99' | 'inf'
  >('none');
  const [showPassed15Tip, setShowPassed15Tip] = useState(false);
  const [isPouring, setIsPouring] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [shakeCount, setShakeCount] = useState(0);

  const levelRef = useRef(0);
  const overHoldRef = useRef(0);
  const prevCrateCountRef = useRef(0);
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
        if (!isBottomless) {
          if (timestamp - lastTickSoundRef.current > 140) {
            lastTickSoundRef.current = timestamp;
            playPourTick(levelRef.current / Math.max(15, maxCap));
          }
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
          // Crate-stacking mode: stacks 5 full crates in ~1.25s, then 0.35s hold -> 6 -> 12 -> 99 -> ∞ 箱
          const pourRate = 100 / 1.25;
          if (levelRef.current < 100) {
            const next = Math.min(100, levelRef.current + pourRate * dtSec);
            levelRef.current = next;
            setLevel(next);

            const crateNow = Math.min(5, Math.floor((next + 4) / 20));
            if (crateNow > prevCrateCountRef.current) {
              prevCrateCountRef.current = crateNow;
              playPourTick(crateNow / 5);
            }
            if (next >= 15 && next < 75) {
              setShowPassed15Tip(true);
            }
          } else {
            overHoldRef.current += dtSec;
            const oh = overHoldRef.current;
            if (oh < 0.11) {
              setOverflowStage('6');
            } else if (oh < 0.23) {
              setOverflowStage('12');
            } else if (oh < 0.35) {
              setOverflowStage('99');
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
        // Released early: smoothly unpack
        overHoldRef.current = 0;
        setOverflowStage('none');
        const drainRate = isBottomless ? 85 : maxCap / 0.65;
        const next = Math.max(0, levelRef.current - drainRate * dtSec);
        levelRef.current = next;
        prevCrateCountRef.current = Math.min(5, Math.floor((next + 4) / 20));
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
    prevCrateCountRef.current = 0;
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

  const stackedCrates = Math.min(5, Math.floor((level + 4) / 20));

  const displayReadout = isBottomless
    ? overflowStage === 'inf'
      ? '∞ 箱'
      : overflowStage !== 'none'
        ? `${overflowStage} 箱`
        : `${stackedCrates} 箱`
    : `${Math.round(level)}%`;

  const liquidTopY = BOWL_BOTTOM_Y - (Math.min(100, level) / 100) * BOWL_HEIGHT;
  const limit15Y = BOWL_BOTTOM_Y - 0.15 * BOWL_HEIGHT;

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3.5 text-[#1C1B19] ${
        isBottomless ? 'bg-sunlit-cream' : 'bg-paper-ivory'
      }`}
    >
      {/* Faint giant background number */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute -right-2 top-14 select-none text-[110px] leading-none font-semibold text-[#1C1B19]/[0.04] italic"
      >
        {isBottomless ? '∞箱' : `${maxCap}%`}
      </span>

      {/* Audit Header */}
      <div className="relative z-10 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <span className="editorial-mono truncate text-[9px] text-[#706B62]">
            {drinkAudit.kicker ?? 'ALCOHOL TOLERANCE LOG'}
          </span>
          <span className="editorial-mono shrink-0 -rotate-1 rounded-[2px] border border-[#1C1B19]/25 bg-[#FCFBF8] px-1.5 py-0.5 text-[8px] text-[#1C1B19]">
            {isBottomless ? '☀ 山东选手 · 论箱起算' : 'SUBJECT: 嘉欣'}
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
            {isLocked && isBottomless ? '∞ 箱 · 搬空' : `[${displayReadout}]`}
          </span>
        </div>
      </div>

      {/* ========================================================================
       * CENTER VISUAL:
       * - Friend 2 (bottomless): 论箱来！Beer Crate Tower Stacking Stage (NO wine goblet!)
       * - Friend 1 (lightweight): Minimalist Ink Wine Glass capping at 15%
       * ======================================================================== */}
      <div className="relative z-10 my-1 flex min-h-0 flex-1 flex-col items-center justify-center">
        {isBottomless ? (
          <motion.div
            key={`crates-shake-${shakeCount}`}
            animate={
              shakeCount > 0 && isLocked
                ? { x: [0, -6, 6, -5, 5, -2, 2, 0], y: [0, -4, 0, -2, 0] }
                : { x: 0 }
            }
            transition={{ duration: 0.48, ease: 'easeInOut' }}
            className="relative flex h-[238px] w-full max-w-[320px] items-end justify-between pb-2"
          >
            {/* Left Live Crate Counter + Tiny 15% Reference Cup Comparison */}
            <div className="flex h-full w-[112px] shrink-0 flex-col justify-between pt-4 pb-1">
              <div>
                <span className="editorial-mono block text-[8px] text-[#706B62]">
                  已搬啤酒箱
                </span>
                <span
                  className={`font-display mt-0.5 block text-[36px] leading-none font-semibold tabular-nums ${
                    isLocked ? 'text-[#C83E2B]' : 'text-[#1C1B19]'
                  }`}
                >
                  {displayReadout}
                </span>
                <span className="editorial-mono mt-1 block text-[8px] text-[#706B62]">
                  {isLocked
                    ? '搬空小卖部!'
                    : stackedCrates > 0
                      ? CRATE_LABELS[stackedCrates - 1]
                      : '长按开始搬箱'}
                </span>
              </div>

              {/* Tiny comparison cup on the floor: "普通人半杯就倒" */}
              <div className="relative flex items-end gap-1.5 rounded-[2px] border border-dashed border-[#C83E2B]/45 bg-[#FCFBF8]/90 px-2 py-1.5">
                <svg width="20" height="24" viewBox="0 0 22 26" fill="none" aria-hidden="true">
                  <path d="M4 3 H18 L16 23 H6 Z" stroke="#1C1B19" strokeWidth="1.3" fill="#FCFBF8" />
                  <path d="M5.5 18 H16.5 L16 22.5 H6 Z" fill="#C83E2B" fillOpacity="0.65" />
                  <line x1="2" y1="18" x2="20" y2="18" stroke="#C83E2B" strokeWidth="1" strokeDasharray="2 1.5" />
                </svg>
                <div className="leading-tight">
                  <span className="editorial-mono block text-[7px] font-semibold text-[#C83E2B]">
                    常人线 15%
                  </span>
                  <span className="block text-[8.5px] text-[#706B62]">
                    喝半杯就倒
                  </span>
                </div>
              </div>
            </div>

            {/* Right Crate Stacking Tower Platform */}
            <div className="relative flex h-full flex-1 flex-col items-center justify-end pr-1">
              {/* Cheers burst above the full crate tower */}
              <AnimatePresence>
                {isLocked && (
                  <motion.div
                    key={`crate-burst-${shakeCount}`}
                    initial={{ opacity: 0, scale: 0.5, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="pointer-events-none absolute -top-2 left-1/2 z-20 -translate-x-1/2"
                  >
                    <CheersBurstDoodle color={accentGold} className="h-10 w-32" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Teasing popup when crate #1 lands */}
              <AnimatePresence>
                {showPassed15Tip && !isLocked && (
                  <motion.div
                    key="passed-15-crate"
                    initial={{ opacity: 0, y: 8, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="pointer-events-none absolute top-4 right-0 z-20 rounded-[2px] border border-[#C83E2B] bg-[#FCFBF8] px-2 py-0.5 text-[9px] font-medium text-[#C83E2B] shadow-xs"
                  >
                    别人半杯已倒，你刚搬第一箱
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Empty ghost guide when 0 crates */}
              {stackedCrates === 0 && (
                <div className="mb-1 flex h-[154px] w-[124px] flex-col items-center justify-center rounded-[2px] border border-dashed border-[#1C1B19]/25 bg-[#FCFBF8]/55 px-2 text-center">
                  <span className="text-[20px]">🍺</span>
                  <span className="editorial-mono mt-1.5 text-[8.5px] font-medium text-[#2F6B4F]">
                    按住下方按钮
                  </span>
                  <span className="mt-0.5 text-[9.5px] text-[#706B62]">
                    一箱箱往上摞
                  </span>
                </div>
              )}

              {/* Stacked Beer Crates (reverse flex-col so Crate #1 sits at bottom, #5 at top!) */}
              <div className="flex flex-col-reverse items-center">
                <AnimatePresence>
                  {Array.from({ length: stackedCrates }, (_, idx) => (
                    <motion.div
                      key={`crate-${idx}`}
                      initial={{ opacity: 0, y: -38, scale: 0.94, rotate: idx % 2 === 0 ? -2.5 : 2.5 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        rotate: idx % 2 === 0 ? -0.6 : 0.7,
                      }}
                      exit={{ opacity: 0, y: -14, scale: 0.92 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                      style={{ marginTop: idx === 0 ? 0 : -4 }}
                    >
                      <BeerCrateIllustration index={idx} accentGold={accentGold} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Ground Pallet Line */}
              <div className="mt-0.5 h-[3px] w-[138px] rounded-[1px] bg-[#1C1B19]" />
              <div className="mt-0.5 flex w-[138px] items-center justify-between px-1">
                <span className="editorial-mono text-[7px] text-[#706B62]">
                  PALLET · 01
                </span>
                <span className="editorial-mono text-[7px] font-medium text-[#2F6B4F]">
                  {stackedCrates * 12}+ 瓶
                </span>
              </div>
            </div>

            {/* Stamp slammed across crate tower on ∞ completion */}
            <AnimatePresence>
              {isLocked && (
                <div className="pointer-events-none absolute inset-x-0 top-14 z-30 flex items-center justify-center">
                  <EditorialStamp
                    key={`crate-stamp-${shakeCount}`}
                    title={drinkAudit.stampText}
                    subtitle={drinkAudit.stampSub ?? '∞ CRATES · 老板再搬两箱'}
                    accentColor="#C83E2B"
                    rotate={-7}
                    size="sm"
                  />
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* Friend 1: Minimalist Ink Wine Glass capping at 15% */
          <motion.div
            key={`glass-shake-${shakeCount}`}
            animate={
              shakeCount > 0 && isLocked
                ? { x: [0, -8, 8, -5, 5, 0] }
                : { x: 0 }
            }
            transition={{ duration: 0.48, ease: 'easeInOut' }}
            className="relative flex w-full max-w-[310px] items-center justify-center pt-5"
          >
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
                    <DizzySpirals className="h-11 w-36" />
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
                {displayReadout}
              </span>
              <span className="editorial-mono mt-1 block text-[8px] text-[#706B62]">
                {isLocked ? '到头了' : isPouring ? '倒酒中...' : '准备中'}
              </span>
              {!isLocked && (
                <div className="mt-3 flex items-center gap-0.5 text-[#C83E2B]">
                  <span className="text-[9.5px] font-medium">到这就差不多了</span>
                  <CurvedArrow color="#C83E2B" className="h-4 w-6 rotate-[16deg]" />
                </div>
              )}
            </div>

            <svg
              viewBox="0 0 140 200"
              overflow="visible"
              className="h-[205px] w-[144px] translate-x-2 sm:h-[225px] sm:w-[158px]"
              fill="none"
              aria-label="酒量高脚杯刻度图"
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
                  stroke="#B83B28"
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
                  fill="#B83B28"
                  fillOpacity="0.78"
                />
                {level > 0.5 && (
                  <ellipse
                    cx="70"
                    cy={liquidTopY}
                    rx="34"
                    ry="2.6"
                    fill="#C83E2B"
                    fillOpacity="0.55"
                  />
                )}
              </g>

              <line
                x1="34"
                y1={limit15Y}
                x2="115"
                y2={limit15Y}
                stroke="#C83E2B"
                strokeWidth="1.1"
                strokeDasharray="3 2.5"
              />

              <path
                d="M36 26 L104 26 L100.5 67 C98.5 98 83.5 118 70 118 C56.5 118 41.5 98 39.5 67 Z"
                stroke="#1C1B19"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <line x1="44" y1="32" x2="45.5" y2="58" stroke="#1C1B19" strokeOpacity="0.22" strokeWidth="1" />
              <line x1="70" y1="118" x2="70" y2="177" stroke="#1C1B19" strokeWidth="1.5" />
              <line x1="45" y1="177" x2="95" y2="177" stroke="#1C1B19" strokeWidth="1.5" strokeLinecap="square" />
              <line x1="54" y1="174" x2="86" y2="174" stroke="#1C1B19" strokeOpacity="0.32" strokeWidth="1" />

              <line x1="108" y1="26" x2="116" y2="26" stroke="#1C1B19" strokeOpacity="0.45" strokeWidth="1" />
              <text x="120" y="29" fill="#706B62" fontSize="7.5" fontFamily="JetBrains Mono, monospace">100%</text>

              <line x1="106" y1="72" x2="116" y2="72" stroke="#1C1B19" strokeOpacity="0.45" strokeWidth="1" />
              <text x="120" y="75" fill="#706B62" fontSize="7.5" fontFamily="JetBrains Mono, monospace">50%</text>

              <line x1="104" y1={limit15Y} x2="116" y2={limit15Y} stroke="#C83E2B" strokeWidth="1.2" />
              <text x="120" y={limit15Y + 2.5} fill="#C83E2B" fontSize="7.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
                15% 上限
              </text>

              <line x1="104" y1="118" x2="116" y2="118" stroke="#1C1B19" strokeOpacity="0.45" strokeWidth="1" />
              <text x="120" y="121" fill="#706B62" fontSize="7.5" fontFamily="JetBrains Mono, monospace">0%</text>
            </svg>

            <AnimatePresence>
              {isLocked && (
                <div className="pointer-events-none absolute inset-x-0 top-9 z-20 flex -translate-x-2 items-center justify-center">
                  <EditorialStamp
                    key={`drink-stamp-${shakeCount}`}
                    title={drinkAudit.stampText}
                    subtitle={drinkAudit.stampSub ?? `LIMIT · ${maxCap}% MAX`}
                    accentColor="#C83E2B"
                    rotate={-7}
                    size="md"
                  />
                </div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {isLocked && drinkAudit.koStickerImage && (
                <motion.div
                  key={`ko-sticker-${shakeCount}`}
                  initial={{ scale: 0, rotate: -26, opacity: 0 }}
                  animate={{ scale: 1, rotate: -8, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 340, damping: 16, delay: 0.14 }}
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
                        alt="喝不动了贴纸"
                        aspectLabel="1:1"
                        filenameHint="sticker-ko.webp"
                        compact
                        hideTopMeta
                        className="h-full w-full"
                      />
                    </div>
                    <span className="absolute -top-3.5 left-10 whitespace-nowrap rounded-[2px] border border-[#1C1B19] bg-[#FCFBF8] px-1.5 py-0.5 text-[8.5px] font-medium text-[#1C1B19] shadow-[1.5px_1.5px_0px_#C83E2B]">
                      行吧，我先认输
                    </span>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Bottom Hold Button or Warm Footnote */}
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
                      ? 'rgba(47, 107, 79, 0.9)'
                      : 'rgba(200, 62, 43, 0.82)',
                  }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  <span className="editorial-title text-[13px] font-semibold tracking-[0.08em]">
                    {isBottomless
                      ? isPouring
                        ? level >= 100
                          ? '还在往里搬箱!!'
                          : '正在一箱箱往里搬...'
                        : '长按搬箱 · 论箱来'
                      : isPouring
                        ? '正在倒酒...'
                        : '长按倒酒'}
                  </span>
                  <span className="editorial-mono text-[9.5px] opacity-80">
                    {isBottomless ? '· HOLD TO STACK' : '· HOLD TO POUR'}
                  </span>
                </span>
              </button>
              <span className="editorial-mono text-[8.5px] text-[#706B62]">
                {isBottomless
                  ? '长按别松手，看看一顿能搬几箱'
                  : '长按测一下你的真实酒量'}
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
                    ? '备注 · 老板，再搬两箱来'
                    : '备注 · 不喝也能聊到散场'}
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="editorial-mono flex min-h-[32px] cursor-pointer items-center gap-1 rounded-[2px] border border-[#1C1B19]/30 bg-[#FCFBF8] px-2.5 py-1 text-[9px] text-[#1C1B19] transition-colors hover:bg-[#1C1B19] hover:text-[#F6F2EA]"
                >
                  <RotateCcw className="h-3 w-3" strokeWidth={1.7} />
                  <span>再来一回</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
