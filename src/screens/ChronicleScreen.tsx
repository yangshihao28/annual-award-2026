import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { FriendProfile } from '../types/profile';
import { DarkroomImage } from '../components/ui/DarkroomImage';
import {
  ChronicleChapterDoodle,
  MaskingTape,
  WavyUnderline,
} from '../components/ui/ZineDoodles';
import { playShutter, playStamp } from '../utils/sfx';

interface ChronicleScreenProps {
  profile: FriendProfile;
}

const SPROCKET_SLOTS = Array.from({ length: 10 }, (_, i) => i);

export function ChronicleScreen({ profile }: ChronicleScreenProps) {
  const nodes = profile.chronicle;
  const accentGold = profile.theme?.accentGold ?? '#B5945B';
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [shutterKey, setShutterKey] = useState(0);

  useEffect(() => {
    setSelectedIdx(0);
  }, [profile.slug]);

  const activeNode = nodes[selectedIdx] ?? nodes[0];

  const handleSelect = (idx: number) => {
    if (idx === selectedIdx) return;
    setSelectedIdx(idx);
    setShutterKey((k) => k + 1);
    playShutter();
    if (nodes[idx]?.stampText) {
      window.setTimeout(() => playStamp(), 160);
    }
  };

  const stampParts = activeNode.stampText
    ? activeNode.stampText.split('·').map((s) => s.trim())
    : null;

  const isFiveNodes = nodes.length >= 5;
  const isEnfj = profile.slug === 'friend2';

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3.5 text-[#1C1B19] ${
        isEnfj ? 'bg-sunlit-cream' : 'bg-paper-ivory'
      }`}
    >
      {/* Faint background route number */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute right-2 bottom-16 select-none text-[108px] leading-none font-semibold text-[#1C1B19]/[0.04] italic"
      >
        0{selectedIdx + 1}
      </span>

      {/* Upper Frame: Tilted Taped Print Mount (friend1) vs Upright Outdoor Slide Frame (friend2) */}
      <div className="relative z-10 shrink-0 pt-1">
        <div
          className={`relative rounded-[2px] bg-[#FCFBF8] px-2 pt-2 pb-2 text-[#1C1B19] ${
            isEnfj
              ? 'border-[1.5px] border-[#2F6B4F]/55 shadow-[4px_4px_0px_rgba(212,138,39,0.28)]'
              : '-rotate-[0.9deg] border border-[rgba(28,27,25,0.16)] shadow-[0_10px_28px_rgba(28,27,25,0.09)]'
          }`}
        >
          {!isEnfj && (
            <>
              <MaskingTape
                tone="paper"
                className="absolute -top-2.5 -left-3 z-20 h-5 w-16 -rotate-[16deg]"
              />
              <MaskingTape
                tone="vermilion"
                className="absolute -right-3 -bottom-2 z-10 h-4 w-14 -rotate-[14deg]"
              />
            </>
          )}

          {/* Top subtle film perforation (friend1) or outdoor field-log header (friend2) */}
          <div
            aria-hidden="true"
            className="mb-1.5 flex items-center justify-between px-0.5"
          >
            {isEnfj ? (
              <div className="flex items-center gap-1.5">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#2F6B4F]" />
                <span className="editorial-mono text-[8px] font-medium text-[#2F6B4F]">
                  ☀ FIELD LOG · 0{selectedIdx + 1}/0{nodes.length}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                {SPROCKET_SLOTS.map((slot) => (
                  <span
                    key={slot}
                    className="block h-[4.5px] w-[7px] rounded-[1px] border border-[rgba(28,27,25,0.18)] bg-[#EAE4D9]"
                  />
                ))}
              </div>
            )}
            <span
              className="editorial-mono text-[8px] font-medium"
              style={{ color: accentGold }}
            >
              {activeNode.exif}
            </span>
          </div>

          {/* 4:3 Photo Frame + 120ms Crisp Shutter Flash + Subtle Projector Settle */}
          <div className="relative aspect-[4/3] max-h-[33dvh] w-full overflow-hidden border border-[rgba(28,27,25,0.1)] bg-[#E3DDD0]">
            <motion.div
              key={activeNode.id}
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full"
            >
              <DarkroomImage
                src={activeNode.image}
                alt={activeNode.title}
                aspectLabel="4:3"
                filenameHint={`chronicle-${String(selectedIdx + 1).padStart(2, '0')}.webp`}
                className="h-full w-full"
              />
            </motion.div>

            {/* Playful waving speech tag on Friend 1 Yunnan 老鼠干 */}
            <AnimatePresence>
              {activeNode.id === 'yunnan' && (
                <motion.div
                  key="laoshugan-wave-tag"
                  initial={{ opacity: 0, scale: 0.7, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 18, delay: 0.14 }}
                  className="pointer-events-none absolute top-3 right-3 z-20"
                >
                  <motion.span
                    animate={{ rotate: [-3, 4, -3] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="inline-block rounded-[2px] border border-[#1C1B19] bg-[#FCFBF8]/95 px-2 py-0.5 text-[9.5px] font-medium text-[#1C1B19] shadow-[2px_2px_0px_#C83E2B]"
                  >
                    云南打卡中! 老鼠干已上线 〰
                  </motion.span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Crisp 120ms Shutter Flash */}
            <AnimatePresence>
              {shutterKey > 0 && (
                <motion.div
                  key={shutterKey}
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.9, 0] }}
                  transition={{ duration: 0.12, times: [0, 0.45, 1] }}
                  className="pointer-events-none absolute inset-0 z-10 bg-[#1C1B19]"
                />
              )}
            </AnimatePresence>
          </div>

          {/* Bottom film edge markings */}
          <div
            aria-hidden="true"
            className="mt-1.5 flex items-center justify-between px-0.5"
          >
            <span className="editorial-mono text-[8px] text-[#706B62]">
              FRAME {String(selectedIdx + 1).padStart(2, '0')}A / 0{nodes.length}
            </span>
            <span className="editorial-mono text-[8px] text-[#706B62]">
              {profile.slug === 'friend2'
                ? 'NIKON Z · YAQI LOG'
                : 'PORTRA 400 · JIAXIN LOG'}
            </span>
          </div>
        </div>

        {/* Perforated Vintage Ticket / Stamp Badge when activeNode has stampText */}
        <AnimatePresence>
          {stampParts && (
            <motion.div
              key={`ticket-${activeNode.id}`}
              initial={{ scale: 2.1, opacity: 0, rotate: -19 }}
              animate={{ scale: 1, opacity: 1, rotate: -8 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              className="pointer-events-none absolute right-1 -bottom-5 z-30 select-none"
            >
              <div className="relative flex items-center rounded-[2px] border-[1.5px] border-[#C83E2B] bg-[#FCFBF8] px-2.5 py-1.5 text-[#C83E2B] shadow-[0_6px_16px_rgba(28,27,25,0.14)]">
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -left-[5px] h-2.5 w-2.5 -translate-y-1/2 rounded-full border-r border-[#C83E2B] bg-[#F6F2EA]"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -right-[5px] h-2.5 w-2.5 -translate-y-1/2 rounded-full border-l border-[#C83E2B] bg-[#F6F2EA]"
                />
                <div className="pr-2 text-left">
                  <span className="editorial-title block text-[11px] leading-tight font-bold">
                    {stampParts[0]}
                  </span>
                  <span className="editorial-mono mt-0.5 block text-[7.5px] text-[#C83E2B]/85">
                    {stampParts[1] ?? '长期有效'}
                  </span>
                </div>
                <div className="border-l border-dashed border-[#C83E2B]/55 pl-2 text-center">
                  <span className="editorial-mono block text-[7.5px] font-bold">
                    VIP
                  </span>
                  <span className="editorial-mono block text-[7px]">2027</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Middle Year + Bespoke Chapter Sketch + Story Section */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col justify-center py-2.5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-end justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-[28px] leading-none font-semibold tracking-[0.03em] text-[#1C1B19] italic">
                    {activeNode.dateCode}
                  </span>
                  <span className="editorial-mono rounded-[2px] border border-[rgba(28,27,25,0.22)] bg-[#FCFBF8] px-1.5 py-0.5 text-[8px] text-[#706B62]">
                    {activeNode.tag}
                  </span>
                </div>

                <div className="mt-1.5 inline-block">
                  <h3 className="editorial-title text-[16.5px] font-bold text-[#1C1B19]">
                    {activeNode.title}
                  </h3>
                  <WavyUnderline
                    color={profile.slug === 'friend2' ? accentGold : '#C83E2B'}
                    className="h-2 w-full opacity-80"
                  />
                </div>
              </div>

              <ChronicleChapterDoodle
                nodeId={activeNode.id}
                color="#1C1B19"
                className="h-11 w-14 shrink-0 opacity-85"
              />
            </div>

            <p className="editorial-body mt-2 text-[12.5px] leading-[1.7] text-[#1C1B19]/88">
              {activeNode.story}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lower Timeline Capsule Tabs (Adapts cleanly to 4 or 5 nodes!) */}
      <div className="relative z-10 shrink-0 border-t border-dashed border-[rgba(28,27,25,0.18)] pt-2.5">
        <div
          className={isFiveNodes ? 'grid grid-cols-5 gap-1' : 'grid grid-cols-4 gap-1.5'}
          role="tablist"
          aria-label="编年史时间节点"
        >
          {nodes.map((node, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelect(idx)}
                style={
                  active
                    ? {
                        boxShadow: `2px 2px 0px ${profile.slug === 'friend2' ? accentGold : '#C83E2B'}`,
                      }
                    : undefined
                }
                className={`relative flex min-h-[48px] cursor-pointer flex-col justify-between rounded-[2px] border px-1.5 py-1.5 text-left transition-all ${
                  active
                    ? 'border-[#1C1B19] bg-[#1C1B19] text-[#F6F2EA]'
                    : 'border-[rgba(28,27,25,0.18)] bg-[#FCFBF8] text-[#1C1B19] hover:border-[#1C1B19]/50'
                }`}
              >
                <span
                  className="editorial-mono block truncate text-[7.2px] leading-tight tracking-[0.03em]"
                  style={{ color: active ? accentGold : '#706B62' }}
                >
                  {node.dateCode}
                </span>
                <span
                  className={`mt-1 block truncate leading-none font-medium ${
                    isFiveNodes ? 'text-[10px]' : 'text-[11px]'
                  }`}
                >
                  {node.title}
                </span>
                {node.stampText && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#C83E2B]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
