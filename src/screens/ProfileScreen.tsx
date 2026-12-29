import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { FriendProfile } from '../types/profile';
import { DarkroomImage } from '../components/ui/DarkroomImage';
import {
  ButterflyDoodle,
  CurvedArrow,
  EnfjSwordKnightDoodle,
  JiaxinLuckyTag,
  MaskingTape,
  SparkleCluster,
  SunburstDoodle,
  SwordDivider,
  WavyUnderline,
} from '../components/ui/ZineDoodles';
import { playPop } from '../utils/sfx';

interface ProfileScreenProps {
  profile: FriendProfile;
}

type PersonaMode = 'first' | 'real';

const TAG_TILTS = [-2, 1.6, -1.2, 2.1];

export function ProfileScreen({ profile }: ProfileScreenProps) {
  const [mode, setMode] = useState<PersonaMode>('first');
  const { profile: section } = profile;
  const isJiaxin = profile.slug === 'friend1';
  const activeData =
    mode === 'first' ? section.firstImpression : section.realSelf;
  const isReal = mode === 'real';

  const switchMode = (next: PersonaMode) => {
    if (next === mode) return;
    playPop();
    setMode(next);
  };

  /* ============================================================================
   * EDITION 2 · 李雅琪 (ENFJ 宝剑哥 × 小太阳 · 户外杂志双栏能量档案版式)
   * ============================================================================ */
  if (!isJiaxin) {
    return (
      <div className="bg-sunlit-cream relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3.5 text-[#1C1B19]">
        {/* Bold upright ENFJ watermark */}
        <span
          aria-hidden="true"
          className="font-display pointer-events-none absolute right-2 bottom-10 select-none text-[104px] leading-none font-bold text-[#D48A27]/[0.07]"
        >
          ENFJ
        </span>

        {/* Sunlit Header with 宝剑哥 Knight + Spinning Little Sun */}
        <div className="relative z-10 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <span className="editorial-mono rounded-[2px] bg-[#2F6B4F] px-2 py-0.5 text-[8.5px] font-medium text-[#FCFBF8]">
              ⚔ ENFJ 宝剑哥 · 小太阳档案
            </span>
            <SunburstDoodle spin color="#D48A27" className="h-7 w-7" />
          </div>

          <div className="relative mt-2 flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h2 className="editorial-title text-balance text-[18.5px] leading-[1.35] font-bold text-[#1C1B19]">
                {section.headline}
              </h2>
              <SwordDivider color="#D48A27" className="mt-1 h-2.5 w-32" />
            </div>

            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="h-14 w-14 shrink-0"
            >
              <EnfjSwordKnightDoodle color="#2F6B4F" className="h-full w-full" />
            </motion.div>
          </div>

          <p className="editorial-body mt-0.5 text-[11.2px] leading-[1.58] text-[#706B62]">
            {section.subhead}
          </p>
        </div>

        {/* Chunky POPEYE-style Solid 2-Segment Toggle Switch */}
        <div className="relative z-10 mt-2.5 shrink-0">
          <div
            role="tablist"
            aria-label="双面能量切换"
            className="grid grid-cols-2 gap-1 rounded-[2px] border-[1.5px] border-[#1C1B19] bg-[#FCFBF8] p-1 shadow-[3px_3px_0px_rgba(47,107,79,0.18)]"
          >
            {(
              [
                { key: 'first', icon: '⚔', label: section.firstImpression.label },
                { key: 'real', icon: '☀', label: section.realSelf.label },
              ] as const
            ).map((tab) => {
              const active = mode === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchMode(tab.key)}
                  className={`relative flex min-h-[36px] cursor-pointer items-center justify-center gap-1 rounded-[1px] px-1.5 py-1.5 text-center transition-colors ${
                    active ? 'text-[#FCFBF8]' : 'text-[#706B62] hover:text-[#1C1B19]'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="enfj-segment-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[1px]"
                      style={{
                        backgroundColor: tab.key === 'first' ? '#2F6B4F' : '#D48A27',
                      }}
                    />
                  )}
                  <span className="relative z-10 text-[10px]">{tab.icon}</span>
                  <span className="editorial-mono relative z-10 text-[9px] font-medium tracking-[0.03em]">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Upright Structured Outdoor-Zine Spec Card with Color Top Stripe */}
        <div className="relative z-10 flex min-h-0 flex-1 flex-col justify-center py-2.5">
          <div
            className="relative rounded-[2px] border border-[#1C1B19]/25 bg-[#FCFBF8] p-3.5 shadow-[0_8px_22px_rgba(28,27,25,0.08)]"
            style={{
              borderTopWidth: '4px',
              borderTopColor: isReal ? '#D48A27' : '#2F6B4F',
            }}
          >
            <div className="flex items-center justify-between gap-2 border-b border-[rgba(28,27,25,0.12)] pb-2">
              <span
                className="editorial-mono text-[8.5px] font-semibold"
                style={{ color: isReal ? '#D48A27' : '#2F6B4F' }}
              >
                {isReal ? '☀ 聚会小太阳模式' : '⚔ 尼康同门行动派'}
              </span>
              {!isReal ? (
                <img
                  src="./assets/friend2/nikon-logo.svg"
                  alt="Nikon 官方标志"
                  className="h-5 w-5 rounded-[1px] border border-[#1C1B19]/25"
                />
              ) : (
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((bar) => (
                    <span
                      key={bar}
                      className="block h-2 w-2 rounded-[1px]"
                      style={{
                        backgroundColor: '#D48A27',
                        opacity: 0.45 + bar * 0.13,
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`yaqi-${mode}`}
                initial={{ opacity: 0, x: isReal ? 10 : -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isReal ? -8 : 8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3"
              >
                <div className="flex items-start justify-between gap-3">
                  {/* Upright Clean Outdoor Field Badges */}
                  <div className="grid min-w-0 flex-1 grid-cols-1 gap-1.5">
                    {activeData.tags.map((tag, idx) => (
                      <motion.div
                        key={tag}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05, duration: 0.24 }}
                        className="flex items-center gap-2 rounded-[2px] border border-[rgba(28,27,25,0.14)] bg-[#FBF6EC] px-2.5 py-1.5"
                      >
                        <span
                          className="editorial-mono text-[8px] font-bold"
                          style={{ color: isReal ? '#D48A27' : '#2F6B4F' }}
                        >
                          {isReal ? `☀0${idx + 1}` : `⚔0${idx + 1}`}
                        </span>
                        <span className="truncate text-[11.5px] font-medium text-[#1C1B19]">
                          {tag}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Upright Sunlit Polaroid Frame with Spinning Mini Sun Badge */}
                  {activeData.image && (
                    <button
                      type="button"
                      onClick={() => switchMode(isReal ? 'first' : 'real')}
                      aria-label="点击切换双面能量照片"
                      className="relative w-[96px] shrink-0 cursor-pointer rounded-[2px] border-[1.5px] border-[#1C1B19] bg-[#FCFBF8] p-1 pb-2.5 shadow-[3px_3px_0px_rgba(212,138,39,0.45)]"
                    >
                      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E3DDD0]">
                        <DarkroomImage
                          src={activeData.image}
                          alt={activeData.label}
                          aspectLabel="4:5"
                          filenameHint={isReal ? 'profile-party.webp' : 'profile-nikon.webp'}
                          compact
                          hideTopMeta
                          className="h-full w-full"
                        />
                      </div>
                      <span
                        className="editorial-mono mt-1 block text-center text-[7px] font-medium"
                        style={{ color: isReal ? '#D48A27' : '#2F6B4F' }}
                      >
                        {isReal ? '☀ SUNSHINE' : '⚔ NIKON Z'}
                      </span>
                      <SunburstDoodle
                        spin
                        color={isReal ? '#D48A27' : '#2F6B4F'}
                        className="absolute -top-3 -right-3 h-7 w-7 rounded-full bg-[#FCFBF8]"
                      />
                    </button>
                  )}
                </div>

                {/* Quote with bold sunlit amber left accent */}
                <blockquote
                  className="mt-3 rounded-[2px] border-l-[3px] bg-[#FBF6EC]/90 py-1.5 pr-2 pl-2.5"
                  style={{ borderColor: isReal ? '#D48A27' : '#2F6B4F' }}
                >
                  <p className="editorial-body text-[12px] leading-[1.62] text-[#1C1B19]">
                    “{activeData.summary}”
                  </p>
                </blockquote>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Editorial Footnote */}
        <div className="relative z-10 shrink-0 border-t border-[rgba(28,27,25,0.16)] pt-2">
          <p className="editorial-mono text-[8.2px] leading-relaxed text-[#706B62]">
            {section.editorialNote}
          </p>
        </div>
      </div>
    );
  }

  /* ============================================================================
   * EDITION 1 · 刘嘉欣 (INFP 小蝴蝶 · 手账胶带拼贴反差版式)
   * ============================================================================ */
  return (
    <div className="bg-paper-ivory relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3.5 text-[#1C1B19]">
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute right-2 bottom-12 select-none text-[108px] leading-none font-semibold text-[#1C1B19]/[0.045] italic"
      >
        INFP
      </span>

      <div className="relative z-10 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <span className="editorial-mono text-[9px] text-[#706B62]">
            01 · CHARACTER SCRAPBOOK
          </span>
          <JiaxinLuckyTag
            label="谐音梗认证 · 刘嘉欣 = 加薪"
            variant="vermilion"
            className="rotate-[1.5deg]"
          />
        </div>

        <div className="relative mt-2 pr-8">
          <h2 className="editorial-title text-balance text-[18.5px] leading-[1.35] font-bold text-[#1C1B19]">
            {section.headline}
          </h2>
          <WavyUnderline
            color="#C83E2B"
            className="mt-0.5 h-2 w-28 opacity-85"
          />
          <ButterflyDoodle
            color="#1C1B19"
            className="pointer-events-none absolute -top-1 -right-1 h-9 w-10 rotate-[12deg] opacity-80"
          />
        </div>

        <p className="editorial-body mt-1 text-[11.5px] leading-[1.6] text-[#706B62]">
          {section.subhead}
        </p>
      </div>

      {/* Magazine Index Tab Switcher + Hand-drawn Arrow Hint */}
      <div className="relative z-10 mt-5 shrink-0 border-y border-[rgba(28,27,25,0.16)] bg-[#FCFBF8]/80">
        <div className="grid grid-cols-2" role="tablist" aria-label="双面反差切换">
          {(
            [
              { key: 'first', label: section.firstImpression.label },
              { key: 'real', label: section.realSelf.label },
            ] as const
          ).map((tab) => {
            const active = mode === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchMode(tab.key)}
                className={`relative flex min-h-[40px] cursor-pointer items-center justify-center px-1.5 py-2 text-center transition-colors ${
                  active
                    ? 'text-[#1C1B19]'
                    : 'text-[#706B62] hover:text-[#1C1B19]/80'
                }`}
              >
                <span className="editorial-mono text-[9.5px] font-medium tracking-[0.04em]">
                  [ {tab.label} ]
                </span>
                {tab.key === 'real' && !active && (
                  <span
                    aria-hidden="true"
                    className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[#C83E2B]"
                  />
                )}
                {active && (
                  <motion.div
                    layoutId="profile-tab-ink-friend1"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute right-2 bottom-0 left-2 h-[1.5px] bg-[#1C1B19]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {!isReal && (
          <div className="pointer-events-none absolute -top-5 right-4 flex items-center gap-0.5 text-[#C83E2B]">
            <span className="text-[9.5px] font-medium">点这看熟了之后</span>
            <CurvedArrow color="#C83E2B" className="h-5 w-7 rotate-[42deg]" />
          </div>
        )}
      </div>

      {/* Scrapbook Taped Dossier Card with Flipping Polaroid */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col justify-center py-2.5">
        <div
          className={`relative rounded-[2px] border border-[rgba(28,27,25,0.14)] bg-[#FCFBF8] p-3.5 shadow-[0_8px_24px_rgba(28,27,25,0.07)] transition-transform duration-300 ${
            isReal ? 'rotate-[0.5deg]' : '-rotate-[0.6deg]'
          }`}
        >
          <MaskingTape
            tone={isReal ? 'vermilion' : 'paper'}
            className="absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-[2deg]"
          />

          <div className="flex items-center justify-between border-b border-dashed border-[rgba(28,27,25,0.18)] pb-1.5">
            <span className="editorial-mono text-[8.5px] text-[#706B62]">
              {isReal ? 'MODE B · 熟了之后的真实样子' : 'MODE A · 刚认识那会儿的印象'}
            </span>
            <button
              type="button"
              onClick={() => switchMode(isReal ? 'first' : 'real')}
              className="editorial-mono cursor-pointer text-[9px] font-medium text-[#C83E2B] underline decoration-dashed underline-offset-4"
            >
              {isReal ? '切回初印象 ↺' : '看看熟了之后 →'}
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`jiaxin-${mode}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3"
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                  {activeData.tags.map((tag, idx) => {
                    const tilt = TAG_TILTS[idx % TAG_TILTS.length];
                    return (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0, y: 10, scale: 0.9, rotate: tilt * 2 }}
                        animate={{ opacity: 1, y: 0, scale: 1, rotate: tilt }}
                        transition={{
                          type: 'spring',
                          stiffness: 340,
                          damping: 20,
                          delay: idx * 0.05,
                        }}
                        className={`inline-flex items-center gap-1 rounded-[2px] border px-2 py-1 text-[11px] leading-none ${
                          isReal
                            ? 'border-[#1C1B19] bg-[#1C1B19] font-medium text-[#F6F2EA] shadow-[2px_2px_0px_#C83E2B]'
                            : 'border-[rgba(28,27,25,0.26)] bg-[#F6F2EA] text-[#1C1B19] shadow-[2px_2px_0px_rgba(28,27,25,0.08)]'
                        }`}
                      >
                        <span
                          className={`editorial-mono text-[7.5px] ${
                            isReal ? 'text-[#B5945B]' : 'text-[#C83E2B]'
                          }`}
                        >
                          {isReal ? `★0${idx + 1}` : `#0${idx + 1}`}
                        </span>
                        <span>{tag}</span>
                      </motion.span>
                    );
                  })}
                </div>

                {activeData.image && (
                  <motion.button
                    type="button"
                    onClick={() => switchMode(isReal ? 'first' : 'real')}
                    aria-label="点击照片切换双面视角"
                    initial={{ scale: 0.84, rotate: isReal ? -10 : 10, opacity: 0 }}
                    animate={{ scale: 1, rotate: isReal ? 3.5 : -3.5, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="relative w-[94px] shrink-0 cursor-pointer rounded-[2px] border border-[rgba(28,27,25,0.16)] bg-[#FCFBF8] p-1 pb-3 shadow-[0_8px_20px_rgba(28,27,25,0.11)]"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E3DDD0]">
                      <DarkroomImage
                        src={activeData.image}
                        alt={activeData.label}
                        aspectLabel="4:5"
                        filenameHint={isReal ? 'profile-real.webp' : 'profile-first.webp'}
                        compact
                        hideTopMeta
                        className="h-full w-full"
                      />

                      {!isReal && (
                        <>
                          {[0, 1, 2].map((p) => (
                            <motion.span
                              key={p}
                              aria-hidden="true"
                              animate={{
                                y: [-8, 95],
                                x: [0, p % 2 === 0 ? 12 : -10],
                                rotate: [0, 180],
                                opacity: [0, 0.85, 0],
                              }}
                              transition={{
                                duration: 3.4 + p * 0.7,
                                repeat: Infinity,
                                delay: p * 1.1,
                                ease: 'linear',
                              }}
                              style={{ left: `${22 + p * 26}%` }}
                              className="pointer-events-none absolute top-0 h-1.5 w-2 rounded-full bg-[#FBE5E9]"
                            />
                          ))}
                        </>
                      )}

                      {isReal && (
                        <motion.div
                          aria-hidden="true"
                          animate={{ x: ['-150%', '190%'] }}
                          transition={{
                            duration: 0.9,
                            repeat: Infinity,
                            repeatDelay: 2.1,
                            ease: 'easeInOut',
                          }}
                          className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-20"
                          style={{
                            background:
                              'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.68) 50%, transparent 100%)',
                          }}
                        />
                      )}
                    </div>

                    <span className="editorial-mono mt-1 block text-center text-[7px] text-[#706B62]">
                      {isReal ? 'ENERGY 200%' : 'CALM · 淡人'}
                    </span>

                    {isReal && (
                      <motion.span
                        initial={{ scale: 0, rotate: -18 }}
                        animate={{ scale: 1, rotate: -10 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 16, delay: 0.1 }}
                        className="pointer-events-none absolute -top-2.5 -left-3 rounded-[2px] border border-[#C83E2B] bg-[#C83E2B] px-1.5 py-0.5 text-[8.5px] font-bold text-[#FCFBF8] shadow-sm"
                      >
                        完全两副面孔
                      </motion.span>
                    )}
                  </motion.button>
                )}
              </div>

              <motion.blockquote
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.14, duration: 0.28 }}
                className={`mt-3 border-l-2 pl-2.5 ${
                  isReal ? 'border-[#C83E2B]' : 'border-[#706B62]/55'
                }`}
              >
                <p className="editorial-body text-[12.5px] leading-[1.65] text-[#1C1B19]">
                  “{activeData.summary}”
                </p>
              </motion.blockquote>
            </motion.div>
          </AnimatePresence>

          <SparkleCluster
            color={isReal ? '#C83E2B' : '#706B62'}
            className="pointer-events-none absolute right-2 bottom-1.5 h-5 w-5 opacity-60"
          />
        </div>

        <div className="relative mt-2.5 flex items-center gap-2 rounded-[2px] border border-dashed border-[#C83E2B]/48 bg-[#C83E2B]/[0.05] px-2.5 py-1.5 -rotate-[0.5deg]">
          <span className="editorial-mono shrink-0 rounded-[1px] bg-[#C83E2B] px-1.5 py-0.5 text-[8px] text-[#FCFBF8]">
            近况备注
          </span>
          <span className="text-[10.5px] leading-snug text-[#1C1B19]">
            这两年看你实习求职连轴转——明年一定顺顺利利拿到好 Offer，一路「加薪」。
          </span>
        </div>
      </div>

      <div className="relative z-10 shrink-0 border-t border-[rgba(28,27,25,0.14)] pt-2">
        <p className="editorial-mono text-[8.2px] leading-relaxed text-[#706B62]">
          {section.editorialNote}
        </p>
      </div>
    </div>
  );
}
