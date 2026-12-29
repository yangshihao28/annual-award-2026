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
import { playPop } from '../utils/sfx';

interface CoverScreenProps {
  profile: FriendProfile;
  onUnseal: () => void;
}

const JIAXIN_POPS = ['加薪 +¥8888!', '神仙 OFFER +1 ✦', '吸一口加薪欧气!', '面试稳过 ★'];
const YAQI_POPS = ['来喝一杯吗 🍻', '千杯不醉 BUFF ★', '600mm 合焦成功!', '狗粮甜度 999% ✦'];

export function CoverScreen({ profile, onUnseal }: CoverScreenProps) {
  const isJiaxin = profile.slug === 'friend1';
  const accentGold = profile.theme?.accentGold ?? '#B5945B';
  const [luckyBurst, setLuckyBurst] = useState<{ id: number; text: string } | null>(
    null
  );

  const handleLuckyTap = () => {
    playPop();
    const list = isJiaxin ? JIAXIN_POPS : YAQI_POPS;
    const nextId = (luckyBurst?.id ?? 0) + 1;
    setLuckyBurst({
      id: nextId,
      text: list[(nextId - 1) % list.length],
    });
  };

  return (
    <div className="bg-paper-oatmeal relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pt-5 pb-5 text-[#1C1B19]">
      {/* Giant ghost editorial watermark behind the cover */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute top-[18%] -right-6 select-none text-[188px] leading-none font-normal text-[#1C1B19]/[0.04] italic"
      >
        26
      </span>

      {/* Top Editorial Masthead */}
      <div className="relative z-10 shrink-0">
        <div className="relative flex items-center justify-between border-b border-[rgba(28,27,25,0.16)] pb-2">
          <span className="editorial-mono text-[9px] text-[#1C1B19]/85">
            {profile.recipientName}
          </span>

          <button
            type="button"
            onClick={handleLuckyTap}
            title="点击触发专属彩蛋"
            className="cursor-pointer transition-transform active:scale-95"
          >
            <JiaxinLuckyTag
              label={isJiaxin ? '逢面必加薪 · 点我吸欧气' : '来喝一杯吗 · 点我干杯'}
              variant={isJiaxin ? 'vermilion' : 'gold'}
              className="-rotate-1"
            />
          </button>

          <AnimatePresence>
            {luckyBurst && (
              <motion.span
                key={luckyBurst.id}
                initial={{ opacity: 0, y: 6, scale: 0.85, rotate: -4 }}
                animate={{ opacity: [0, 1, 1, 0], y: -24, scale: 1 }}
                transition={{ duration: 1.35, times: [0, 0.15, 0.75, 1] }}
                onAnimationComplete={() =>
                  setLuckyBurst((prev) =>
                    prev?.id === luckyBurst.id ? null : prev
                  )
                }
                className="editorial-mono pointer-events-none absolute top-0 right-1 z-30 rounded-[2px] border border-[#C83E2B] bg-[#C83E2B] px-2 py-0.5 text-[9px] font-medium text-[#FCFBF8] shadow-md"
              >
                {luckyBurst.text}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="relative mt-3 flex items-start justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-[clamp(2.1rem,8.8vw,2.75rem)] leading-[0.92] font-semibold tracking-[0.05em] text-[#1C1B19]">
                THE
              </span>
              <span className="relative inline-block">
                <em className="font-display text-[clamp(2.3rem,9.2vw,2.95rem)] leading-[0.9] font-normal text-[#1C1B19] italic">
                  2026
                </em>
                <WavyUnderline
                  color={isJiaxin ? '#C83E2B' : accentGold}
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full"
                />
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <span className="font-display text-[clamp(1.75rem,7.2vw,2.3rem)] leading-[0.95] font-medium tracking-[0.14em] text-[#1C1B19]">
                ANNUAL
              </span>
              <span
                className="editorial-mono rounded-[2px] border px-1.5 py-0.5 text-[8px] font-medium"
                style={{
                  borderColor: isJiaxin ? '#C83E2B' : accentGold,
                  color: isJiaxin ? '#C83E2B' : accentGold,
                }}
              >
                {profile.issueNumber}
              </span>
            </div>
          </div>

          {/* Fluttering Butterfly (friend1) or Sunlit Nikon Emblem (friend2) */}
          <div className="relative -mt-1 flex flex-col items-end">
            <motion.div
              animate={{ y: [0, -4, 0], rotate: [-5, 3, -5] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ButterflyDoodle color={accentGold} className="h-11 w-12" />
            </motion.div>
            <FlightTrail
              color="rgba(28,27,25,0.26)"
              className="-mt-2 mr-1 h-5 w-16"
            />
          </div>
        </div>

        <p className="editorial-mono mt-1.5 truncate text-[8.5px] text-[#706B62]">
          SPECIAL EDITION · {profile.cover.subtitle}
        </p>
      </div>

      {/* Center Sunlit Portrait Framed in 8px Bright-White Cardstock Mat (#FCFBF8) */}
      <div className="relative z-10 my-2 flex min-h-0 flex-1 items-center justify-center">
        <SparkleCluster
          color={accentGold}
          className="pointer-events-none absolute top-4 left-0 h-8 w-8 opacity-80"
        />

        <div className="relative aspect-[3/4] h-full max-h-[45dvh] max-w-[78%] -rotate-[1.4deg] rounded-[2px] border border-[rgba(28,27,25,0.12)] bg-[#FCFBF8] p-2 shadow-[0_14px_34px_rgba(28,27,25,0.12)]">
          <MaskingTape
            tone="gold"
            className="absolute -top-2.5 -left-4 z-20 h-5 w-16 -rotate-[22deg]"
          />
          <MaskingTape
            tone="paper"
            className="absolute -right-4 -bottom-2 z-20 h-5 w-16 -rotate-[18deg]"
          />

          <div className="relative h-full w-full overflow-hidden">
            <motion.div
              animate={{ scale: [1, 1.045, 1] }}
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

            {/* Soft sunlit paper sheen */}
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
                  'linear-gradient(90deg, transparent 0%, rgba(255,250,240,0.22) 50%, transparent 100%)',
              }}
            />
          </div>

          {/* Tilted margin ticket strip */}
          <div className="editorial-mono pointer-events-none absolute -bottom-3 left-2 rounded-[1px] border border-[#1C1B19]/15 bg-[#1C1B19] px-1.5 py-0.5 text-[7.5px] font-medium text-[#F6F2EA] rotate-[1.4deg]">
            {isJiaxin ? 'OFFER 速来 · 实习求职好运刊 ★' : 'NIKON & ENFJ · 山东酒神特刊 ★'}
          </div>

          {/* Slowly rotating risograph postage seal */}
          <RotatingSeal
            idSuffix={`cover-${profile.slug}`}
            ringText={
              isJiaxin
                ? '✦ 逢面必加薪 · LIU JIAXIN · 2026 ANNUAL · '
                : '✦ 来喝一杯吗 · LI YAQI · NIKON ENFJ 2026 · '
            }
            centerTop={isJiaxin ? '加薪++' : '千杯'}
            centerBottom="2026"
            color={isJiaxin ? '#C83E2B' : accentGold}
            size={84}
            className="absolute -right-7 -bottom-6 z-20 rounded-full bg-[#FCFBF8]/92 shadow-[0_4px_14px_rgba(28,27,25,0.1)]"
          />
        </div>
      </div>

      {/* Bottom Barcode & Solid Deep-Ink Printing Button */}
      <div className="relative z-10 shrink-0 border-t border-[rgba(28,27,25,0.14)] pt-3">
        <div className="flex items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <Barcode color="#1C1B19" width={78} height={20} />
            <span className="editorial-mono text-[8.5px] text-[#706B62]">
              {isJiaxin ? '2024.10 — 2026.12' : '2025.09 — 2026.12'}
            </span>
          </div>

          <button
            type="button"
            onClick={onUnseal}
            style={{
              boxShadow: `3px 3px 0px ${isJiaxin ? '#C83E2B' : accentGold}`,
            }}
            className="group relative flex min-h-[44px] cursor-pointer items-center justify-center rounded-none border border-[#1C1B19] bg-[#1C1B19] px-4 py-2 text-[#F6F2EA] transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5"
          >
            <span className="editorial-title text-[12.5px] font-bold tracking-[0.08em]">
              揭开年度特刊
            </span>
            <span
              className="editorial-mono ml-1.5 text-[9px] font-medium"
              style={{ color: isJiaxin ? '#F6D399' : '#F3C77A' }}
            >
              · UNSEAL ✦
            </span>
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="editorial-mono text-[7.8px] text-[#706B62]">
            {profile.senderCredit}
          </span>
          <span className="editorial-mono text-[7.8px] text-[#706B62]">
            01 / 08
          </span>
        </div>
      </div>
    </div>
  );
}
