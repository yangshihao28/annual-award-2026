import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Loader2, RefreshCw, X } from 'lucide-react';
import type { FriendProfile } from '../types/profile';
import { HoloCard } from '../components/award/HoloCard';
import { ExportPoster } from '../components/award/ExportPoster';
import {
  ButterflyDoodle,
  RotatingSeal,
  SparkleCluster,
} from '../components/ui/ZineDoodles';

interface AwardCardScreenProps {
  profile: FriendProfile;
}

export function AwardCardScreen({ profile }: AwardCardScreenProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [posterUrl, setPosterUrl] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const exportRef = useRef<HTMLDivElement | null>(null);

  const handleExportPoster = async () => {
    if (!exportRef.current || isExporting) return;
    setIsExporting(true);
    setExportError(null);
    try {
      const { toPng } = await import('html-to-image');
      const dataUrl = await toPng(exportRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: '#0E0E0D',
      });
      setPosterUrl(dataUrl);
    } catch {
      setExportError('生成封底图片失败，请重试');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="bg-darkroom-grid relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3.5 text-[#EDE9E0]">
      {/* Restrained Muted-Gold Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, rgba(196,164,114,0.15) 0%, transparent 65%)',
        }}
      />

      {/* Ambient Editorial Ornaments + Drifting Gold Dust Motes */}
      {[
        { left: '14%', top: '26%', delay: 0, dur: 4.8 },
        { left: '84%', top: '34%', delay: 1.1, dur: 5.4 },
        { left: '22%', top: '68%', delay: 2.0, dur: 4.4 },
        { left: '78%', top: '72%', delay: 0.6, dur: 5.8 },
      ].map((mote, idx) => (
        <motion.span
          key={idx}
          aria-hidden="true"
          style={{ left: mote.left, top: mote.top }}
          animate={{ y: [0, -14, 0], opacity: [0.18, 0.72, 0.18] }}
          transition={{
            duration: mote.dur,
            repeat: Infinity,
            delay: mote.delay,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute z-0 h-1 w-1 rounded-full bg-[#C4A472]"
        />
      ))}

      <RotatingSeal
        idSuffix="award-jiaxin"
        ringText={
          profile.slug === 'friend1'
            ? '★ 2027 OFFER 收割机 · 祝你一路持续加薪 · '
            : '★ 2027 ANNUAL EDITION · SPECIAL AWARD · '
        }
        centerTop={profile.slug === 'friend1' ? '加薪' : '2027'}
        centerBottom={profile.slug === 'friend1' ? '2027' : 'AWARD'}
        color="#C4A472"
        size={82}
        className="absolute right-1 bottom-16 z-0 opacity-65"
      />
      <SparkleCluster
        color="#C4A472"
        className="pointer-events-none absolute top-20 left-2 z-0 h-8 w-8 opacity-65"
      />
      <ButterflyDoodle
        color="#CC3A28"
        className="pointer-events-none absolute bottom-20 left-2 z-0 h-8 w-9 -rotate-[16deg] opacity-55"
      />

      {/* Top Section Header */}
      <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-[rgba(237,233,224,0.16)] pb-2">
        <span className="editorial-mono text-[9px] text-[#C4A472]">
          FINALE · {profile.slug === 'friend1' ? '颁给你的年度大奖' : 'ANNUAL AWARD'}
        </span>
        <span className="editorial-mono text-[8.5px] text-[#8E897F]">
          {profile.award.serialNo}
        </span>
      </div>

      {/* Center 3D HoloCard */}
      <div className="relative z-10 my-2 flex min-h-0 flex-1 flex-col items-center justify-center">
        <HoloCard
          profile={profile}
          isFlipped={isFlipped}
          onToggleFlip={() => setIsFlipped((f) => !f)}
        />
        {exportError && (
          <p className="mt-2 text-[11px] text-[#CC3A28]">{exportError}</p>
        )}
      </div>

      {/* Bottom Action Buttons */}
      <div className="relative z-10 flex shrink-0 items-center gap-2.5 border-t border-[rgba(237,233,224,0.16)] pt-3">
        <button
          type="button"
          onClick={() => setIsFlipped((f) => !f)}
          className="flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[2px] border border-[rgba(237,233,224,0.34)] bg-[#0E0E0D]/80 px-3 py-2 text-[#EDE9E0] transition-colors hover:border-[#EDE9E0] active:bg-[#EDE9E0]/10"
        >
          <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.6} />
          <span className="editorial-title text-[12px] font-semibold">
            {isFlipped ? '返回奖状' : '翻转读信'}
          </span>
        </button>

        <button
          type="button"
          onClick={handleExportPoster}
          disabled={isExporting}
          className="flex min-h-[44px] flex-[1.25] cursor-pointer items-center justify-center gap-1.5 rounded-[2px] border border-[#C4A472] bg-[#C4A472] px-3 py-2 text-[#0E0E0D] shadow-[3px_3px_0px_#CC3A28] transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {isExporting ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.8} />
          ) : (
            <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
          )}
          <span className="editorial-title text-[12px] font-bold">
            {isExporting ? '暗房冲印中...' : '保存纪念封底'}
          </span>
        </button>
      </div>

      {/* Off-screen Flat High-Res Export Poster */}
      <ExportPoster ref={exportRef} profile={profile} />

      {/* Darkroom Preview Modal via Portal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {posterUrl && (
              <motion.div
                key="export-preview-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setPosterUrl(null)}
                className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#0A0A09]/95 px-5 py-6 text-[#EDE9E0] backdrop-blur-sm"
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex max-h-full w-full max-w-[340px] flex-col items-center"
                >
                  <div className="mb-2.5 flex w-full items-center justify-between">
                    <span className="editorial-mono text-[9.5px] text-[#C4A472]">
                      DARKROOM PRINT · READY
                    </span>
                    <button
                      type="button"
                      onClick={() => setPosterUrl(null)}
                      aria-label="关闭预览"
                      className="flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-end text-[#EDE9E0] hover:opacity-70"
                    >
                      <X className="h-5 w-5" strokeWidth={1.6} />
                    </button>
                  </div>

                  <div className="overflow-hidden rounded-[2px] border border-[#C4A472]/45 bg-[#0E0E0D] p-1 shadow-[0_24px_64px_rgba(0,0,0,0.75)]">
                    <img
                      src={posterUrl}
                      alt="2026 年度纪念封底"
                      className="block max-h-[64dvh] w-auto object-contain"
                    />
                  </div>

                  <p className="mt-3 text-center text-[12px] font-medium text-[#EDE9E0]">
                    手机端长按上方图片即可保存到相册
                  </p>

                  <div className="mt-3 flex w-full items-center gap-2.5">
                    <a
                      href={posterUrl}
                      download={`2026-annual-award-${profile.slug}.png`}
                      className="editorial-mono flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-[2px] border border-[#EDE9E0] bg-[#EDE9E0] px-3 text-[10px] font-medium text-[#0E0E0D] transition-opacity hover:opacity-90"
                    >
                      <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
                      <span>桌面端下载 PNG</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setPosterUrl(null)}
                      className="editorial-mono flex min-h-[40px] cursor-pointer items-center justify-center rounded-[2px] border border-[rgba(237,233,224,0.28)] px-4 text-[10px] text-[#EDE9E0] hover:border-[#EDE9E0]"
                    >
                      关闭
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
