import { forwardRef } from 'react';
import type { FriendProfile } from '../../types/profile';
import { Barcode } from '../ui/Barcode';
import { DarkroomImage } from '../ui/DarkroomImage';
import {
  ButterflyDoodle,
  CertificateCorner,
  EnfjSwordKnightDoodle,
  JiaxinLuckyTag,
  SunburstDoodle,
} from '../ui/ZineDoodles';

interface ExportPosterProps {
  profile: FriendProfile;
}

/**
 * Pure 2D sunlit warm-ivory editorial back-cover poster rendered off-screen
 * for WeChat-safe html-to-image PNG export (zero 3D transforms or blend bugs).
 */
export const ExportPoster = forwardRef<HTMLDivElement, ExportPosterProps>(
  function ExportPoster({ profile }, ref) {
    const { award } = profile;
    const isJiaxin = profile.slug === 'friend1';
    const accentGold = profile.theme?.accentGold ?? '#B5945B';
    const excerpt = award.letterBody[award.letterBody.length - 1] ?? '';

    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 -left-[9999px] flex h-[667px] w-[375px] flex-col justify-between overflow-hidden bg-[#F6F2EA] px-6 py-6 text-[#1C1B19]"
      >
        {/* Static 4-corner crop marks */}
        <div className="pointer-events-none absolute top-3 left-3 h-2 w-2 border-t border-l border-[#1C1B19]/30" />
        <div className="pointer-events-none absolute top-3 right-3 h-2 w-2 border-t border-r border-[#1C1B19]/30" />
        <div className="pointer-events-none absolute bottom-3 left-3 h-2 w-2 border-b border-l border-[#1C1B19]/30" />
        <div className="pointer-events-none absolute right-3 bottom-3 h-2 w-2 border-r border-b border-[#1C1B19]/30" />

        {/* Masthead */}
        <div className="border-b border-[rgba(28,27,25,0.14)] pb-3 text-center">
          <div className="flex items-center justify-between text-[9px] text-[#706B62]">
            <span className="editorial-mono">{profile.recipientName}</span>
            <span className="editorial-mono text-[#C83E2B]">{profile.issueNumber}</span>
          </div>
          <div className="font-display mt-2 text-[28px] leading-none font-semibold tracking-[0.08em] text-[#1C1B19]">
            THE <em className="italic">2026</em> ANNUAL
          </div>
          <div
            className="editorial-mono mt-1 text-[8.5px] font-medium"
            style={{ color: accentGold }}
          >
            {isJiaxin
              ? 'OFFICIAL COMMEMORATIVE BACK COVER · 逢面必加薪'
              : 'OFFICIAL COMMEMORATIVE BACK COVER · 来喝一杯吗'}
          </div>
        </div>

        {/* Ivory Double-Bordered Gold Foil Award Plaque */}
        <div
          className="my-4 flex flex-1 flex-col justify-between rounded-[2px] bg-[#FCFBF8] p-[5px]"
          style={{
            border: `1.5px solid ${accentGold}`,
            boxShadow: '0 8px 24px rgba(28,27,25,0.08)',
          }}
        >
          <div
            className="relative flex flex-1 flex-col items-center justify-between px-4 py-4"
            style={{ border: `1px solid ${accentGold}70` }}
          >
            <CertificateCorner color={accentGold} className="absolute top-2 left-2 h-4 w-4" />
            <CertificateCorner color={accentGold} className="absolute top-2 right-2 h-4 w-4 rotate-90" />
            <CertificateCorner color={accentGold} className="absolute bottom-2 left-2 h-4 w-4 -rotate-90" />
            <CertificateCorner color={accentGold} className="absolute right-2 bottom-2 h-4 w-4 rotate-180" />

            <div className="text-center">
              <span
                className="editorial-mono block text-[8.5px] font-medium tracking-[0.2em]"
                style={{ color: accentGold }}
              >
                2026 ANNUAL AWARD
              </span>
              <span className="editorial-mono mt-0.5 block text-[8px] text-[#706B62]">
                {profile.recipientName}
              </span>
            </div>

            {/* Portrait in Bright White Mat */}
            <div
              className="relative my-2.5 h-[196px] w-[148px] bg-[#F6F2EA] p-1"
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
                  className="absolute -top-3 -right-3.5 h-7 w-8 rotate-[14deg]"
                />
              ) : (
                <>
                  <SunburstDoodle
                    color="#D48A27"
                    className="absolute -top-4 -left-4 h-9 w-9 rounded-full bg-[#FCFBF8]"
                  />
                  <EnfjSwordKnightDoodle
                    color="#2F6B4F"
                    className="absolute -right-4 -bottom-3 h-11 w-11"
                  />
                </>
              )}
            </div>

            {/* Titles */}
            <div className="text-center">
              <div className="editorial-title text-[17px] font-bold text-[#1C1B19]">
                《{award.titleMain}》
              </div>
              <div
                className="mt-1 text-[11px] font-semibold"
                style={{ color: accentGold }}
              >
                {award.titleSub}
              </div>
              <div className="mt-1.5 flex justify-center">
                <JiaxinLuckyTag
                  label={
                    isJiaxin ? '2027 OFFER & 加薪++' : '2027 千杯不醉 · 顺遂灿烂'
                  }
                  variant="gold"
                />
              </div>
            </div>

            {/* Excerpt */}
            <p
              className="mt-2.5 pt-2 text-center text-[10px] leading-[1.6] text-[#1C1B19]/75"
              style={{ borderTop: `1px solid ${accentGold}45` }}
            >
              {excerpt}
            </p>

            {/* Vermilion Seal */}
            <div className="absolute right-3 bottom-2.5 rotate-[-10deg] rounded-[2px] border border-[#C83E2B] bg-[#FCFBF8] px-2 py-0.5 text-center text-[#C83E2B]">
              <div className="editorial-mono text-[7.5px] font-medium">
                {isJiaxin ? '2026 CERTIFIED · 加薪++' : '2026 CERTIFIED · 酒神'}
              </div>
            </div>
          </div>
        </div>

        {/* Colophon & Barcode */}
        <div className="flex items-end justify-between border-t border-[rgba(28,27,25,0.14)] pt-3">
          <div>
            <Barcode color="#1C1B19" width={78} height={20} />
            <div className="editorial-mono mt-1 text-[8.5px] text-[#706B62]">
              {isJiaxin ? '2024.10 — 2026.12' : '2025.09 — 2026.12'}
            </div>
          </div>

          <div className="text-right">
            <div
              className="editorial-mono text-[9px] font-medium"
              style={{ color: accentGold }}
            >
              {award.serialNo}
            </div>
            <div className="mt-1 text-[9.5px] text-[#706B62]">
              {award.letterSign}
            </div>
          </div>
        </div>
      </div>
    );
  }
);
