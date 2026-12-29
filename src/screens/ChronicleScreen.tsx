import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { FriendProfile } from '../types/profile';
import { DarkroomImage } from '../components/ui/DarkroomImage';
import {
  ChronicleChapterDoodle,
  MaskingTape,
  WavyUnderline,
} from '../components/ui/ZineDoodles';

interface ChronicleScreenProps {
  profile: FriendProfile;
}

const SPROCKET_SLOTS = Array.from({ length: 10 }, (_, i) => i);

export function ChronicleScreen({ profile }: ChronicleScreenProps) {
  const nodes = profile.chronicle;
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [shutterKey, setShutterKey] = useState(0);

  const activeNode = nodes[selectedIdx] ?? nodes[0];

  const handleSelect = (idx: number) => {
    if (idx === selectedIdx) return;
    setSelectedIdx(idx);
    setShutterKey((k) => k + 1);
  };

  const stampParts = activeNode.stampText
    ? activeNode.stampText.split('·').map((s) => s.trim())
    : null;

  return (
    <div className="bg-archival-dots relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3.5 text-[#161614]">
      {/* Faint background route number */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute right-2 bottom-16 select-none text-[108px] leading-none font-semibold text-[#161614]/[0.045] italic"
      >
        0{selectedIdx + 1}
      </span>

      {/* Upper Taped & Slightly Cocked 4:3 Filmstrip Frame */}
      <div className="relative z-10 shrink-0 pt-1">
        <div className="relative -rotate-[1deg] rounded-[2px] bg-[#161614] px-2 pt-2 pb-2 text-[#EDE9E0] shadow-[6px_7px_0px_rgba(22,22,20,0.14)]">
          {/* Archival masking tape strips */}
          <MaskingTape
            tone="paper"
            className="absolute -top-2.5 -left-3 z-20 h-5 w-16 -rotate-[16deg]"
          />
          <MaskingTape
            tone="vermilion"
            className="absolute -right-3 -bottom-2 z-10 h-4 w-14 -rotate-[14deg]"
          />

          {/* Top film sprocket row */}
          <div
            aria-hidden="true"
            className="mb-1.5 flex items-center justify-between px-0.5"
          >
            <div className="flex items-center gap-1.5">
              {SPROCKET_SLOTS.map((slot) => (
                <span
                  key={slot}
                  className="block h-[5px] w-[7px] rounded-[1px] bg-[#F3EFE6]/18"
                />
              ))}
            </div>
            <span className="editorial-mono text-[8px] text-[#C4A472]/90">
              {activeNode.exif}
            </span>
          </div>

          {/* 4:3 Photo Frame + 120ms Shutter Flash + Subtle Projector Settle Zoom */}
          <div className="relative aspect-[4/3] max-h-[33dvh] w-full overflow-hidden bg-[#0E0E0D]">
            <motion.div
              key={activeNode.id}
              initial={{ scale: 1.06 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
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

            {/* Playful waving speech tag when viewing the Yunnan 老鼠干 avatar! */}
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
                    className="inline-block rounded-[2px] border border-[#161614] bg-[#F7F3EA]/95 px-2 py-0.5 text-[9.5px] font-medium text-[#161614] shadow-[2px_2px_0px_#CC3A28]"
                  >
                    云南打卡中! 老鼠干已上线 〰
                  </motion.span>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {shutterKey > 0 && (
                <motion.div
                  key={shutterKey}
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.96, 0] }}
                  transition={{ duration: 0.12, times: [0, 0.45, 1] }}
                  className="pointer-events-none absolute inset-0 z-10 bg-[#050504]"
                />
              )}
            </AnimatePresence>
          </div>

          {/* Bottom film edge markings */}
          <div
            aria-hidden="true"
            className="mt-1.5 flex items-center justify-between px-0.5"
          >
            <span className="editorial-mono text-[8px] text-[#8E897F]">
              FRAME {String(selectedIdx + 1).padStart(2, '0')}A / 04
            </span>
            <span className="editorial-mono text-[8px] text-[#8E897F]">
              KODAK 400TX · JIAXIN LOG
            </span>
          </div>
        </div>

        {/* Node 03: Perforated Vintage Yunnan Raincheck Ticket Stamp */}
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
              <div className="relative flex items-center rounded-[2px] border-[1.5px] border-[#CC3A28] bg-[#F7F3EA] px-2.5 py-1.5 text-[#CC3A28] shadow-[3px_4px_12px_rgba(22,22,20,0.22)]">
                {/* Ticket notches */}
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -left-[5px] h-2.5 w-2.5 -translate-y-1/2 rounded-full border-r border-[#CC3A28] bg-[#F3EFE6]"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -right-[5px] h-2.5 w-2.5 -translate-y-1/2 rounded-full border-l border-[#CC3A28] bg-[#F3EFE6]"
                />
                <div className="pr-2 text-left">
                  <span className="editorial-title block text-[11.5px] leading-tight font-bold">
                    {stampParts[0]}
                  </span>
                  <span className="editorial-mono mt-0.5 block text-[7.5px] text-[#CC3A28]/85">
                    {profile.slug === 'friend1' ? '专属补票 · 下次本人亲赴' : '持票人：VIP'} ·{' '}
                    {stampParts[1] ?? '长期有效'}
                  </span>
                </div>
                <div className="border-l border-dashed border-[#CC3A28]/60 pl-2 text-center">
                  <span className="editorial-mono block text-[8px] font-bold">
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
                  <span className="font-display text-[28px] leading-none font-semibold tracking-[0.03em] text-[#161614] italic">
                    {activeNode.dateCode}
                  </span>
                  <span className="editorial-mono rounded-[2px] border border-[rgba(22,22,20,0.28)] bg-[#F3EFE6] px-1.5 py-0.5 text-[8.5px] text-[#6E6A62]">
                    {activeNode.tag}
                  </span>
                </div>

                <div className="mt-1.5 inline-block">
                  <h3 className="editorial-title text-[17px] font-bold text-[#161614]">
                    {activeNode.title}
                  </h3>
                  <WavyUnderline color="#CC3A28" className="h-2 w-full opacity-80" />
                </div>
              </div>

              {/* Custom hand-drawn chapter sketch */}
              <ChronicleChapterDoodle
                nodeId={activeNode.id}
                color="#161614"
                className="h-11 w-14 shrink-0 opacity-85"
              />
            </div>

            <p className="editorial-body mt-2 text-[12.5px] leading-[1.72] text-[#161614]/88">
              {activeNode.story}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lower 4 Monospace Timeline Capsule Tabs */}
      <div className="relative z-10 shrink-0 border-t border-dashed border-[rgba(22,22,20,0.2)] pt-2.5">
        <div
          className="grid grid-cols-4 gap-1.5"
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
                className={`relative flex min-h-[48px] cursor-pointer flex-col justify-between rounded-[2px] border px-1.5 py-1.5 text-left transition-all ${
                  active
                    ? 'border-[#161614] bg-[#161614] text-[#F3EFE6] shadow-[2px_2px_0px_#CC3A28]'
                    : 'border-[rgba(22,22,20,0.22)] bg-[#F7F3EA] text-[#161614] hover:border-[#161614]/55'
                }`}
              >
                <span
                  className={`editorial-mono block truncate text-[7.8px] leading-tight tracking-[0.04em] ${
                    active ? 'text-[#C4A472]' : 'text-[#6E6A62]'
                  }`}
                >
                  {node.dateCode}
                </span>
                <span className="mt-1 block truncate text-[11px] leading-none font-medium">
                  {node.title}
                </span>
                {node.stampText && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#CC3A28]"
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
