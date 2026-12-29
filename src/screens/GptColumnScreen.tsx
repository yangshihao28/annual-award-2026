import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { FriendProfile } from '../types/profile';
import { EditorialStamp } from '../components/ui/EditorialStamp';
import { DarkroomImage } from '../components/ui/DarkroomImage';
import { RetroBotDoodle, WavyUnderline } from '../components/ui/ZineDoodles';

interface GptColumnScreenProps {
  profile: FriendProfile;
}

const BINDER_HOLES = [0, 1, 2, 3, 4, 5];

export function GptColumnScreen({ profile }: GptColumnScreenProps) {
  const { gptColumn } = profile;
  const messages = gptColumn.messages;

  const [visibleCount, setVisibleCount] = useState(0);
  const [showStamp, setShowStamp] = useState(false);
  const [replaySeed, setReplaySeed] = useState(0);

  useEffect(() => {
    setVisibleCount(0);
    setShowStamp(false);

    const timers: number[] = [];

    messages.forEach((_, idx) => {
      const delay = 420 + idx * 650;
      const t = window.setTimeout(() => {
        setVisibleCount(idx + 1);
      }, delay);
      timers.push(t);
    });

    const stampDelay = 420 + (messages.length - 1) * 650 + 300;
    const stampTimer = window.setTimeout(() => {
      setShowStamp(true);
    }, stampDelay);
    timers.push(stampTimer);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [messages, replaySeed]);

  const isStreaming = visibleCount < messages.length;

  return (
    <div className="bg-archival-dots relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3.5 text-[#161614]">
      {/* Faint oversized background typography */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute -right-2 bottom-10 select-none text-[104px] leading-none font-semibold text-[#161614]/[0.045] italic"
      >
        Q&amp;A
      </span>

      {/* Column Masthead */}
      <div className="relative z-10 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <span className="editorial-mono text-[9px] text-[#6E6A62]">
            ANNUAL Q&amp;A COLUMN · TECH SUPPORT DESK
          </span>
          <span className="editorial-mono -rotate-2 rounded-[2px] border border-[#CC3A28] bg-[#CC3A28]/10 px-1.5 py-0.5 text-[8px] text-[#CC3A28]">
            {profile.slug === 'friend1' ? '已盘到包浆 · 改简历/面试' : 'TOP 01 LOG'}
          </span>
        </div>

        <h2 className="editorial-title mt-1.5 pr-12 text-[19.5px] leading-[1.35] font-bold text-[#161614]">
          {gptColumn.columnTitle}
        </h2>
        <WavyUnderline color="#CC3A28" className="mt-0.5 h-2 w-24 opacity-80" />
      </div>

      {/* Spiral-Notebook / Print Dialogue Terminal + Peeking Retro Bot */}
      <div className="relative z-10 my-3 flex min-h-0 flex-1 flex-col">
        {/* Cute hand-drawn retro-bot peeking above the right edge */}
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-8 right-2 z-20 flex items-end gap-1"
        >
          {profile.slug === 'friend1' && (
            <span className="mb-3 -rotate-3 rounded-[2px] border border-[#161614] bg-[#F3EFE6] px-1.5 py-0.5 text-[8px] font-medium text-[#161614] shadow-[1.5px_1.5px_0px_#CC3A28]">
              赛博外挂 24h
            </span>
          )}
          <RetroBotDoodle className="h-11 w-14" />
        </motion.div>

        <div className="relative flex min-h-0 flex-1 flex-col rounded-[2px] border border-[#161614] bg-[#F7F3EA] shadow-[5px_5px_0px_rgba(22,22,20,0.14)]">
          {/* Terminal Top Bar */}
          <div className="flex shrink-0 items-center justify-between border-b border-[#161614] bg-[#161614] px-3 py-1.5 text-[#F3EFE6]">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  isStreaming ? 'bg-[#CC3A28]' : 'bg-[#C4A472]'
                }`}
              />
              <span className="editorial-mono text-[8.5px] tracking-[0.1em]">
                LIU JIAXIN · AI HELPDESK LOG
              </span>
            </div>

            <button
              type="button"
              onClick={() => setReplaySeed((s) => s + 1)}
              aria-label="重播对话记录"
              className="editorial-mono flex min-h-[26px] cursor-pointer items-center gap-1 rounded-[1px] border border-[#EDE9E0]/30 px-2 py-0.5 text-[8.5px] text-[#EDE9E0] transition-colors hover:bg-[#EDE9E0] hover:text-[#161614]"
            >
              <RotateCcw className="h-2.5 w-2.5" strokeWidth={1.8} />
              <span>重播</span>
            </button>
          </div>

          {/* Notebook left punch-holes + Message Stream */}
          <div className="flex min-h-0 flex-1 overflow-hidden">
            <aside
              aria-hidden="true"
              className="flex w-5 shrink-0 flex-col items-center justify-around border-r border-dashed border-[rgba(22,22,20,0.16)] bg-[#EFEAE0] py-3"
            >
              {BINDER_HOLES.map((h) => (
                <span
                  key={h}
                  className="block h-2 w-2 rounded-full border border-[rgba(22,22,20,0.28)] bg-[#F3EFE6]"
                />
              ))}
            </aside>

            <div className="no-scrollbar flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain px-3 py-3 pb-12">
              {messages.slice(0, visibleCount).map((msg, idx) => {
                const isEditor = msg.sender === 'editor';
                return (
                  <motion.div
                    key={`${replaySeed}-${msg.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex flex-col ${
                      isEditor ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[94%] rounded-[2px] border px-2.5 py-2 ${
                        isEditor
                          ? 'border-[#161614] bg-[#161614] text-[#F3EFE6] shadow-[2px_2px_0px_#C4A472]'
                          : `border-[rgba(22,22,20,0.3)] bg-[#F3EFE6] text-[#161614] ${
                              idx % 2 === 0 ? '-rotate-[0.4deg]' : 'rotate-[0.4deg]'
                            }`
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        {!isEditor && gptColumn.avatarImage && (
                          <div className="h-4 w-4 shrink-0 overflow-hidden rounded-[2px] border border-[#161614]/35">
                            <DarkroomImage
                              src={gptColumn.avatarImage}
                              alt="刘嘉欣头像"
                              aspectLabel="1:1"
                              filenameHint="avatar-gpt.webp"
                              compact
                              hideTopMeta
                              className="h-full w-full"
                            />
                          </div>
                        )}
                        <span
                          className={`editorial-mono block text-[8px] ${
                            isEditor ? 'text-[#C4A472]' : 'text-[#6E6A62]'
                          }`}
                        >
                          {isEditor
                            ? '[我的回执 · 终身售后]'
                            : `[你 · ${msg.time}]`}
                        </span>
                      </div>
                      <p className="mt-1 text-[12px] leading-[1.6]">
                        “{msg.text}”
                      </p>
                    </div>
                  </motion.div>
                );
              })}

              {/* Typing Indicator */}
              {isStreaming && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2 pt-1"
                >
                  <span className="editorial-mono text-[8.5px] text-[#6E6A62]">
                    INCOMING QUERY
                  </span>
                  <span className="flex items-center gap-1">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        className="block h-1 w-1 bg-[#CC3A28]"
                        animate={{ opacity: [0.2, 1, 0.2] }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: dot * 0.16,
                        }}
                      />
                    ))}
                  </span>
                </motion.div>
              )}
            </div>
          </div>

          {/* Bottom-Right Vermilion Stamp */}
          <AnimatePresence>
            {showStamp && (
              <div className="pointer-events-none absolute right-2.5 bottom-2.5 z-20">
                <EditorialStamp
                  key={`gpt-stamp-${replaySeed}`}
                  title={gptColumn.stampTitle}
                  subtitle={gptColumn.stampSub}
                  rotate={-9}
                  size="md"
                  className="!bg-[#F7F3EA]/95"
                />
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Footnote */}
      <div className="relative z-10 flex shrink-0 items-center justify-between border-t border-dashed border-[rgba(22,22,20,0.2)] pt-2">
        <span className="editorial-mono text-[8.5px] text-[#6E6A62]">
          INTERNSHIP + JOB HUNT · 24/7 AI SUPPORT
        </span>
        <span className="editorial-mono text-[8.5px] text-[#CC3A28]">
          TICKETS: ∞
        </span>
      </div>
    </div>
  );
}
