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
  EnfjSwordKnightDoodle,
  JiaxinLuckyTag,
  SunburstDoodle,
  SwordDivider,
} from '../ui/ZineDoodles';

interface HoloCardProps {
  profile: FriendProfile;
  isFlipped: boolean;
  onToggleFlip: () => void;
}

export function HoloCard({ profile, isFlipped, onToggleFlip }: HoloCardProps) {
  const { award } = profile;
  const isJiaxin = profile.slug === 'friend1';
  const accentGold = profile.theme?.accentGold ?? '#B5945B';
  const cardRef = useRef<HTMLDivElement | null>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const foilX = useTransform(rotateY, [-12, 12], ['16%', '84%']);
  const foilY = useTransform(rotateX, [-12, 12], ['84%', '16%']);
  const foilPosition = useMotionTemplate`${foilX} ${foilY}`;

  const shineX = useTransform(rotateY, [-12, 12], ['0%', '100%']);
  const shinePosition = useMotionTemplate`${shineX} 50%`;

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
      {/* 3D Tilt container */}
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
          {/* FRONT FACE · SUNLIT IVORY PEARL-FOIL COLLECTOR CARD */}
          <div
            className="backface-hidden absolute inset-0 overflow-hidden rounded-[2px] bg-[#FCFBF8] p-[5px] shadow-[0_18px_46px_rgba(28,27,25,0.14)]"
            style={{ border: `1.5px solid ${accentGold}` }}
          >
            <div
              className="relative flex h-full w-full flex-col justify-between px-4 py-3 text-[#1C1B19]"
              style={{
                border: isJiaxin
                  ? `1px solid ${accentGold}75`
                  : '1.5px solid rgba(47,107,79,0.5)',
              }}
            >
              {/* Embossed corner flourishes (gold for friend1, forest-green + sun for friend2) */}
              <CertificateCorner color={isJiaxin ? accentGold : '#2F6B4F'} className="pointer-events-none absolute top-1.5 left-1.5 h-4 w-4" />
              <CertificateCorner color={isJiaxin ? accentGold : '#2F6B4F'} className="pointer-events-none absolute top-1.5 right-1.5 h-4 w-4 rotate-90" />
              <CertificateCorner color={isJiaxin ? accentGold : '#2F6B4F'} className="pointer-events-none absolute bottom-1.5 left-1.5 h-4 w-4 -rotate-90" />
              <CertificateCorner color={isJiaxin ? accentGold : '#2F6B4F'} className="pointer-events-none absolute right-1.5 bottom-1.5 h-4 w-4 rotate-180" />

              {/* Top Plaque Header */}
              <div className="shrink-0 text-center">
                <span
                  className="editorial-mono block text-[8.5px] font-medium tracking-[0.2em]"
                  style={{ color: isJiaxin ? accentGold : '#2F6B4F' }}
                >
                  {isJiaxin ? '2026 ANNUAL AWARD' : '☀ 2026 ENFJ SUNSHINE AWARD'}
                </span>
                {isJiaxin ? (
                  <div className="mt-1 flex items-center justify-center gap-1.5">
                    <span className="h-[1px] w-5 bg-[#1C1B19]/20" />
                    <span className="editorial-mono text-[8px] text-[#706B62]">
                      {profile.recipientName}
                    </span>
                    <span className="h-[1px] w-5 bg-[#1C1B19]/20" />
                  </div>
                ) : (
                  <div className="mt-0.5 flex flex-col items-center">
                    <SwordDivider color="#D48A27" className="h-2.5 w-28" />
                    <span className="editorial-mono text-[8px] font-medium text-[#706B62]">
                      {profile.recipientName}
                    </span>
                  </div>
                )}
              </div>

              {/* Center Portrait Frame */}
              <div className="my-1.5 flex min-h-0 flex-1 items-center justify-center">
                <div
                  className="relative aspect-[3/4] h-full max-h-[22dvh] max-w-[64%] rounded-[1px] bg-[#F6F2EA] p-1 shadow-[0_6px_16px_rgba(28,27,25,0.08)]"
                  style={{ border: `1px solid ${accentGold}80` }}
                >
                  <DarkroomImage
                    src={award.portraitImage}
                    alt={award.titleMain}
                    aspectLabel="3:4"
                    filenameHint="award-portrait.webp"
                    compact
                    className="h-full w-full"
                  />
                  {isJiaxin ? (
                    <ButterflyDoodle
                      color={accentGold}
                      className="pointer-events-none absolute -top-2.5 -right-3 h-6 w-7 rotate-[14deg]"
                    />
                  ) : (
                    <>
                      <SunburstDoodle
                        spin
                        color="#D48A27"
                        className="pointer-events-none absolute -top-3.5 -left-3.5 h-8 w-8 rounded-full bg-[#FCFBF8]/90"
                      />
                      <EnfjSwordKnightDoodle
                        color="#2F6B4F"
                        className="pointer-events-none absolute -right-4 -bottom-2.5 h-10 w-10"
                      />
                    </>
                  )}
                </div>
              </div>

              {/* Award Titles + Lucky Tag */}
              <div className="shrink-0 text-center">
                <h3 className="editorial-title text-[15.5px] leading-[1.32] font-bold text-[#1C1B19]">
                  《{award.titleMain}》
                </h3>
                <p
                  className="mt-1 text-[10.5px] font-semibold tracking-[0.03em]"
                  style={{ color: accentGold }}
                >
                  {award.titleSub}
                </p>
                <div className="mt-1.5 flex justify-center">
                  {isJiaxin ? (
                    <JiaxinLuckyTag
                      label="2027 OFFER & 加薪++"
                      variant="gold"
                      className="scale-95"
                    />
                  ) : (
                    <span className="editorial-mono inline-flex items-center gap-1 rounded-[2px] border border-[#2F6B4F] bg-[#2F6B4F] px-2 py-0.5 text-[8.5px] font-medium text-[#FCFBF8]">
                      <span>⚔</span>
                      <span>宝剑哥 · 小太阳酒神</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Serial & Flip Hint */}
              <div
                className="mt-2 shrink-0 pt-1.5 text-center"
                style={{ borderTop: `1px solid ${accentGold}45` }}
              >
                <span className="editorial-mono block text-[8px] font-medium text-[#5A554E]">
                  {award.serialNo}
                </span>
                <span className="mt-0.5 block text-[9px] text-[#5A554E]">
                  轻点卡片翻转，看看我写给你的新年来信
                </span>
              </div>
            </div>

            {/* Sunlit Pearl Foil Layer 1: Low-saturation pearl iridescence (multiply) */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(125deg, transparent 15%, rgba(212,168,90,0.22) 38%, rgba(225,165,175,0.16) 52%, rgba(145,195,210,0.18) 65%, transparent 85%)',
                backgroundSize: '220% 220%',
                backgroundPosition: foilPosition,
                mixBlendMode: 'multiply',
                opacity: 0.75,
              }}
            />

            {/* Sunlit Pearl Foil Layer 2: Soft specular sheen sweep */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.65) 50%, transparent 65%)',
                backgroundSize: '240% 240%',
                backgroundPosition: shinePosition,
                opacity: 0.7,
              }}
            />
          </div>

          {/* BACK FACE · STATIONERY (Horizontal Ruled for friend1, Sunlit Vertical Margin for friend2) */}
          <div
            className="backface-hidden rotate-y-180 absolute inset-0 overflow-hidden rounded-[2px] bg-[#F9F6F0] p-[5px] shadow-[0_18px_46px_rgba(28,27,25,0.14)]"
            style={{ border: `1.5px solid ${accentGold}` }}
          >
            <div
              className={`relative flex h-full w-full flex-col justify-between px-4 py-3.5 text-[#1C1B19] ${
                isJiaxin ? 'bg-stationery-lined' : 'bg-stationery-sunlit pl-6'
              }`}
              style={{
                border: isJiaxin
                  ? `1px solid ${accentGold}55`
                  : '1px solid rgba(47,107,79,0.45)',
              }}
            >
              {/* Letter Header */}
              <div className="shrink-0 border-b border-[rgba(28,27,25,0.14)] pb-2">
                <div className="flex items-center justify-between">
                  <span
                    className="editorial-mono text-[8.5px] font-medium"
                    style={{ color: isJiaxin ? accentGold : '#2F6B4F' }}
                  >
                    {isJiaxin ? 'POSTSCRIPT · 致 2027' : '☀ POSTSCRIPT · 致 2027'}
                  </span>
                  {isJiaxin ? (
                    <ButterflyDoodle color={accentGold} className="h-4 w-5 opacity-85" />
                  ) : (
                    <SunburstDoodle color="#D48A27" className="h-5 w-5" />
                  )}
                </div>
                <h4 className="editorial-title mt-1 text-[13px] font-bold text-[#1C1B19]">
                  {award.letterTitle}
                </h4>
              </div>

              {/* Scrollable Letter Prose with Warm Stationery Fade */}
              <div className="relative my-2 min-h-0 flex-1 overflow-hidden">
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="no-scrollbar h-full space-y-2.5 overflow-y-auto overscroll-contain pr-0.5 pb-6 text-[11.2px] leading-[1.72] text-[#1C1B19]/90"
                >
                  {award.letterBody.map((para, idx) => (
                    <p key={idx} className="font-serif-cn text-justify">
                      {para}
                    </p>
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-[#F9F6F0] via-[#F9F6F0]/85 to-transparent"
                />
              </div>

              {/* Signature Footer */}
              <div className="shrink-0 border-t border-[rgba(28,27,25,0.14)] pt-2">
                <p
                  className="text-right text-[10.5px] font-semibold"
                  style={{ color: accentGold }}
                >
                  {award.letterSign}
                </p>
                <div className="mt-1 flex items-center justify-between text-[8.5px] text-[#706B62]">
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
