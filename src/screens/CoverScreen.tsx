import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { FriendProfile } from '../types/profile';
import { Barcode } from '../components/ui/Barcode';
import { DarkroomImage } from '../components/ui/DarkroomImage';
import {
  ButterflyDoodle,
  EnfjSwordKnightDoodle,
  FlightTrail,
  JiaxinLuckyTag,
  MaskingTape,
  RotatingSeal,
  SparkleCluster,
  SunburstDoodle,
  SwordDivider,
  WavyUnderline,
} from '../components/ui/ZineDoodles';
import { playPop } from '../utils/sfx';

interface CoverScreenProps {
  profile: FriendProfile;
  onUnseal: () => void;
}

const JIAXIN_POPS = ['明年顺利加薪!', 'Offer 快点来 ✦', '沾一口加薪好运', '面试稳稳过 ★'];
const YAQI_POPS = ['宝剑哥上线 ⚔️', '小太阳来喽 ☀', '来喝一杯吗 🍻', '老板搬两箱啤酒!'];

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

  /* ============================================================================
   * EDITION 2 · 李雅琪 (ENFJ 宝剑哥 & 小太阳 · POPEYE 阳光活力户外摄影特刊封面)
   * ============================================================================ */
  if (!isJiaxin) {
    return (
      <div className="bg-sunlit-honey relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pt-4 pb-5 text-[#1C1B19]">
        {/* Top Bar: Issue Meta + Interactive 宝剑哥 Charge Button */}
        <div className="relative z-10 shrink-0">
          <div className="relative flex items-center justify-between pb-2">
            <div className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-[#2F6B4F]" />
              <span className="editorial-mono text-[9px] font-medium text-[#1C1B19]">
                {profile.recipientName}
              </span>
            </div>

            <button
              type="button"
              onClick={handleLuckyTap}
              title="点一下看看彩蛋"
              className="flex cursor-pointer items-center gap-1 rounded-[2px] border border-[#2F6B4F] bg-[#2F6B4F] px-2 py-0.5 text-[#FCFBF8] shadow-[2px_2px_0px_#D48A27] transition-transform active:scale-95"
            >
              <span className="text-[10px]">☀</span>
              <span className="editorial-mono text-[8.5px] font-medium">
                宝剑哥 · 点我
              </span>
            </button>

            <AnimatePresence>
              {luckyBurst && (
                <motion.span
                  key={luckyBurst.id}
                  initial={{ opacity: 0, y: 6, scale: 0.85, rotate: 4 }}
                  animate={{ opacity: [0, 1, 1, 0], y: -22, scale: 1 }}
                  transition={{ duration: 1.35, times: [0, 0.15, 0.75, 1] }}
                  onAnimationComplete={() =>
                    setLuckyBurst((prev) =>
                      prev?.id === luckyBurst.id ? null : prev
                    )
                  }
                  className="editorial-mono pointer-events-none absolute top-0 right-1 z-30 rounded-[2px] border border-[#D48A27] bg-[#D48A27] px-2 py-0.5 text-[9px] font-medium text-[#FCFBF8] shadow-md"
                >
                  {luckyBurst.text}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* Bold Centered POPEYE-style Double-Ruled Magazine Banner (3-slot flex, zero overlap) */}
          <div className="relative flex items-center justify-between gap-1.5 border-y-2 border-[#1C1B19] bg-[#FCFBF8]/75 px-2 py-2.5 text-center">
            {/* Left: Spinning Little Sun */}
            <SunburstDoodle
              spin
              color="#D48A27"
              className="h-10 w-10 shrink-0 opacity-95"
            />

            {/* Center: Crisp Magazine Masthead */}
            <div className="min-w-0 flex-1">
              <span className="editorial-mono block text-[7.5px] font-medium tracking-[0.18em] text-[#2F6B4F]">
                {profile.issueNumber} · SUNSHINE EDITION
              </span>
              <h1 className="font-display mt-0.5 whitespace-nowrap text-[clamp(1.35rem,5.7vw,1.72rem)] leading-none font-bold tracking-[0.04em] text-[#1C1B19]">
                THE <em className="font-semibold text-[#D48A27] italic">2026</em> ANNUAL
              </h1>
              <SwordDivider color="#D48A27" className="mx-auto mt-1 h-2.5 w-32" />
              <p className="editorial-mono mt-0.5 truncate text-[7.5px] text-[#706B62]">
                {profile.cover.subtitle}
              </p>
            </div>

            {/* Right: ENFJ 宝剑哥 Hero Knight */}
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-12 w-12 shrink-0"
            >
              <EnfjSwordKnightDoodle color="#2F6B4F" className="h-full w-full" />
            </motion.div>
          </div>
        </div>

        {/* Center Upright Color-Spine Magazine Plate (0deg — Distinct from friend1's tilted collage!) */}
        <div className="relative z-10 my-2.5 flex min-h-0 flex-1 items-center justify-center">
          <div className="relative flex aspect-[3/4] h-full max-h-[45dvh] max-w-[80%] overflow-visible rounded-[2px] border-[1.5px] border-[#1C1B19] bg-[#FCFBF8] p-2 shadow-[6px_6px_0px_rgba(47,107,79,0.22)]">
            {/* Bold Outdoor Magazine Color-Block Left Spine Bar */}
            <div
              aria-hidden="true"
              className="mr-2 flex w-2.5 shrink-0 flex-col overflow-hidden rounded-[1px]"
            >
              <span className="flex-1 bg-[#D48A27]" />
              <span className="h-1 bg-[#FCFBF8]" />
              <span className="flex-1 bg-[#2F6B4F]" />
            </div>

            <div className="relative h-full min-w-0 flex-1 overflow-hidden border border-[rgba(28,27,25,0.12)]">
              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-full"
              >
                <DarkroomImage
                  src={profile.cover.image}
                  alt="李雅琪 2026 年度特刊封面主图"
                  aspectLabel="3:4"
                  filenameHint="cover.webp"
                  className="h-full w-full"
                />
              </motion.div>
            </div>

            {/* Top-left crisp forest-green outdoor tag */}
            <div className="editorial-mono pointer-events-none absolute -top-2.5 left-4 rounded-[2px] border border-[#2F6B4F] bg-[#2F6B4F] px-2 py-0.5 text-[7.5px] font-medium text-[#FCFBF8]">
              ⚔ ENFJ 宝剑哥 · 小太阳
            </div>

            {/* Bottom-right rotating forest-green & amber seal */}
            <RotatingSeal
              idSuffix="cover-yaqi-sun"
              ringText="☀ ENFJ 宝剑哥 · 小太阳 · 来喝一杯吗 · "
              centerTop="☀ 干杯"
              centerBottom="ENFJ"
              color="#2F6B4F"
              size={84}
              className="absolute -right-6 -bottom-6 z-20 rounded-full bg-[#FCFBF8]/95 shadow-[0_6px_16px_rgba(28,27,25,0.12)]"
            />
          </div>
        </div>

        {/* Bottom Barcode & Solid Sunlit-Amber Offset Unseal CTA */}
        <div className="relative z-10 shrink-0 border-t-2 border-[#1C1B19]/18 pt-3">
          <div className="flex items-end justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <img
                src="./assets/friend2/nikon-logo.svg"
                alt="Nikon 官方标志"
                className="h-8 w-8 shrink-0 rounded-[2px] border border-[#1C1B19]/25 shadow-xs"
              />
              <div className="flex min-w-0 flex-col gap-0.5">
                <Barcode color="#1C1B19" width={66} height={17} />
                <span className="editorial-mono whitespace-nowrap text-[7.8px] text-[#706B62]">
                  2025.09 — 2026.12
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onUnseal}
              className="group relative flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[2px] border border-[#1C1B19] bg-[#1C1B19] px-3.5 py-2 text-[#FCFBF8] shadow-[3px_3px_0px_#D48A27] transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5"
            >
              <span className="editorial-title text-[12px] font-bold tracking-[0.06em]">
                翻开阳光特刊
              </span>
              <span className="editorial-mono ml-1.5 text-[9px] font-medium text-[#F5C569]">
                · UNSEAL ☀
              </span>
            </button>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <span className="editorial-mono text-[7.8px] text-[#706B62]">
              {profile.senderCredit}
            </span>
            <span className="editorial-mono text-[7.8px] font-medium text-[#2F6B4F]">
              01 / 08
            </span>
          </div>
        </div>
      </div>
    );
  }

  /* ============================================================================
   * EDITION 1 · 刘嘉欣 (INFP 小蝴蝶 · Kinfolk 诗意拼贴画册封面)
   * ============================================================================ */
  return (
    <div className="bg-paper-oatmeal relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pt-5 pb-5 text-[#1C1B19]">
      {/* Giant ghost editorial watermark behind the cover */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute top-[18%] -right-6 select-none text-[188px] leading-none font-normal text-[#1C1B19]/[0.04] italic"
      >
        26
      </span>

      {/* Top Asymmetric Editorial Masthead */}
      <div className="relative z-10 shrink-0">
        <div className="relative flex items-center justify-between border-b border-[rgba(28,27,25,0.16)] pb-2">
          <span className="editorial-mono text-[9px] text-[#1C1B19]/85">
            {profile.recipientName}
          </span>

          <button
            type="button"
            onClick={handleLuckyTap}
            title="点一下吸一口加薪欧气"
            className="cursor-pointer transition-transform active:scale-95"
          >
            <JiaxinLuckyTag
              label="见面沾加薪 · 点我"
              variant="vermilion"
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
                  color="#C83E2B"
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full"
                />
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <span className="font-display text-[clamp(1.75rem,7.2vw,2.3rem)] leading-[0.95] font-medium tracking-[0.14em] text-[#1C1B19]">
                ANNUAL
              </span>
              <span className="editorial-mono rounded-[2px] border border-[#C83E2B] px-1.5 py-0.5 text-[8px] font-medium text-[#C83E2B]">
                {profile.issueNumber}
              </span>
            </div>
          </div>

          {/* Fluttering INFP Butterfly + dotted flight trail */}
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

      {/* Center Tilted Taped Portrait Framed in 8px Bright-White Mat (#FCFBF8) */}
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

          <div className="editorial-mono pointer-events-none absolute -bottom-3 left-2 rounded-[1px] border border-[#1C1B19]/15 bg-[#1C1B19] px-1.5 py-0.5 text-[7.5px] font-medium text-[#F6F2EA] rotate-[1.4deg]">
            祝你顺利拿 Offer 加薪 ★
          </div>

          <RotatingSeal
            idSuffix="cover-friend1"
            ringText="✦ 逢面必加薪 · LIU JIAXIN · 2026 ANNUAL · "
            centerTop="加薪++"
            centerBottom="2026"
            color="#C83E2B"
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
              2024.10 — 2026.12
            </span>
          </div>

          <button
            type="button"
            onClick={onUnseal}
            style={{ boxShadow: '3px 3px 0px #C83E2B' }}
            className="group relative flex min-h-[44px] cursor-pointer items-center justify-center rounded-none border border-[#1C1B19] bg-[#1C1B19] px-4 py-2 text-[#F6F2EA] transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5"
          >
            <span className="editorial-title text-[12.5px] font-bold tracking-[0.08em]">
              揭开年度特刊
            </span>
            <span className="editorial-mono ml-1.5 text-[9px] font-medium text-[#F6D399]">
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
