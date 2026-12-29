import { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { Columns2, Columns3, X } from 'lucide-react';
import type { FriendProfile } from '../types/profile';
import { loadWallPhotos, type WallPhotoItem } from '../utils/loadWallPhotos';
import { DarkroomImage } from '../components/ui/DarkroomImage';
import { playPageFlip, playPop } from '../utils/sfx';

interface ContactSheetScreenProps {
  profile: FriendProfile;
}

const RAIL_HOLES = Array.from({ length: 18 }, (_, i) => i);

function GreasePencilSelectMark({ compact }: { compact: boolean }) {
  return (
    <div
      aria-label="摄影师精选"
      className={`pointer-events-none absolute z-10 flex items-center gap-1 ${
        compact ? 'top-1 right-1' : 'top-1.5 right-1.5'
      }`}
    >
      <div className="relative flex items-center justify-center rounded-full bg-[#FCFBF8]/80">
        <svg
          width={compact ? '22' : '28'}
          height={compact ? '22' : '28'}
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M19.5 4.2C11.2 3.8 4.4 9.9 4.2 18.1C4 26.2 10.6 32.1 18.8 31.8C27.1 31.5 32.6 25.1 32 17.2C31.5 10.4 25.8 5.8 18.1 5.5"
            stroke="#C83E2B"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
        <span
          className={`editorial-mono absolute font-bold text-[#C83E2B] ${
            compact ? 'text-[7px]' : 'text-[8px]'
          }`}
        >
          ★
        </span>
      </div>
      {!compact && (
        <span className="editorial-mono -rotate-2 rounded-[1px] border border-[#C83E2B] bg-[#FCFBF8]/95 px-1 py-0.5 text-[7px] font-medium leading-none text-[#C83E2B] shadow-xs">
          SELECT
        </span>
      )}
    </div>
  );
}

export function ContactSheetScreen({ profile }: ContactSheetScreenProps) {
  const isEnfj = profile.slug === 'friend2';
  const accentGold = profile.theme?.accentGold ?? '#B5945B';
  const { photos, rolls, isDemoMode } = useMemo(
    () => loadWallPhotos(profile.slug, profile.photoWall),
    [profile.slug, profile.photoWall]
  );

  const [activeRoll, setActiveRoll] = useState<string>(rolls[0] ?? '全部');
  const [columns, setColumns] = useState<2 | 3>(2);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setActiveRoll(rolls[0] ?? '全部');
    setLightboxIndex(null);
  }, [profile.slug, rolls]);

  const filteredPhotos = useMemo(() => {
    if (activeRoll === '全部') return photos;
    return photos.filter((p) => p.roll === activeRoll);
  }, [activeRoll, photos]);

  const activePhoto: WallPhotoItem | null =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  const stepLightbox = useCallback(
    (delta: 1 | -1) => {
      playPageFlip();
      setLightboxIndex((prev) => {
        if (prev === null || filteredPhotos.length === 0) return null;
        return (prev + delta + filteredPhotos.length) % filteredPhotos.length;
      });
    },
    [filteredPhotos.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, stepLightbox]);

  const handleLightboxDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      stepLightbox(1);
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      stepLightbox(-1);
    }
  };

  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden text-[#1C1B19] ${
        isEnfj ? 'bg-sunlit-honey' : 'bg-paper-oatmeal'
      }`}
    >
      {/* Sticky Top Gallery Archive Toolbar */}
      <div
        className={`shrink-0 border-b border-[rgba(28,27,25,0.14)] px-4 pt-2.5 pb-2.5 ${
          isEnfj ? 'bg-[#F2E8D5]/95' : 'bg-[#EAE4D9]/95'
        }`}
      >
        {isEnfj && (
          <div
            aria-hidden="true"
            className="mb-2 flex h-1 w-full overflow-hidden rounded-[1px]"
          >
            <span className="flex-1 bg-[#2F6B4F]" />
            <span className="flex-1 bg-[#D48A27]" />
          </div>
        )}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            {isEnfj ? (
              <span className="text-[11px] text-[#D48A27]">☀</span>
            ) : (
              <svg
                width="13"
                height="13"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
                style={{ color: accentGold }}
              >
                <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" />
                <line x1="12.2" y1="12.2" x2="16" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="8" cy="8" r="1.3" fill="#C83E2B" />
              </svg>
            )}
            <span className="editorial-mono truncate text-[9px] text-[#706B62]">
              {isEnfj
                ? 'OUTDOOR PHOTO INDEX · 宝剑哥画册'
                : 'GALLERY ARCHIVE · 2026 CONTACT SHEET'}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {isDemoMode && (
              <span
                className="editorial-mono rounded-[2px] border px-1.5 py-0.5 text-[7.5px]"
                style={{ borderColor: accentGold, color: accentGold }}
              >
                PREVIEW
              </span>
            )}
            <span className="editorial-mono rounded-[2px] border border-[rgba(28,27,25,0.14)] bg-[#FCFBF8] px-1.5 py-0.5 text-[9px] font-medium text-[#1C1B19]">
              {filteredPhotos.length} FRAMES
            </span>
          </div>
        </div>

        {/* Filter Rolls + Column Density Toggle */}
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div
            className="no-scrollbar flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto"
            role="tablist"
            aria-label="胶片分卷筛选"
          >
            {rolls.map((roll) => {
              const active = roll === activeRoll;
              return (
                <button
                  key={roll}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playPop();
                    setActiveRoll(roll);
                    setLightboxIndex(null);
                  }}
                  className={`shrink-0 cursor-pointer border px-2.5 py-1 text-[11px] leading-tight transition-colors ${
                    isEnfj ? 'rounded-full' : 'rounded-[2px]'
                  } ${
                    active
                      ? isEnfj
                        ? 'border-[#2F6B4F] bg-[#2F6B4F] font-medium text-[#FCFBF8] shadow-[2px_2px_0px_#D48A27]'
                        : 'border-[#1C1B19] bg-[#1C1B19] font-medium text-[#F6F2EA] shadow-[2px_2px_0px_#C83E2B]'
                      : 'border-[rgba(28,27,25,0.22)] bg-transparent text-[#706B62] hover:border-[#1C1B19]/50 hover:text-[#1C1B19]'
                  }`}
                >
                  {roll}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              playPop();
              setColumns((c) => (c === 2 ? 3 : 2));
            }}
            aria-label={`切换到 ${columns === 2 ? 3 : 2} 列排版`}
            className="editorial-mono flex h-[28px] shrink-0 cursor-pointer items-center gap-1 rounded-[2px] border border-[rgba(28,27,25,0.24)] bg-[#FCFBF8] px-2 text-[9.5px] text-[#1C1B19] transition-colors hover:border-[#1C1B19]"
          >
            {columns === 2 ? (
              <>
                <Columns2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>2列</span>
              </>
            ) : (
              <>
                <Columns3 className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>3列</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Scrollable Sunlit Gallery Archive Masonry (Left binder rail for friend1, full-bleed open canvas for friend2) */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {!isEnfj && (
          <aside
            aria-hidden="true"
            className="flex w-4 shrink-0 flex-col items-center justify-around border-r border-[rgba(28,27,25,0.12)] bg-[#E2DBD0] py-2"
          >
            {RAIL_HOLES.map((slot) => (
              <span
                key={slot}
                className="block h-2.5 w-1.5 rounded-[1px] border border-[rgba(28,27,25,0.16)] bg-[#F6F2EA]"
              />
            ))}
          </aside>
        )}

        <div className="no-scrollbar min-w-0 flex-1 overflow-y-auto overscroll-contain px-3 pt-3 pb-10">
          {filteredPhotos.length === 0 ? (
            <div className="flex h-48 flex-col items-center justify-center border border-dashed border-[rgba(28,27,25,0.2)] text-center">
              <span className="editorial-mono text-[10px] text-[#706B62]">
                NO FRAMES IN THIS ROLL
              </span>
              <span className="mt-1 text-[11.5px] text-[#706B62]">
                当前分卷暂未匹配到照片
              </span>
            </div>
          ) : (
            <div className={columns === 2 ? 'columns-2 gap-2.5' : 'columns-3 gap-2'}>
              {filteredPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => {
                    playPop();
                    setLightboxIndex(idx);
                  }}
                  className={`mb-2.5 block w-full cursor-pointer break-inside-avoid rounded-[2px] border bg-[#FCFBF8] p-1.5 pb-2 text-left shadow-[0_6px_18px_rgba(28,27,25,0.06)] transition-all hover:border-[#1C1B19]/40 focus:outline-none ${
                    photo.isPick
                      ? 'border-[#C83E2B]/55'
                      : 'border-[rgba(28,27,25,0.12)]'
                  }`}
                >
                  <div className="relative w-full overflow-hidden">
                    <DarkroomImage
                      src={photo.src}
                      alt={photo.caption}
                      aspectLabel={photo.aspectLabel ?? 'ORIG'}
                      filenameHint={photo.filename}
                      preserveAspect={!photo.isPlaceholder}
                      placeholderAspectClass={photo.aspectClass ?? 'aspect-[3/4]'}
                      loading="lazy"
                      decoding="async"
                      compact={columns === 3}
                      hideTopMeta
                      className="w-full"
                    />
                    {photo.isPick && (
                      <GreasePencilSelectMark compact={columns === 3} />
                    )}
                  </div>

                  <div className="mt-1.5 flex items-center justify-between gap-1 px-0.5">
                    <span className="editorial-mono text-[9px] leading-none text-[#706B62]">
                      ▶ {photo.frameCode}
                    </span>
                    {columns === 2 ? (
                      <span
                        className={`truncate text-[9px] leading-none ${
                          photo.isPick ? 'font-medium text-[#C83E2B]' : 'text-[#706B62]/85'
                        }`}
                      >
                        {photo.isPick ? '★ 封面候选' : photo.roll}
                      </span>
                    ) : (
                      photo.isPick && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#C83E2B]"
                        />
                      )
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Bottom 36px Paper Fade Hint */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-9 bg-gradient-to-t to-transparent ${
            isEnfj
              ? 'from-[#F2E8D5] via-[#F2E8D5]/85'
              : 'from-[#EAE4D9] via-[#EAE4D9]/85'
          }`}
        />
      </div>

      {/* Sunlit Warm-White Frosted Gallery Lightbox Modal via Portal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activePhoto && lightboxIndex !== null && (
              <motion.div
                key="contact-lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setLightboxIndex(null)}
                className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#F6F2EA]/[0.985] px-4 pt-4 pb-5 text-[#1C1B19] backdrop-blur-md"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="mx-auto flex w-full max-w-[430px] shrink-0 items-center justify-between border-b border-[rgba(28,27,25,0.14)] pb-2.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="editorial-mono text-[10px] font-medium text-[#1C1B19]">
                      ▶ {activePhoto.frameCode}
                    </span>
                    <span className="editorial-mono text-[10px] text-[#706B62]">
                      · {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                      {String(filteredPhotos.length).padStart(2, '0')}
                    </span>
                    {activePhoto.isPick && (
                      <span className="editorial-mono rounded-[2px] border border-[#C83E2B] bg-[#C83E2B]/10 px-1.5 py-0.5 text-[8px] font-medium text-[#C83E2B]">
                        ★ SELECT
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="关闭灯箱"
                    className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-end text-[#1C1B19] transition-opacity hover:opacity-65"
                  >
                    <X className="h-5 w-5" strokeWidth={1.6} />
                  </button>
                </div>

                <div className="mx-auto flex min-h-0 w-full max-w-[430px] flex-1 items-center justify-center overflow-hidden py-3">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePhoto.id}
                      onClick={(e) => e.stopPropagation()}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.45}
                      onDragEnd={handleLightboxDragEnd}
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="flex max-h-full w-full cursor-grab items-center justify-center touch-pan-y active:cursor-grabbing"
                    >
                      {activePhoto.isPlaceholder ? (
                        <div
                          className={`w-[min(320px,82vw)] max-h-[64dvh] rounded-[2px] border border-[rgba(28,27,25,0.14)] bg-[#FCFBF8] p-2 shadow-[0_14px_38px_rgba(28,27,25,0.12)] ${
                            activePhoto.aspectClass ?? 'aspect-[3/4]'
                          }`}
                        >
                          <DarkroomImage
                            src=""
                            alt={activePhoto.caption}
                            aspectLabel={activePhoto.aspectLabel ?? '3:4'}
                            filenameHint={activePhoto.filename}
                            className="h-full w-full"
                          />
                        </div>
                      ) : (
                        <div className="rounded-[2px] border border-[rgba(28,27,25,0.12)] bg-[#FCFBF8] p-2 shadow-[0_16px_44px_rgba(28,27,25,0.14)]">
                          <img
                            src={activePhoto.src}
                            alt={activePhoto.caption}
                            draggable={false}
                            className="block max-h-[66dvh] max-w-full object-contain select-none"
                          />
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="mx-auto w-full max-w-[430px] shrink-0 border-t border-[rgba(28,27,25,0.14)] pt-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="editorial-mono text-[9.5px] font-medium"
                      style={{ color: accentGold }}
                    >
                      ROLL · {activePhoto.roll}
                    </span>
                    <span className="editorial-mono text-[9px] text-[#706B62]">
                      {activePhoto.exif}
                    </span>
                  </div>

                  <p className="mt-1.5 text-[13px] leading-[1.65] text-[#1C1B19]">
                    {activePhoto.caption}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      className="editorial-mono flex min-h-[40px] flex-1 cursor-pointer items-center justify-center rounded-[2px] border border-[rgba(28,27,25,0.28)] bg-[#FCFBF8] text-[10px] text-[#1C1B19] transition-colors hover:bg-[#1C1B19] hover:text-[#F6F2EA]"
                    >
                      ← 上一张
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      className="editorial-mono flex min-h-[40px] flex-1 cursor-pointer items-center justify-center rounded-[2px] border border-[rgba(28,27,25,0.28)] bg-[#FCFBF8] text-[10px] text-[#1C1B19] transition-colors hover:bg-[#1C1B19] hover:text-[#F6F2EA]"
                    >
                      下一张 →
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
