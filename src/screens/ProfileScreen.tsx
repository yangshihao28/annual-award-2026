import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { FriendProfile } from '../types/profile';
import { DarkroomImage } from '../components/ui/DarkroomImage';
import {
  ButterflyDoodle,
  CurvedArrow,
  JiaxinLuckyTag,
  MaskingTape,
  SparkleCluster,
  WavyUnderline,
} from '../components/ui/ZineDoodles';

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

  return (
    <div className="bg-archival-dots relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3.5 text-[#161614]">
      {/* Giant ghost editorial typography in background */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute right-2 bottom-12 select-none text-[108px] leading-none font-semibold text-[#161614]/[0.045] italic"
      >
        INFP
      </span>

      {/* Asymmetric Section Masthead */}
      <div className="relative z-10 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <span className="editorial-mono text-[9px] text-[#6E6A62]">
            01 · CHARACTER SCRAPBOOK
          </span>
          <JiaxinLuckyTag
            label={isJiaxin ? '谐音梗认证 · 刘嘉欣 = 加薪' : 'EDITORIAL DOSSIER'}
            variant="vermilion"
            className="rotate-[1.5deg]"
          />
        </div>

        <div className="relative mt-2 pr-8">
          <h2 className="editorial-title text-balance text-[18.5px] leading-[1.35] font-bold text-[#161614]">
            {section.headline}
          </h2>
          <WavyUnderline
            color="#CC3A28"
            className="mt-0.5 h-2 w-28 opacity-85"
          />
          <ButterflyDoodle
            color="#161614"
            className="pointer-events-none absolute -top-1 -right-1 h-9 w-10 rotate-[12deg] opacity-75"
          />
        </div>

        <p className="editorial-body mt-1 text-[11.5px] leading-[1.6] text-[#6E6A62]">
          {section.subhead}
        </p>
      </div>

      {/* Magazine Index Tab Switcher + Hand-drawn Arrow Hint */}
      <div className="relative z-10 mt-5 shrink-0 border-y border-[rgba(22,22,20,0.18)] bg-[#F3EFE6]/85">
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
                onClick={() => setMode(tab.key)}
                className={`relative flex min-h-[40px] cursor-pointer items-center justify-center px-1.5 py-2 text-center transition-colors ${
                  active
                    ? 'text-[#161614]'
                    : 'text-[#6E6A62] hover:text-[#161614]/80'
                }`}
              >
                <span className="editorial-mono text-[9.5px] font-medium tracking-[0.04em]">
                  [ {tab.label} ]
                </span>
                {tab.key === 'real' && !active && (
                  <span
                    aria-hidden="true"
                    className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[#CC3A28]"
                  />
                )}
                {active && (
                  <motion.div
                    layoutId="profile-tab-ink"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute right-2 bottom-0 left-2 h-[1.5px] bg-[#161614]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {!isReal && (
          <div className="pointer-events-none absolute -top-5 right-4 flex items-center gap-0.5 text-[#CC3A28]">
            <span className="text-[9.5px] font-medium">点这看高能反差!</span>
            <CurvedArrow color="#CC3A28" className="h-5 w-7 rotate-[42deg]" />
          </div>
        )}
      </div>

      {/* Scrapbook Taped Dossier Card with Interactive Contrast Polaroid */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col justify-center py-2.5">
        <div
          className={`relative rounded-[2px] border border-[#161614]/25 bg-[#F7F3EA] p-3.5 shadow-[4px_4px_0px_rgba(22,22,20,0.08)] transition-transform duration-300 ${
            isReal ? 'rotate-[0.5deg]' : '-rotate-[0.6deg]'
          }`}
        >
          <MaskingTape
            tone={isReal ? 'vermilion' : 'paper'}
            className="absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-[2deg]"
          />

          <div className="flex items-center justify-between border-b border-dashed border-[rgba(22,22,20,0.2)] pb-1.5">
            <span className="editorial-mono text-[8.5px] text-[#6E6A62]">
              {isReal ? 'MODE B · 熟了之后的浓人真相' : 'MODE A · 我对你的淡人滤镜'}
            </span>
            <button
              type="button"
              onClick={() => setMode(isReal ? 'first' : 'real')}
              className="editorial-mono cursor-pointer text-[9px] font-medium text-[#CC3A28] underline decoration-dashed underline-offset-4"
            >
              {isReal ? '切回淡人 ↺' : '切换浓人模式 →'}
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3"
            >
              {/* Asymmetric 2-part row: Tilted Sticker Tags + Flipping Taped Polaroid */}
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
                            ? 'border-[#161614] bg-[#161614] font-medium text-[#F3EFE6] shadow-[2px_2px_0px_#CC3A28]'
                            : 'border-[rgba(22,22,20,0.34)] bg-[#F3EFE6] text-[#161614] shadow-[2px_2px_0px_rgba(22,22,20,0.12)]'
                        }`}
                      >
                        <span
                          className={`editorial-mono text-[7.5px] ${
                            isReal ? 'text-[#C4A472]' : 'text-[#CC3A28]'
                          }`}
                        >
                          {isReal ? `★0${idx + 1}` : `#0${idx + 1}`}
                        </span>
                        <span>{tag}</span>
                      </motion.span>
                    );
                  })}
                </div>

                {/* Contrast Taped Polaroid Photo (Clicks to toggle mode too!) */}
                {activeData.image && (
                  <motion.button
                    type="button"
                    onClick={() => setMode(isReal ? 'first' : 'real')}
                    aria-label="点击照片切换初印象与真相"
                    initial={{ scale: 0.84, rotate: isReal ? -10 : 10, opacity: 0 }}
                    animate={{ scale: 1, rotate: isReal ? 3.5 : -3.5, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="relative w-[96px] shrink-0 cursor-pointer rounded-[2px] border border-[#161614]/25 bg-[#FBF8F1] p-1 pb-3 shadow-[3px_4px_12px_rgba(22,22,20,0.18)]"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#161614]">
                      <DarkroomImage
                        src={activeData.image}
                        alt={isReal ? '熟人眼中的刘嘉欣' : '初印象里的刘嘉欣'}
                        aspectLabel="4:5"
                        filenameHint={isReal ? 'profile-real.webp' : 'profile-first.webp'}
                        compact
                        hideTopMeta
                        className="h-full w-full"
                      />

                      {/* Tab 01: gentle drifting cherry blossom petals */}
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

                      {/* Tab 02: anime-style metallic glint sweeping across mirror sunglasses! */}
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

                    <span className="editorial-mono mt-1 block text-center text-[7px] text-[#6E6A62]">
                      {isReal ? 'ENERGY 200%' : 'CALM · 淡人'}
                    </span>

                    {/* Comic burst badge when switched to Real Self */}
                    {isReal && (
                      <motion.span
                        initial={{ scale: 0, rotate: -18 }}
                        animate={{ scale: 1, rotate: -10 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 16, delay: 0.1 }}
                        className="pointer-events-none absolute -top-2.5 -left-3 rounded-[2px] border border-[#CC3A28] bg-[#CC3A28] px-1.5 py-0.5 text-[8.5px] font-bold text-[#F3EFE6] shadow-sm"
                      >
                        反差拉满!!
                      </motion.span>
                    )}
                  </motion.button>
                )}
              </div>

              {/* Editorial Pull-Quote */}
              <motion.blockquote
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.14, duration: 0.28 }}
                className={`mt-3 border-l-2 pl-2.5 ${
                  isReal ? 'border-[#CC3A28]' : 'border-[#6E6A62]/60'
                }`}
              >
                <p className="editorial-body text-[12.5px] leading-[1.65] text-[#161614]">
                  “{activeData.summary}”
                </p>
              </motion.blockquote>
            </motion.div>
          </AnimatePresence>

          <SparkleCluster
            color={isReal ? '#CC3A28' : '#6E6A62'}
            className="pointer-events-none absolute right-2 bottom-1.5 h-5 w-5 opacity-60"
          />
        </div>

        {/* Pinned grad-school internship/job-hunt sticky note */}
        {isJiaxin && (
          <div className="relative mt-2.5 flex items-center gap-2 rounded-[2px] border border-dashed border-[#CC3A28]/55 bg-[#CC3A28]/[0.05] px-2.5 py-1.5 -rotate-[0.5deg]">
            <span className="editorial-mono shrink-0 rounded-[1px] bg-[#CC3A28] px-1.5 py-0.5 text-[8px] text-[#F3EFE6]">
              研途实况
            </span>
            <span className="text-[10.5px] leading-snug text-[#161614]">
              看着你一路在实习和求职副本狂奔——祝你 2027 稳拿神仙 Offer 狂「加薪」，水逆退散！
            </span>
          </div>
        )}
      </div>

      {/* Bottom Editorial Footnote */}
      <div className="relative z-10 shrink-0 border-t border-[rgba(22,22,20,0.16)] pt-2">
        <p className="editorial-mono text-[8.2px] leading-relaxed text-[#6E6A62]">
          {section.editorialNote}
        </p>
      </div>
    </div>
  );
}
