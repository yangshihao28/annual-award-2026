import { useEffect, useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { FriendProfile } from '../../types/profile';
import { DarkroomImage } from '../ui/DarkroomImage';
import {
  ButterflyDoodle,
  CertificateCorner,
  JiaxinLuckyTag,
} from '../ui/ZineDoodles';

interface HoloCardProps {
  profile: FriendProfile;
  isFlipped: boolean;
  onToggleFlip: () => void;
}

export function HoloCard({ profile, isFlipped, onToggleFlip }: HoloCardProps) {
  const { award } = profile;
  const cardRef = useRef<HTMLDivElement | null>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const foilX = useTransform(rotateY, [-12, 12], ['18%', '82%']);
  const foilY = useTransform(rotateX, [-12, 12], ['82%', '18%']);
  const foilPosition = useMotionTemplate`${foilX} ${foilY}`;

  // Optional silent deviceorientation (only when permission prompt is NOT required)
  useEffect(() => {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      return;
    }

    const DOE = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<string>;
    };
    if (typeof DOE.requestPermission === 'function') {
      return;
    }

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta === null || e.gamma === null) return;
      const clampedY = Math.max(-12, Math.min(12, (e.gamma / 35) * 12));
      const clampedX = Math.max(-12, Math.min(12, ((e.beta - 45) / 35) * -12));
      rawRotateY.set(clampedY);
      rawRotateX.set(clampedX);
    };

    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [rawRotateX, rawRotateY]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    const nextY = Math.max(-12, Math.min(12, (nx - 0.5) * 24));
    const nextX = Math.max(-12, Math.min(12, (0.5 - ny) * 24));
    rawRotateY.set(nextY);
    rawRotateX.set(nextX);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      className="perspective-1200 relative w-[min(295px,78vw)] aspect-[3/4.35] max-h-[58dvh] select-none"
    >
      {/* Tilt container */}
      <motion.div
        style={{ rotateX, rotateY }}
        className="preserve-3d relative h-full w-full"
      >
        {/* 180-degree Flip container */}
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 210, damping: 24 }}
          className="preserve-3d relative h-full w-full cursor-pointer"
          onClick={onToggleFlip}
          role="button"
          tabIndex={0}
          aria-pressed={isFlipped}
          aria-label={isFlipped ? '点击返回奖状正面' : '轻点卡片翻转查看新年来信'}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onToggleFlip();
            }
          }}
        >
          {/* FRONT FACE · AWARD CERTIFICATE */}
          <div className="backface-hidden absolute inset-0 overflow-hidden rounded-[2px] border border-[#C4A472]/70 bg-[#121210] p-[5px] shadow-[0_24px_60px_rgba(0,0,0,0.68)]">
            <div className="relative flex h-full w-full flex-col justify-between border border-[#C4A472]/35 px-4 py-3">
              {/* Vintage editorial gold corner flourishes */}
              <CertificateCorner className="pointer-events-none absolute top-1.5 left-1.5 h-4 w-4" />
              <CertificateCorner className="pointer-events-none absolute top-1.5 right-1.5 h-4 w-4 rotate-90" />
              <CertificateCorner className="pointer-events-none absolute bottom-1.5 left-1.5 h-4 w-4 -rotate-90" />
              <CertificateCorner className="pointer-events-none absolute right-1.5 bottom-1.5 h-4 w-4 rotate-180" />

              {/* Top Plaque Header */}
              <div className="shrink-0 text-center">
                <div className="flex items-center justify-center gap-1.5">
                  <span className="editorial-mono text-[8.5px] tracking-[0.2em] text-[#C4A472]">
                    2026 ANNUAL AWARD
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-center gap-1.5">
                  <span className="h-[1px] w-5 bg-[#C4A472]/40" />
                  <span className="editorial-mono text-[8px] text-[#EDE9E0]/85">
                    {profile.slug === 'friend1' ? 'TO · 刘嘉欣 (MISS JIAXIN)' : profile.recipientName}
                  </span>
                  <span className="h-[1px] w-5 bg-[#C4A472]/40" />
                </div>
              </div>

              {/* Center Portrait Frame */}
              <div className="my-1.5 flex min-h-0 flex-1 items-center justify-center">
                <div className="relative aspect-[3/4] h-full max-h-[22dvh] max-w-[64%] rounded-[1px] border border-[#C4A472]/50 bg-[#0E0E0D] p-1">
                  <DarkroomImage
                    src={award.portraitImage}
                    alt={award.titleMain}
                    aspectLabel="3:4"
                    filenameHint="award-portrait.webp"
                    compact
                    className="h-full w-full"
                  />
                  {/* Tiny perched gold butterfly on frame corner */}
                  <ButterflyDoodle
                    color="#C4A472"
                    className="pointer-events-none absolute -top-2.5 -right-3 h-6 w-7 rotate-[14deg]"
                  />
                </div>
              </div>

              {/* Award Titles + 加薪 Lucky Tag */}
              <div className="shrink-0 text-center">
                <h3 className="editorial-title text-[15.5px] leading-[1.32] font-bold text-[#EDE9E0]">
                  《{award.titleMain}》
                </h3>
                <p className="mt-1 text-[10.5px] font-medium tracking-[0.03em] text-[#C4A472]">
                  {award.titleSub}
                </p>
                <div className="mt-1.5 flex justify-center">
                  <JiaxinLuckyTag
                    label={profile.slug === 'friend1' ? '2027 OFFER & 加薪++' : '2027 SPECIAL EDITION'}
                    variant="gold"
                    className="scale-95"
                  />
                </div>
              </div>

              {/* Bottom Serial & Flip Hint */}
              <div className="mt-2 shrink-0 border-t border-[#C4A472]/25 pt-1.5 text-center">
                <span className="editorial-mono block text-[8px] text-[#EDE9E0]/75">
                  {award.serialNo}
                </span>
                <span className="mt-0.5 block text-[9px] text-[#8E897F]">
                  轻点卡片翻转，看看我写给你的新年来信
                </span>
              </div>
            </div>

            {/* Holographic Foil Overlay */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(115deg, transparent 22%, rgba(255,220,165,0.28) 44%, rgba(190,225,255,0.22) 56%, transparent 78%)',
                backgroundSize: '220% 220%',
                backgroundPosition: foilPosition,
                mixBlendMode: 'color-dodge',
              }}
            />
          </div>

          {/* BACK FACE · NEW YEAR POSTSCRIPT LETTER */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 overflow-hidden rounded-[2px] border border-[#C4A472]/70 bg-[#141412] p-[5px] shadow-[0_24px_60px_rgba(0,0,0,0.68)]">
            <div className="relative flex h-full w-full flex-col justify-between border border-[#C4A472]/30 px-4 py-3.5 text-[#EDE9E0]">
              {/* Letter Header */}
              <div className="shrink-0 border-b border-[rgba(237,233,224,0.14)] pb-2">
                <div className="flex items-center justify-between">
                  <span className="editorial-mono text-[8.5px] text-[#C4A472]">
                    POSTSCRIPT · 致 2027
                  </span>
                  <ButterflyDoodle color="#C4A472" className="h-4 w-5 opacity-80" />
                </div>
                <h4 className="editorial-title mt-1 text-[13px] font-semibold text-[#EDE9E0]">
                  {award.letterTitle}
                </h4>
              </div>

              {/* Scrollable Letter Prose with Bottom Fade Hint */}
              <div className="relative my-2 min-h-0 flex-1 overflow-hidden">
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="no-scrollbar h-full space-y-2 overflow-y-auto overscroll-contain pr-0.5 pb-6 text-[11px] leading-[1.68] text-[#EDE9E0]/88"
                >
                  {award.letterBody.map((para, idx) => (
                    <p key={idx} className="editorial-body text-justify">
                      {para}
                    </p>
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-[#141412] via-[#141412]/80 to-transparent"
                />
              </div>

              {/* Signature Footer */}
              <div className="shrink-0 border-t border-[rgba(237,233,224,0.14)] pt-2">
                <p className="text-right text-[10.5px] font-medium text-[#C4A472]">
                  {award.letterSign}
                </p>
                <div className="mt-1 flex items-center justify-between text-[8.5px] text-[#8E897F]">
                  <span>上下滑动读完全文</span>
                  <span>轻点外框返回奖状</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
