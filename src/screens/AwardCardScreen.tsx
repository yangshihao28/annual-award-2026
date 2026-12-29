import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Loader2, RefreshCw, X } from 'lucide-react';
import type { FriendProfile } from '../types/profile';
import { HoloCard } from '../components/award/HoloCard';
import { ExportPoster } from '../components/award/ExportPoster';
import {
  ButterflyDoodle,
  EnfjSwordKnightDoodle,
  RotatingSeal,
  SparkleCluster,
  SunburstDoodle,
} from '../components/ui/ZineDoodles';
import { playCardFlip, playPop } from '../utils/sfx';

interface AwardCardScreenProps {
  profile: FriendProfile;
}

export function AwardCardScreen({ profile }: AwardCardScreenProps) {
  const isJiaxin = profile.slug === 'friend1';
  const accentGold = profile.theme?.accentGold ?? '#B5945B';

  const [isFlipped, setIsFlipped] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [posterUrl, setPosterUrl] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const exportRef = useRef<HTMLDivElement | null>(null);

  const handleToggleFlip = () => {
    playCardFlip();
    setIsFlipped((f) => !f);
  };

  const handleExportPoster = async () => {
    if (!exportRef.current || isExporting) return;
    playPop();
    setIsExporting(true);
    setExportError(null);
    try {
      const { toPng } = await import('html-to-image');
      const dataUrl = await toPng(exportRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: '#F6F2EA',
      });
      setPosterUrl(dataUrl);
    } catch {
      setExportError('生成封底图片失败，请重试');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3.5 text-[#1C1B19] ${
        isJiaxin ? 'bg-paper-oatmeal' : 'bg-sunlit-honey'
      }`}
    >
      {/* Soft Sunlit Warm Halo Behind Pearl Collector Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, rgba(255,252,245,0.85) 0%, transparent 70%)',
        }}
      />

      {/* Ambient Editorial Ornaments + Soft Sunlit Dust Motes */}
      {[
        { left: '14%', top: '26%', delay: 0, dur: 4.8 },
        { left: '84%', top: '34%', delay: 1.1, dur: 5.4 },
        { left: '22%', top: '68%', delay: 2.0, dur: 4.4 },
        { left: '78%', top: '72%', delay: 0.6, dur: 5.8 },
      ].map((mote, idx) => (
        <motion.span
          key={idx}
          aria-hidden="true"
          style={{ left: mote.left, top: mote.top, backgroundColor: accentGold }}
          animate={{ y: [0, -14, 0], opacity: [0.22, 0.72, 0.22] }}
          transition={{
            duration: mote.dur,
            repeat: Infinity,
            delay: mote.delay,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute z-0 h-1.5 w-1.5 rounded-full"
        />
      ))}

      <RotatingSeal
        idSuffix={`award-${profile.slug}`}
        ringText={
          isJiaxin
            ? '★ 2027 OFFER 收割机 · 祝你一路持续加薪 · '
            : '☀ 2027 ENFJ 小太阳 · 宝剑哥千杯不醉 · '
        }
        centerTop={isJiaxin ? '加薪' : '☀ 酒神'}
        centerBottom="2027"
        color={isJiaxin ? accentGold : '#2F6B4F'}
        size={82}
        className="absolute right-1 bottom-16 z-0 opacity-75"
      />
      {isJiaxin ? (
        <>
          <SparkleCluster
            color={accentGold}
            className="pointer-events-none absolute top-20 left-2 z-0 h-8 w-8 opacity-75"
          />
          <ButterflyDoodle
            color="#C83E2B"
            className="pointer-events-none absolute bottom-20 left-2 z-0 h-8 w-9 -rotate-[16deg] opacity-55"
          />
        </>
      ) : (
        <>
          <SunburstDoodle
            spin
            color="#D48A27"
            className="pointer-events-none absolute top-14 left-1 z-0 h-14 w-14 opacity-55"
          />
          <EnfjSwordKnightDoodle
            color="#2F6B4F"
            className="pointer-events-none absolute bottom-16 left-1 z-0 h-12 w-12 opacity-65"
          />
        </>
      )}

      {/* Top Section Header */}
      <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-[rgba(28,27,25,0.14)] pb-2">
        <span
          className="editorial-mono text-[9px] font-medium"
          style={{ color: accentGold }}
        >
          FINALE · 颁给你的年度大奖
        </span>
        <span className="editorial-mono text-[8.5px] text-[#706B62]">
          {profile.award.serialNo}
        </span>
      </div>

      {/* Center 3D Sunlit Pearl-Gold HoloCard */}
      <div className="relative z-10 my-2 flex min-h-0 flex-1 flex-col items-center justify-center">
        <HoloCard
          profile={profile}
          isFlipped={isFlipped}
          onToggleFlip={handleToggleFlip}
        />
        {exportError && (
          <p className="mt-2 text-[11px] text-[#C83E2B]">{exportError}</p>
        )}
      </div>

      {/* Bottom Action Buttons */}
      <div className="relative z-10 flex shrink-0 items-center gap-2.5 border-t border-[rgba(28,27,25,0.14)] pt-3">
        <button
          type="button"
          onClick={handleToggleFlip}
          className="flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[2px] border border-[#1C1B19]/35 bg-[#FCFBF8] px-3 py-2 text-[#1C1B19] transition-colors hover:border-[#1C1B19] active:bg-[#F6F2EA]"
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
          style={{ boxShadow: `3px 3px 0px ${accentGold}` }}
          className="flex min-h-[44px] flex-[1.25] cursor-pointer items-center justify-center gap-1.5 rounded-[2px] border border-[#1C1B19] bg-[#1C1B19] px-3 py-2 text-[#F6F2EA] transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {isExporting ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.8} />
          ) : (
            <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
          )}
          <span className="editorial-title text-[12px] font-bold">
            {isExporting ? '印制封底中...' : '保存纪念封底'}
          </span>
        </button>
      </div>

      {/* Off-screen Flat High-Res Sunlit Export Poster */}
      <ExportPoster ref={exportRef} profile={profile} />

      {/* Warm-White Frosted Export Preview Modal via Portal */}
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
                className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#F6F2EA]/[0.985] px-5 py-6 text-[#1C1B19] backdrop-blur-md"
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
                    <span
                      className="editorial-mono text-[9.5px] font-medium"
                      style={{ color: accentGold }}
                    >
                      ARCHIVAL PRINT · READY
                    </span>
                    <button
                      type="button"
                      onClick={() => setPosterUrl(null)}
                      aria-label="关闭预览"
                      className="flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-end text-[#1C1B19] hover:opacity-65"
                    >
                      <X className="h-5 w-5" strokeWidth={1.6} />
                    </button>
                  </div>

                  <div
                    className="overflow-hidden rounded-[2px] bg-[#FCFBF8] p-1.5 shadow-[0_20px_56px_rgba(28,27,25,0.16)]"
                    style={{ border: `1px solid ${accentGold}80` }}
                  >
                    <img
                      src={posterUrl}
                      alt="2026 年度纪念封底"
                      className="block max-h-[64dvh] w-auto object-contain"
                    />
                  </div>

                  <p className="mt-3 text-center text-[12px] font-medium text-[#1C1B19]">
                    手机端长按上方图片即可保存到相册
                  </p>

                  <div className="mt-3 flex w-full items-center gap-2.5">
                    <a
                      href={posterUrl}
                      download={`2026-annual-award-${profile.slug}.png`}
                      className="editorial-mono flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-[2px] border border-[#1C1B19] bg-[#1C1B19] px-3 text-[10px] font-medium text-[#F6F2EA] transition-opacity hover:opacity-90"
                    >
                      <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
                      <span>桌面端下载 PNG</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setPosterUrl(null)}
                      className="editorial-mono flex min-h-[40px] cursor-pointer items-center justify-center rounded-[2px] border border-[rgba(28,27,25,0.28)] bg-[#FCFBF8] px-4 text-[10px] text-[#1C1B19] hover:border-[#1C1B19]"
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
