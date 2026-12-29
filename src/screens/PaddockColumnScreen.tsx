import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import type { FriendProfile } from '../types/profile';
import { DarkroomImage } from '../components/ui/DarkroomImage';
import { EditorialStamp } from '../components/ui/EditorialStamp';
import { MaskingTape, WavyUnderline } from '../components/ui/ZineDoodles';
import { playCardFlip, playStamp } from '../utils/sfx';

interface PaddockColumnScreenProps {
  profile: FriendProfile;
}

export function PaddockColumnScreen({ profile }: PaddockColumnScreenProps) {
  const paddock = profile.paddockColumn;
  const accentGold = profile.theme?.accentGold ?? '#D48A27';
  const [verified, setVerified] = useState(false);

  if (!paddock) return null;

  const handleVerify = () => {
    if (verified) return;
    playCardFlip();
    setVerified(true);
    window.setTimeout(() => {
      playStamp();
    }, 380);
  };

  return (
    <div className="bg-sunlit-cream relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3.5 text-[#1C1B19]">
      {/* Faint background issue watermark */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute right-2 bottom-10 select-none text-[104px] leading-none font-semibold text-[#1C1B19]/[0.04] italic"
      >
        VIP
      </span>

      {/* Top Section Masthead */}
      <div className="relative z-10 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <span className="editorial-mono text-[9px] text-[#706B62]">
            SPECIAL COLUMN · PADDOCK &amp; GATHERING
          </span>
          <span
            className="editorial-mono rounded-[2px] border px-1.5 py-0.5 text-[8px] font-medium"
            style={{
              borderColor: accentGold,
              color: accentGold,
              backgroundColor: 'rgba(212, 138, 39, 0.08)',
            }}
          >
            ALL ACCESS
          </span>
        </div>
      </div>

      {/* UPPER HALF: Vintage Bay Motorcycle Race Paddock VIP Pass */}
      <div className="relative z-10 my-2.5 flex min-h-0 flex-[1.25] flex-col justify-center">
        <div className="relative rounded-[2px] border border-[#1C1B19] bg-[#FCFBF8] shadow-[0_8px_24px_rgba(28,27,25,0.08)]">
          <MaskingTape
            tone="gold"
            className="absolute -top-2.5 left-6 z-20 h-4 w-16 -rotate-[6deg]"
          />

          {/* Top Race Checkered Header Strip */}
          <div className="flex items-center justify-between border-b border-[#1C1B19] bg-[#1C1B19] px-3 py-2 text-[#F6F2EA]">
            <div>
              <span className="editorial-mono block text-[9.5px] font-medium tracking-[0.14em] text-[#FCFBF8]">
                {paddock.passTitle}
              </span>
              <span
                className="editorial-mono block text-[7.5px]"
                style={{ color: accentGold }}
              >
                {paddock.passSubtitle}
              </span>
            </div>
            {/* Mini checkered race squares */}
            <div aria-hidden="true" className="grid grid-cols-4 gap-0.5">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((cell) => (
                <span
                  key={cell}
                  className={`block h-1.5 w-1.5 ${
                    (Math.floor(cell / 4) + (cell % 4)) % 2 === 0
                      ? 'bg-[#FCFBF8]'
                      : 'bg-[#D48A27]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Ticket Body + Perforated Right Tear Stub */}
          <div className="flex items-stretch">
            {/* Main Left Pass Area */}
            <div className="min-w-0 flex-1 p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <span className="editorial-title block text-[12.5px] leading-snug font-bold text-[#1C1B19]">
                    {paddock.passVenue}
                  </span>
                  <p className="editorial-body mt-1 text-[11px] leading-[1.55] text-[#1C1B19]/85">
                    {paddock.passCopy}
                  </p>
                </div>
                {/* Crisp Moto Race Action Postage Stamp Thumbnail */}
                <div className="w-[56px] shrink-0 overflow-hidden rounded-[2px] border border-[#1C1B19]/45 bg-[#E3DDD0] p-0.5 shadow-xs">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <DarkroomImage
                      src="./assets/friend2/chronicle-05.webp"
                      alt="海湾越野摩托赛内场"
                      aspectLabel="4:3"
                      filenameHint="chronicle-05.webp"
                      compact
                      hideTopMeta
                      className="h-full w-full"
                    />
                  </div>
                  <span className="editorial-mono mt-0.5 block text-center text-[6.5px] text-[#706B62]">
                    #19 KTM
                  </span>
                </div>
              </div>

              {/* Blank Autograph Box -> Animated SVG Racer Cursive Signature */}
              <div className="relative mt-2.5 rounded-[2px] border border-dashed border-[rgba(28,27,25,0.28)] bg-[#F6F2EA] px-2.5 py-2">
                <div className="flex items-center justify-between">
                  <span className="editorial-mono text-[7.5px] text-[#706B62]">
                    {paddock.racerSignLabel}
                  </span>
                  <span className="editorial-mono text-[7.5px] text-[#706B62]">
                    {verified ? 'SIGNED ✓' : 'AWAITING VERIFY'}
                  </span>
                </div>

                <div className="relative mt-1 flex h-11 items-center justify-center">
                  {verified ? (
                    <svg
                      viewBox="0 0 210 48"
                      fill="none"
                      className="h-full w-full"
                      aria-label="车手亲签笔迹"
                    >
                      {/* Dynamic racing-style expressive English signature */}
                      <motion.path
                        d="M14 35 C22 10, 34 6, 36 22 C37 32, 26 36, 42 26 C52 19, 58 10, 62 29 C65 38, 76 14, 86 22 C94 28, 86 35, 102 22 C112 14, 120 8, 124 26 C127 36, 138 16, 152 20 C166 24, 178 12, 192 14"
                        stroke="#1C1B19"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0, opacity: 0.4 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                      />
                      {/* Sharp italic underline flourish + race number #26 */}
                      <motion.path
                        d="M28 41 C78 36, 142 35, 196 30"
                        stroke="#C83E2B"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 0.55, duration: 0.38, ease: 'easeOut' }}
                      />
                    </svg>
                  ) : (
                    <span className="editorial-mono text-[8.5px] text-[#706B62]/60">
                      — 点击右侧核验，领取车手亲签 —
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Perforated Tear-Off Stub */}
            <motion.div
              animate={
                verified
                  ? { x: 4, rotate: 2.5 }
                  : { x: 0, rotate: 0 }
              }
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="relative flex w-[92px] shrink-0 flex-col items-center justify-between border-l border-dashed border-[#1C1B19]/35 bg-[#F6F2EA] p-2 text-center"
            >
              {/* Semicircle ticket punch notches */}
              <span
                aria-hidden="true"
                className="absolute -top-2 -left-[7px] h-3.5 w-3.5 rounded-full border-b border-[#1C1B19]/40 bg-[#F6F2EA]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-2 -left-[7px] h-3.5 w-3.5 rounded-full border-t border-[#1C1B19]/40 bg-[#F6F2EA]"
              />

              <span className="editorial-mono text-[7.5px] text-[#706B62]">
                {paddock.passDate}
              </span>

              <button
                type="button"
                onClick={handleVerify}
                disabled={verified}
                className={`flex min-h-[44px] w-full cursor-pointer flex-col items-center justify-center rounded-[2px] border px-1.5 py-1.5 text-center transition-all ${
                  verified
                    ? 'border-[#15803D] bg-[#15803D]/10 text-[#15803D]'
                    : 'border-[#1C1B19] bg-[#1C1B19] text-[#F6F2EA] shadow-[2px_2px_0px_#D48A27] active:translate-x-[1px] active:translate-y-[1px]'
                }`}
              >
                {verified ? (
                  <>
                    <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                    <span className="editorial-mono mt-0.5 text-[7.5px] font-medium">
                      已核验
                    </span>
                  </>
                ) : (
                  <span className="editorial-title text-[10px] leading-[1.35] font-semibold">
                    核验内场
                    <br />
                    VIP 特权
                  </span>
                )}
              </button>

              <span className="editorial-mono text-[7px] text-[#706B62]">
                NO. 002-VIP
              </span>
            </motion.div>
          </div>

          {/* Vermilion Stamp slammed after autograph completes */}
          <AnimatePresence>
            {verified && (
              <div className="pointer-events-none absolute right-24 -bottom-4 z-30">
                <EditorialStamp
                  title={paddock.stampTitle}
                  subtitle={paddock.stampSub}
                  rotate={-8}
                  size="sm"
                />
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Hairline Newspaper Column Divider */}
      <div className="relative z-10 my-1.5 border-t border-[#1C1B19]/25" />

      {/* LOWER HALF: Gathering Sugar Alert Newspaper Block */}
      <div className="relative z-10 shrink-0 rounded-[2px] border border-[rgba(28,27,25,0.2)] bg-[#FCFBF8] p-3.5 shadow-[0_6px_18px_rgba(28,27,25,0.05)]">
        <div className="flex items-center justify-between gap-2">
          <span className="editorial-mono text-[8.5px] font-medium text-[#C83E2B]">
            {paddock.gatheringTag}
          </span>
          <Sparkles className="h-3.5 w-3.5 text-[#D48A27]" strokeWidth={1.7} />
        </div>

        <div className="mt-1.5 flex items-center justify-between gap-2.5">
          <div className="min-w-0 flex-1">
            <div className="inline-block">
              <h3 className="editorial-title text-[14.5px] font-bold text-[#1C1B19]">
                {paddock.gatheringTitle}
              </h3>
              <WavyUnderline color="#C83E2B" className="h-1.5 w-full opacity-75" />
            </div>

            <p className="editorial-body mt-1 text-[11.5px] leading-[1.58] text-[#1C1B19]/88">
              “{paddock.gatheringCopy}”
            </p>
          </div>

          {/* Mini Press-Clipped Sweet Couple Snapshot (Yaqi + Orange-Jacket Pitang!) */}
          <div className="relative w-[92px] shrink-0 rotate-[1.5deg] rounded-[2px] border border-[#1C1B19]/25 bg-[#FCFBF8] p-1 pb-1.5 shadow-[0_4px_12px_rgba(28,27,25,0.09)]">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#E3DDD0]">
              <DarkroomImage
                src="./assets/friend2/paddock-couple.webp"
                alt="李雅琪与橙色衣服的皮糖同框"
                aspectLabel="4:3"
                filenameHint="paddock-couple.webp"
                compact
                hideTopMeta
                className="h-full w-full"
              />
            </div>
            <span className="editorial-mono mt-1 block text-center text-[6.8px] font-medium text-[#C83E2B]">
              雅琪 &amp; 皮糖 ★
            </span>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-dashed border-[rgba(28,27,25,0.16)] pt-1.5">
          <span className="editorial-mono text-[8px] text-[#706B62]">
            {paddock.gatheringFootnote}
          </span>
          <span className="editorial-mono text-[8px] text-[#C83E2B]">
            LIVE ★
          </span>
        </div>
      </div>
    </div>
  );
}
