import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Focus } from 'lucide-react';
import type { FriendProfile } from '../types/profile';
import { DarkroomImage } from '../components/ui/DarkroomImage';
import { playFocusBeep, playShutter } from '../utils/sfx';

interface NikonViewfinderScreenProps {
  profile: FriendProfile;
}

const INITIAL_OFF_FOCUS = 26;

export function NikonViewfinderScreen({ profile }: NikonViewfinderScreenProps) {
  const { photoFeature } = profile;
  const photos = photoFeature.photos;
  const accentGold = profile.theme?.accentGold ?? '#D48A27';

  const [photoIdx, setPhotoIdx] = useState(0);
  const [focusValue, setFocusValue] = useState(INITIAL_OFF_FOCUS);
  const [lockFlashKey, setLockFlashKey] = useState(0);
  const wasLockedRef = useRef(false);

  const activePhoto = photos[photoIdx] ?? photos[0];
  const target = activePhoto.focusTarget ?? 80;
  const distance = Math.abs(focusValue - target);
  const isLocked = distance <= 10;
  const blurPx = isLocked ? 0 : Math.min(10, Math.max(0.6, ((distance - 10) / 48) * 10));

  useEffect(() => {
    if (isLocked && !wasLockedRef.current) {
      wasLockedRef.current = true;
      setLockFlashKey((k) => k + 1);
      playFocusBeep();
    } else if (!isLocked) {
      wasLockedRef.current = false;
    }
  }, [isLocked]);

  const switchPhoto = useCallback(
    (nextIndex: number) => {
      const wrapped = (nextIndex + photos.length) % photos.length;
      setPhotoIdx(wrapped);
      // Slightly defocus so she can enjoy racking the focus ring on each shot
      setFocusValue(wrapped % 2 === 0 ? 28 : 38);
      wasLockedRef.current = false;
      playShutter();
    },
    [photos.length]
  );

  const handleAutoFocus = () => {
    setFocusValue(target);
  };

  return (
    <div className="bg-paper-oatmeal relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3 text-[#1C1B19]">
      {/* Faint background focal length watermark */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute -right-2 bottom-14 select-none text-[104px] leading-none font-semibold text-[#1C1B19]/[0.045] italic"
      >
        {activePhoto.focalLength ?? '600'}
      </span>

      {/* Top Masthead */}
      <div className="relative z-10 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <span
            className="editorial-mono text-[9px] font-medium"
            style={{ color: accentGold }}
          >
            {photoFeature.keywordEn}
          </span>
          <span className="editorial-mono rounded-[2px] border border-[#1C1B19]/20 bg-[#FCFBF8] px-1.5 py-0.5 text-[8px] text-[#706B62]">
            {String(photoIdx + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </span>
        </div>

        <div className="mt-1.5 flex items-center justify-between gap-2">
          <h2 className="editorial-title text-[19.5px] leading-[1.3] font-bold text-[#1C1B19]">
            {photoFeature.keywordCn}
          </h2>
          {/* Mini telephoto + bird ink sketch */}
          <svg
            width="42"
            height="28"
            viewBox="0 0 58 40"
            fill="none"
            aria-hidden="true"
            className="shrink-0 opacity-85"
          >
            <rect x="4" y="16" width="22" height="12" rx="1.5" stroke="#1C1B19" strokeWidth="1.4" />
            <rect x="26" y="13" width="9" height="18" rx="1" stroke="#1C1B19" strokeWidth="1.4" />
            <line x1="11" y1="16" x2="11" y2="28" stroke={accentGold} strokeWidth="2" />
            <path
              d="M42 14C44 10 49 10 51 13C52 15 50 18 46 19L41 20L42 14Z"
              stroke="#1C1B19"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path d="M51 13L54 12.5L51.5 15" stroke="#C83E2B" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* Vintage Silver Brushed Mirrorless Optical Viewfinder (4:3) */}
      <div className="relative z-10 my-2 shrink-0">
        <div
          className="rounded-[2px] border border-[#1C1B19]/70 p-2 shadow-[0_10px_26px_rgba(28,27,25,0.12)]"
          style={{
            background:
              'linear-gradient(180deg, #DED9CE 0%, #D6D0C4 52%, #CCC5B7 100%)',
          }}
        >
          {/* Silver top-plate markings */}
          <div className="mb-1.5 flex items-center justify-between px-0.5">
            <div className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: isLocked ? '#15803D' : '#C83E2B' }}
              />
              <span className="editorial-mono text-[8px] font-medium text-[#1C1B19]/80">
                NIKON Z · OPTICAL FINDER
              </span>
            </div>
            <span className="editorial-mono text-[8px] text-[#706B62]">
              {activePhoto.frameCode} · {activePhoto.location}
            </span>
          </div>

          {/* 4:3 Optical Window */}
          <div className="relative aspect-[4/3] max-h-[30dvh] w-full overflow-hidden border border-[#1C1B19]/80 bg-[#E3DDD0]">
            <div
              className="h-full w-full transition-[filter,transform] duration-150 ease-out"
              style={{
                filter: `blur(${blurPx.toFixed(1)}px)`,
                transform: `scale(${(1 + blurPx * 0.005).toFixed(3)})`,
              }}
            >
              <DarkroomImage
                src={activePhoto.image}
                alt={activePhoto.caption}
                aspectLabel="4:3"
                filenameHint={`nikon-${String(photoIdx + 1).padStart(2, '0')}.webp`}
                hideTopMeta
                className="h-full w-full"
              />
            </div>

            {/* Subtle optical viewfinder composition frame lines */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 75"
              preserveAspectRatio="none"
            >
              <line x1="33.3" y1="4" x2="33.3" y2="71" stroke="rgba(252,251,248,0.28)" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
              <line x1="66.6" y1="4" x2="66.6" y2="71" stroke="rgba(252,251,248,0.28)" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
              <line x1="4" y1="25" x2="96" y2="25" stroke="rgba(252,251,248,0.28)" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
              <line x1="4" y1="50" x2="96" y2="50" stroke="rgba(252,251,248,0.28)" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
            </svg>

            {/* Center AF Focus Reticle Box */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <motion.div
                key={`af-box-${lockFlashKey}-${isLocked ? 'locked' : 'seek'}`}
                initial={isLocked ? { scale: 1.18, opacity: 0.65 } : false}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.22 }}
                className="relative h-14 w-16"
                style={{
                  border: `1.6px solid ${isLocked ? '#15803D' : 'rgba(252,251,248,0.9)'}`,
                  boxShadow: isLocked
                    ? '0 0 0 1px rgba(252,251,248,0.7), 0 0 12px rgba(21,128,61,0.45)'
                    : '0 0 0 1px rgba(28,27,25,0.35)',
                }}
              >
                <span
                  className="absolute top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{ backgroundColor: isLocked ? '#15803D' : '#FCFBF8' }}
                />
              </motion.div>
            </div>

            {/* Top-Right AF-LOCKED Badge */}
            <AnimatePresence>
              {isLocked && (
                <motion.div
                  key={`af-badge-${lockFlashKey}`}
                  initial={{ opacity: 0, scale: 0.85, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="editorial-mono pointer-events-none absolute top-2 right-2 flex items-center gap-1 rounded-[2px] bg-[#15803D] px-1.5 py-0.5 text-[8px] font-medium text-[#FCFBF8] shadow-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#86EFAC]" />
                  <span>AF-LOCKED</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Left / Right Frame Switchers inside viewfinder edges */}
            <button
              type="button"
              onClick={() => switchPhoto(photoIdx - 1)}
              aria-label="上一张打鸟照片"
              className="absolute top-1/2 left-1.5 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2px] border border-[#1C1B19]/25 bg-[#FCFBF8]/82 text-[#1C1B19] transition-colors hover:bg-[#FCFBF8]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => switchPhoto(photoIdx + 1)}
              aria-label="下一张打鸟照片"
              className="absolute top-1/2 right-1.5 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2px] border border-[#1C1B19]/25 bg-[#FCFBF8]/82 text-[#1C1B19] transition-colors hover:bg-[#FCFBF8]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Classic Thin Charcoal Metallic Strip with Nikon Bright-Green LED Readout */}
          <div className="mt-1.5 flex items-center justify-between rounded-[1px] bg-[#2A2826] px-2.5 py-1 text-[#4ADE80]">
            <span className="editorial-mono text-[8.5px] tracking-[0.1em]">
              {activePhoto.exif}
            </span>
            <span
              className="editorial-mono text-[8.5px] font-medium"
              style={{ color: isLocked ? '#4ADE80' : '#D48A27' }}
            >
              [ {activePhoto.focalLength ?? '600MM'} ]
            </span>
          </div>
        </div>
      </div>

      {/* Mechanical Focus Ring Ruler Slider + One-Tap AF Button */}
      <div className="relative z-10 shrink-0 rounded-[2px] border border-[rgba(28,27,25,0.16)] bg-[#FCFBF8] px-3 py-2.5 shadow-[0_6px_18px_rgba(28,27,25,0.06)]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="editorial-mono text-[8.5px] text-[#706B62]">
              MANUAL FOCUS RING
            </span>
            <span
              className="editorial-mono text-[8.5px] font-medium"
              style={{ color: isLocked ? '#15803D' : '#C83E2B' }}
            >
              {isLocked ? '● 合焦清晰' : '○ 拧环对焦'}
            </span>
          </div>

          <button
            type="button"
            onClick={handleAutoFocus}
            className="editorial-mono flex min-h-[28px] cursor-pointer items-center gap-1 rounded-[2px] border border-[#1C1B19] bg-[#1C1B19] px-2 py-0.5 text-[8.5px] text-[#F6F2EA] transition-opacity hover:opacity-85"
          >
            <Focus className="h-3 w-3" strokeWidth={1.8} />
            <span>自动对焦 AF</span>
          </button>
        </div>

        {/* Mechanical Scale Ticks + Range Slider */}
        <div className="relative mt-2">
          <div
            aria-hidden="true"
            className="mb-1 flex items-end justify-between px-0.5 text-[#706B62]"
          >
            {['0.5m', '5m', '20m', '∞'].map((mark) => (
              <div key={mark} className="flex flex-col items-center">
                <span className="editorial-mono text-[7.5px]">{mark}</span>
                <span className="mt-0.5 block h-1.5 w-[1px] bg-[#1C1B19]/45" />
              </div>
            ))}
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={focusValue}
            onChange={(e) => setFocusValue(Number(e.target.value))}
            aria-label="镜头对焦环刻度"
            className="h-2 w-full cursor-pointer appearance-none rounded-[1px] border border-[#1C1B19]/25 bg-[#F6F2EA]"
            style={{
              accentColor: isLocked ? '#15803D' : accentGold,
            }}
          />
        </div>
      </div>

      {/* Photographer Story Caption (Sharp Reveal on AF Lock) + Frame Dots */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col justify-between pt-2">
        <AnimatePresence mode="wait">
          {isLocked ? (
            <motion.blockquote
              key={`story-${activePhoto.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="border-l-2 pl-2.5"
              style={{ borderColor: '#15803D' }}
            >
              <p className="editorial-body text-[12px] leading-[1.6] text-[#1C1B19]">
                “{activePhoto.caption}”
              </p>
            </motion.blockquote>
          ) : (
            <motion.p
              key="hint-blur"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-[11.5px] leading-[1.6] text-[#1C1B19]/75"
            >
              当前画面失焦中——向右拖动对焦刻度环（或点「自动对焦 AF」）锁定 600mm 焦点查看这张的幕后故事。
            </motion.p>
          )}
        </AnimatePresence>

        {/* Bottom Frame Selector Pills */}
        <div className="mt-1.5 flex items-center justify-between border-t border-[rgba(28,27,25,0.12)] pt-2">
          <div className="flex items-center gap-1.5">
            {photos.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => switchPhoto(i)}
                className={`editorial-mono cursor-pointer rounded-[2px] border px-2 py-0.5 text-[8.5px] transition-colors ${
                  i === photoIdx
                    ? 'border-[#1C1B19] bg-[#1C1B19] text-[#F6F2EA]'
                    : 'border-[rgba(28,27,25,0.2)] bg-[#FCFBF8] text-[#706B62]'
                }`}
              >
                {p.frameCode}
              </button>
            ))}
          </div>
          <span className="editorial-mono text-[8px] text-[#706B62]">
            SLIDE RING TO FOCUS
          </span>
        </div>
      </div>
    </div>
  );
}
