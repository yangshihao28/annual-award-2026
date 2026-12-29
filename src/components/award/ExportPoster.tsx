import { forwardRef } from 'react';
import type { FriendProfile } from '../../types/profile';
import { Barcode } from '../ui/Barcode';
import { DarkroomImage } from '../ui/DarkroomImage';
import {
  ButterflyDoodle,
  CertificateCorner,
  JiaxinLuckyTag,
} from '../ui/ZineDoodles';

interface ExportPosterProps {
  profile: FriendProfile;
}

/**
 * Pure 2D flat high-res poster rendered off-screen for WeChat-safe html-to-image export.
 * Zero 3D transforms, backdrop-filters, or color-dodge blend modes.
 */
export const ExportPoster = forwardRef<HTMLDivElement, ExportPosterProps>(
  function ExportPoster({ profile }, ref) {
    const { award } = profile;
    const excerpt = award.letterBody[award.letterBody.length - 1] ?? '';

    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 -left-[9999px] flex h-[667px] w-[375px] flex-col justify-between overflow-hidden bg-[#0E0E0D] px-6 py-6 text-[#EDE9E0]"
      >
        {/* Static 4-corner crop marks */}
        <div className="pointer-events-none absolute top-3 left-3 h-2 w-2 border-t border-l border-[#EDE9E0]/35" />
        <div className="pointer-events-none absolute top-3 right-3 h-2 w-2 border-t border-r border-[#EDE9E0]/35" />
        <div className="pointer-events-none absolute bottom-3 left-3 h-2 w-2 border-b border-l border-[#EDE9E0]/35" />
        <div className="pointer-events-none absolute right-3 bottom-3 h-2 w-2 border-r border-b border-[#EDE9E0]/35" />

        {/* Masthead */}
        <div className="border-b border-[rgba(237,233,224,0.16)] pb-3 text-center">
          <div className="flex items-center justify-between text-[9px] text-[#8E897F]">
            <span className="editorial-mono">{profile.recipientName}</span>
            <span className="editorial-mono text-[#CC3A28]">{profile.issueNumber}</span>
          </div>
          <div className="font-display mt-2 text-[28px] leading-none font-medium tracking-[0.08em] text-[#EDE9E0]">
            THE <em className="italic">2026</em> ANNUAL
          </div>
          <div className="editorial-mono mt-1 text-[8.5px] text-[#C4A472]">
            {profile.slug === 'friend1'
              ? 'OFFICIAL COMMEMORATIVE BACK COVER · 逢面必加薪'
              : 'OFFICIAL COMMEMORATIVE BACK COVER'}
          </div>
        </div>

        {/* Gold Double-Bordered Award Plaque */}
        <div className="my-4 flex flex-1 flex-col justify-between rounded-[2px] border border-[#C4A472]/70 bg-[#131311] p-[5px]">
          <div className="relative flex flex-1 flex-col items-center justify-between border border-[#C4A472]/35 px-4 py-4">
            <CertificateCorner className="absolute top-2 left-2 h-4 w-4" />
            <CertificateCorner className="absolute top-2 right-2 h-4 w-4 rotate-90" />
            <CertificateCorner className="absolute bottom-2 left-2 h-4 w-4 -rotate-90" />
            <CertificateCorner className="absolute right-2 bottom-2 h-4 w-4 rotate-180" />

            <div className="text-center">
              <span className="editorial-mono block text-[8.5px] tracking-[0.2em] text-[#C4A472]">
                2026 ANNUAL AWARD
              </span>
              <span className="editorial-mono mt-0.5 block text-[8px] text-[#EDE9E0]/80">
                {profile.slug === 'friend1'
                  ? 'PRESENTED TO · 刘嘉欣 (LIU JIAXIN)'
                  : profile.recipientName}
              </span>
            </div>

            {/* Portrait */}
            <div className="relative my-2.5 h-[196px] w-[148px] border border-[#C4A472]/45 bg-[#0E0E0D] p-1">
              <DarkroomImage
                src={award.portraitImage}
                alt={award.titleMain}
                aspectLabel="3:4"
                filenameHint="award-portrait.webp"
                compact
                className="h-full w-full"
              />
              <ButterflyDoodle
                color="#C4A472"
                className="absolute -top-3 -right-3.5 h-7 w-8 rotate-[14deg]"
              />
            </div>

            {/* Titles */}
            <div className="text-center">
              <div className="editorial-title text-[17px] font-bold text-[#EDE9E0]">
                《{award.titleMain}》
              </div>
              <div className="mt-1 text-[11px] font-medium text-[#C4A472]">
                {award.titleSub}
              </div>
              <div className="mt-1.5 flex justify-center">
                <JiaxinLuckyTag
                  label={profile.slug === 'friend1' ? '2027 OFFER & 加薪++' : '2027 EDITION'}
                  variant="gold"
                />
              </div>
            </div>

            {/* Excerpt */}
            <p className="mt-2.5 border-t border-[#C4A472]/25 pt-2 text-center text-[10px] leading-[1.6] text-[#EDE9E0]/75">
              {excerpt}
            </p>

            {/* Vermilion Seal */}
            <div className="absolute right-3 bottom-2.5 rotate-[-10deg] rounded-[2px] border border-[#CC3A28] bg-[#0E0E0D]/85 px-2 py-0.5 text-center text-[#CC3A28]">
              <div className="editorial-mono text-[7.5px] font-medium">
                2026 CERTIFIED · 加薪++
              </div>
            </div>
          </div>
        </div>

        {/* Colophon & Barcode */}
        <div className="flex items-end justify-between border-t border-[rgba(237,233,224,0.16)] pt-3">
          <div>
            <Barcode color="#EDE9E0" width={78} height={20} />
            <div className="editorial-mono mt-1 text-[8.5px] text-[#8E897F]">
              2024.10 — 2026.12
            </div>
          </div>

          <div className="text-right">
            <div className="editorial-mono text-[9px] text-[#C4A472]">
              {award.serialNo}
            </div>
            <div className="mt-1 text-[9.5px] text-[#8E897F]">
              {award.letterSign}
            </div>
          </div>
        </div>
      </div>
    );
  }
);
