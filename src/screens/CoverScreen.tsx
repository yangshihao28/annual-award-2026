import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { FriendProfile } from '../types/profile';
import { Barcode } from '../components/ui/Barcode';
import { DarkroomImage } from '../components/ui/DarkroomImage';
import {
  ButterflyDoodle,
  FlightTrail,
  JiaxinLuckyTag,
  MaskingTape,
  RotatingSeal,
  SparkleCluster,
  WavyUnderline,
} from '../components/ui/ZineDoodles';

interface CoverScreenProps {
  profile: FriendProfile;
  onUnseal: () => void;
}

const LUCKY_POPS = ['加薪 +¥8888!', '神仙 OFFER +1 ✦', '吸一口加薪欧气!', '面试稳过 ★'];

export function CoverScreen({ profile, onUnseal }: CoverScreenProps) {
  const isJiaxin = profile.slug === 'friend1';
  const [luckyBurst, setLuckyBurst] = useState<{ id: number; text: string } | null>(
    null
  );

  const handleLuckyTap = () => {
    const nextId = (luckyBurst?.id ?? 0) + 1;
    setLuckyBurst({
      id: nextId,
      text: LUCKY_POPS[(nextId - 1) % LUCKY_POPS.length],
    });
  };

  return (
    <div className="bg-darkroom-grid relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pt-5 pb-5 text-[#EDE9E0]">
      {/* Giant ghost editorial watermark behind the cover */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute top-[18%] -right-6 select-none text-[188px] leading-none font-normal text-[#EDE9E0]/[0.03] italic"
      >
        26
      </span>

      {/* Top Asymmetric Zine Masthead */}
      <div className="relative z-10 shrink-0">
        <div className="relative flex items-center justify-between border-b border-[rgba(237,233,224,0.16)] pb-2">
          <span className="editorial-mono text-[9px] text-[#EDE9E0]/85">
            {profile.recipientName}
          </span>

          <button
            type="button"
            onClick={handleLuckyTap}
            title="点一下吸一口加薪欧气"
            className="cursor-pointer transition-transform active:scale-95"
          >
            <JiaxinLuckyTag
              label={isJiaxin ? '逢面必加薪 · 点我吸欧气' : '2026 SPECIAL'}
              variant="gold"
              className="-rotate-1"
            />
          </button>

          {/* Interactive floating meme pop when tapping 加薪 badge */}
          <AnimatePresence>
            {luckyBurst && (
              <motion.span
                key={luckyBurst.id}
                initial={{ opacity: 0, y: 6, scale: 0.85, rotate: -4 }}
                animate={{ opacity: [0, 1, 1, 0], y: -26, scale: 1 }}
                transition={{ duration: 1.35, times: [0, 0.15, 0.75, 1] }}
                onAnimationComplete={() =>
                  setLuckyBurst((prev) =>
                    prev?.id === luckyBurst.id ? null : prev
                  )
                }
                className="editorial-mono pointer-events-none absolute top-0 right-1 z-30 rounded-[2px] border border-[#CC3A28] bg-[#CC3A28] px-2 py-0.5 text-[9px] font-medium text-[#EDE9E0] shadow-md"
              >
                {luckyBurst.text}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="relative mt-3 flex items-start justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-[clamp(2.1rem,8.8vw,2.75rem)] leading-[0.92] font-medium tracking-[0.05em] text-[#EDE9E0]">
                THE
              </span>
              <span className="relative inline-block">
                <em className="font-display text-[clamp(2.3rem,9.2vw,2.95rem)] leading-[0.9] font-normal text-[#EDE9E0] italic">
                  2026
                </em>
                <WavyUnderline
                  color="#CC3A28"
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full"
                />
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <span className="font-display text-[clamp(1.75rem,7.2vw,2.3rem)] leading-[0.95] font-medium tracking-[0.14em] text-[#EDE9E0]/90">
                ANNUAL
              </span>
              <span className="editorial-mono rounded-[2px] border border-[#CC3A28]/80 px-1.5 py-0.5 text-[8px] text-[#CC3A28]">
                {profile.issueNumber}
              </span>
            </div>
          </div>

          {/* Fluttering INFP Butterfly + dotted flight trail */}
          <div className="relative -mt-1 flex flex-col items-end">
            <motion.div
              animate={{ y: [0, -4, 0], rotate: [-6, 2, -6] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ButterflyDoodle color="#C4A472" className="h-11 w-12" />
            </motion.div>
            <FlightTrail
              color="rgba(237,233,224,0.3)"
              className="-mt-2 mr-1 h-5 w-16"
            />
          </div>
        </div>

        <p className="editorial-mono mt-1.5 truncate text-[8.5px] text-[#8E897F]">
          SPECIAL ZINE · {profile.cover.subtitle}
        </p>
      </div>

      {/* Center Taped & Slightly Tilted Archival Photo Plate with Slow Ken Burns */}
      <div className="relative z-10 my-2 flex min-h-0 flex-1 items-center justify-center">
        <SparkleCluster
          color="#C4A472"
          className="pointer-events-none absolute top-4 left-0 h-8 w-8 opacity-75"
        />

        <div className="relative aspect-[3/4] h-full max-h-[45dvh] max-w-[78%] -rotate-[1.6deg] rounded-[2px] border border-[rgba(237,233,224,0.22)] bg-[#141412] p-1.5 shadow-[0_22px_50px_rgba(0,0,0,0.65)]">
          <MaskingTape
            tone="gold"
            className="absolute -top-2.5 -left-4 z-20 h-5 w-16 -rotate-[22deg]"
          />
          <MaskingTape
            tone="dark"
            className="absolute -right-4 -bottom-2 z-20 h-5 w-16 -rotate-[18deg]"
          />

          <div className="relative h-full w-full overflow-hidden">
            <motion.div
              animate={{ scale: [1, 1.055, 1] }}
              transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-full"
            >
              <DarkroomImage
                src={profile.cover.image}
                alt="2026 年度特刊封面主图"
                aspectLabel="3:4"
                filenameHint="cover.webp"
                className="h-full w-full"
              />
            </motion.div>

            {/* Subtle warm golden sunset sheen sweep */}
            <motion.div
              aria-hidden="true"
              animate={{ x: ['-140%', '160%'] }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                repeatDelay: 5.5,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,214,155,0.14) 50%, transparent 100%)',
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at center, transparent 58%, rgba(14,14,13,0.44) 100%)',
              }}
            />
          </div>

          <div className="editorial-mono pointer-events-none absolute -bottom-3 left-2 rounded-[1px] bg-[#EDE9E0] px-1.5 py-0.5 text-[7.5px] font-medium text-[#0E0E0D] rotate-[1.5deg]">
            {isJiaxin ? 'OFFER 速来 · 实习求职好运刊 ★' : 'LIMITED ARCHIVE PRINT ★'}
          </div>

          <RotatingSeal
            idSuffix="cover-jiaxin"
            ringText={
              isJiaxin
                ? '✦ 逢面必加薪 · LIU JIAXIN · 2026 ANNUAL · '
                : '✦ SPECIAL EDITION · 2026 ANNUAL · ARCHIVE · '
            }
            centerTop={isJiaxin ? '加薪++' : '2026'}
            centerBottom={isJiaxin ? '2026' : 'ZINE'}
            color="#CC3A28"
            size={84}
            className="absolute -right-7 -bottom-6 z-20 rounded-full bg-[#0E0E0D]/80"
          />
        </div>
      </div>

      {/* Bottom Colophon & Unseal Action */}
      <div className="relative z-10 shrink-0 border-t border-[rgba(237,233,224,0.16)] pt-3">
        <div className="flex items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <Barcode color="#EDE9E0" width={78} height={20} />
            <span className="editorial-mono text-[8.5px] text-[#8E897F]">
              2024.10 — 2026.12
            </span>
          </div>

          <button
            type="button"
            onClick={onUnseal}
            className="group relative flex min-h-[44px] cursor-pointer items-center justify-center rounded-none border border-[#EDE9E0] bg-[#EDE9E0] px-4 py-2 text-[#0E0E0D] shadow-[3px_3px_0px_#CC3A28] transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5"
          >
            <span className="editorial-title text-[12.5px] font-bold tracking-[0.08em]">
              揭开年度特刊
            </span>
            <span className="editorial-mono ml-1.5 text-[9px] font-medium text-[#CC3A28]">
              · UNSEAL ✦
            </span>
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="editorial-mono text-[7.8px] text-[#8E897F]/80">
            {profile.senderCredit}
          </span>
          <span className="editorial-mono text-[7.8px] text-[#8E897F]/80">
            01 / 08
          </span>
        </div>
      </div>
    </div>
  );
}
