import { useCallback, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from 'framer-motion';
import type { FriendProfile, PhotoCardItem } from '../types/profile';
import { DarkroomImage } from '../components/ui/DarkroomImage';
import {
  CameraFlashDoodle,
  RotatingSeal,
  SparkleCluster,
} from '../components/ui/ZineDoodles';

interface PhotoStackScreenProps {
  profile: FriendProfile;
}

const STACK_ANGLES = [0, -3.4, 2.4, -1.8, 2.8];
const STACK_SCALES = [1, 0.95, 0.9, 0.86, 0.82];
const STACK_Y_OFFSETS = [0, 7, 14, 20, 24];
const SHUTTER_MEMES = [
  '人生照片 +1 ✦',
  '氛围感直接拿捏!',
  '主打一个零废片 ★',
  '这构图太权威了!',
  '松弛感天花板!',
];

function PhotoCorners() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 left-1.5 z-10 h-2.5 w-2.5 border-t-2 border-l-2 border-[#161614]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 right-1.5 z-10 h-2.5 w-2.5 border-t-2 border-r-2 border-[#161614]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-1.5 z-10 h-2.5 w-2.5 border-b-2 border-l-2 border-[#161614]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 bottom-1.5 z-10 h-2.5 w-2.5 border-r-2 border-b-2 border-[#161614]/70"
      />
    </>
  );
}

interface TopDraggableCardProps {
  photo: PhotoCardItem;
  originalIndex: number;
  onDismiss: (direction: 1 | -1) => void;
  externalFlingRef: React.MutableRefObject<((dir: 1 | -1) => void) | null>;
}

function TopDraggableCard({
  photo,
  originalIndex,
  onDismiss,
  externalFlingRef,
}: TopDraggableCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-14, 14]);
  const [isLeaving, setIsLeaving] = useState(false);

  const triggerFling = useCallback(
    (direction: 1 | -1) => {
      if (isLeaving) return;
      setIsLeaving(true);
      animate(x, direction * 440, {
        duration: 0.28,
        ease: [0.32, 0.72, 0, 1],
        onComplete: () => {
          onDismiss(direction);
        },
      });
    },
    [isLeaving, onDismiss, x]
  );

  externalFlingRef.current = triggerFling;

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (Math.abs(info.offset.x) > 85 || Math.abs(info.velocity.x) > 450) {
      const dir: 1 | -1 = info.offset.x >= 0 ? 1 : -1;
      triggerFling(dir);
    } else {
      animate(x, 0, { type: 'spring', stiffness: 420, damping: 28 });
    }
  };

  return (
    <motion.div
      style={{ x, rotate, zIndex: 30 }}
      drag={isLeaving ? false : 'x'}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.85}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 1.02 }}
      initial={{ scale: 0.96, y: 6, opacity: 0.92 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      className="absolute w-[min(276px,74vw)] cursor-grab touch-none rounded-[2px] bg-[#F5F1E8] p-2.5 pb-3 text-[#161614] shadow-[0_22px_46px_rgba(0,0,0,0.62)] active:cursor-grabbing"
    >
      <div className="relative aspect-[4/5] max-h-[36dvh] w-full overflow-hidden bg-[#141413]">
        <PhotoCorners />
        <DarkroomImage
          src={photo.image}
          alt={photo.caption}
          aspectLabel="4:5"
          filenameHint={`stack-${String(originalIndex + 1).padStart(2, '0')}.webp`}
          className="h-full w-full"
        />
      </div>

      <div className="mt-2.5 border-t border-[rgba(22,22,20,0.12)] pt-2">
        <div className="flex items-center justify-between gap-1.5">
          <span className="editorial-mono truncate text-[7.6px] font-medium tracking-[0.06em] text-[#6E6A62]">
            {photo.frameCode} · {photo.exif}
          </span>
          {/* Print registration calibration dots */}
          <span aria-hidden="true" className="flex shrink-0 items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#CC3A28]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#C4A472]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#161614]" />
          </span>
        </div>
        <p className="mt-1 line-clamp-2 text-[11.5px] leading-[1.55] text-[#161614]">
          {photo.caption}
        </p>
        <div className="mt-1 flex items-center justify-between">
          <span className="editorial-mono text-[8px] text-[#6E6A62]/80">
            {photo.location}
          </span>
          <span className="editorial-mono text-[8px] text-[#CC3A28]">
            ★ GOOD FRAME
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function PhotoStackScreen({ profile }: PhotoStackScreenProps) {
  const { photoFeature } = profile;
  const photos = photoFeature.photos;

  const [order, setOrder] = useState<number[]>(() => photos.map((_, i) => i));
  const [memeToast, setMemeToast] = useState<{ id: number; text: string } | null>(
    null
  );
  const externalFlingRef = useRef<((dir: 1 | -1) => void) | null>(null);

  const handleDismiss = useCallback(() => {
    setOrder((prev) => {
      if (prev.length <= 1) return prev;
      const [first, ...rest] = prev;
      return [...rest, first];
    });
    setMemeToast((prev) => {
      const nextId = (prev?.id ?? 0) + 1;
      return {
        id: nextId,
        text: SHUTTER_MEMES[(nextId - 1) % SHUTTER_MEMES.length],
      };
    });
  }, []);

  const topOrigIndex = order[0] ?? 0;

  return (
    <div className="bg-darkroom-grid relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3 text-[#EDE9E0]">
      {/* Rotating darkroom stamp peeking behind lower-right of stack (clear of header) */}
      <RotatingSeal
        idSuffix="stack-chupian"
        ringText="★ 100% 出片率 · 废片退散 · FRAME BY FRAME · "
        centerTop="出片"
        centerBottom="MAX"
        color="#C4A472"
        size={78}
        className="absolute right-1 bottom-16 z-0 opacity-65"
      />

      {/* Asymmetric Editorial Feature Header */}
      <div className="relative z-10 shrink-0">
        <div className="flex items-end justify-between gap-2 border-b border-[rgba(237,233,224,0.16)] pb-2">
          <div className="flex items-center gap-2">
            <h2 className="editorial-title -rotate-2 text-[36px] leading-none font-bold text-[#EDE9E0]">
              {photoFeature.keywordCn}
            </h2>
            <CameraFlashDoodle color="#C4A472" className="h-9 w-11" />
          </div>

          <div className="text-right">
            <span className="editorial-mono block text-[8.5px] text-[#C4A472]">
              KEYWORD OF 2026
            </span>
            <span className="font-display block text-[16px] leading-tight tracking-[0.06em] text-[#EDE9E0]/90 italic">
              {photoFeature.keywordEn}
            </span>
          </div>
        </div>

        {/* Playful editorial speech-callout ribbon */}
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-[2px] border border-[#CC3A28]/55 bg-[#CC3A28]/12 px-2.5 py-1 -rotate-[0.6deg]">
          <span className="editorial-mono text-[8px] text-[#CC3A28]">QUOTE</span>
          <p className="text-[11.5px] text-[#EDE9E0]/90">{photoFeature.intro}</p>
        </div>
      </div>

      {/* Central Draggable 35mm / Polaroid Stack */}
      <div className="relative z-10 my-2 flex min-h-0 flex-1 items-center justify-center">
        {/* Playful meme reaction toast on card fling */}
        <AnimatePresence>
          {memeToast && (
            <motion.div
              key={memeToast.id}
              initial={{ opacity: 0, y: 12, scale: 0.86, rotate: -4 }}
              animate={{ opacity: [0, 1, 1, 0], y: -22, scale: 1 }}
              transition={{ duration: 1.15, times: [0, 0.16, 0.72, 1] }}
              onAnimationComplete={() =>
                setMemeToast((prev) => (prev?.id === memeToast.id ? null : prev))
              }
              className="pointer-events-none absolute top-1 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-[2px] border border-[#CC3A28] bg-[#0E0E0D]/92 px-2.5 py-1 text-[10.5px] font-medium text-[#EDE9E0] shadow-[2px_2px_0px_#CC3A28]"
            >
              {memeToast.text}
            </motion.div>
          )}
        </AnimatePresence>

        <SparkleCluster
          color="#CC3A28"
          className="pointer-events-none absolute bottom-3 left-0 h-8 w-8 opacity-75"
        />

        {order
          .slice(0, 4)
          .reverse()
          .map((origIdx, revPosition, visibleArr) => {
            const stackDepth = visibleArr.length - 1 - revPosition;
            const photo = photos[origIdx];
            if (!photo) return null;

            if (stackDepth === 0) {
              return (
                <TopDraggableCard
                  key={photo.id}
                  photo={photo}
                  originalIndex={origIdx}
                  onDismiss={handleDismiss}
                  externalFlingRef={externalFlingRef}
                />
              );
            }

            const angle = STACK_ANGLES[stackDepth] ?? 0;
            const scale = STACK_SCALES[stackDepth] ?? 0.85;
            const yOffset = STACK_Y_OFFSETS[stackDepth] ?? 16;

            return (
              <motion.div
                key={photo.id}
                aria-hidden="true"
                animate={{
                  rotate: angle,
                  scale,
                  y: yOffset,
                  opacity: Math.max(0.45, 1 - stackDepth * 0.18),
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                style={{ zIndex: 20 - stackDepth }}
                className="pointer-events-none absolute w-[min(276px,74vw)] rounded-[2px] bg-[#F5F1E8] p-2.5 pb-3 text-[#161614] shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
              >
                <div className="aspect-[4/5] max-h-[36dvh] w-full overflow-hidden bg-[#141413]">
                  <DarkroomImage
                    src={photo.image}
                    alt={photo.caption}
                    aspectLabel="4:5"
                    filenameHint={`stack-${String(origIdx + 1).padStart(2, '0')}.webp`}
                    className="h-full w-full"
                  />
                </div>
                <div className="mt-2.5 border-t border-[rgba(22,22,20,0.12)] pt-2">
                  <span className="editorial-mono block truncate text-[8.5px] text-[#6E6A62]">
                    {photo.frameCode} · {photo.exif}
                  </span>
                  <p className="mt-1 line-clamp-2 text-[11.5px] leading-[1.55] text-[#161614]">
                    {photo.caption}
                  </p>
                  <span className="editorial-mono mt-1 block text-[8px] text-[#6E6A62]/80">
                    {photo.location}
                  </span>
                </div>
              </motion.div>
            );
          })}
      </div>

      {/* Bottom Counter & Tap Fallback */}
      <div className="relative z-10 flex shrink-0 items-center justify-between border-t border-[rgba(237,233,224,0.16)] pt-2.5">
        <div>
          <span className="editorial-mono block text-[10px] text-[#EDE9E0]">
            FRAME {String(topOrigIndex + 1).padStart(2, '0')} /{' '}
            {String(photos.length).padStart(2, '0')}
          </span>
          <span className="editorial-mono text-[8.5px] text-[#8E897F]">
            ← 左右拖拽甩飞相卡 →
          </span>
        </div>

        <button
          type="button"
          onClick={() => externalFlingRef.current?.(-1)}
          className="editorial-mono min-h-[38px] cursor-pointer rounded-[2px] border border-[#EDE9E0] bg-transparent px-3 py-1.5 text-[10px] text-[#EDE9E0] shadow-[2px_2px_0px_#C4A472] transition-colors hover:bg-[#EDE9E0] hover:text-[#0E0E0D] active:bg-[#EDE9E0] active:text-[#0E0E0D]"
        >
          下一张 →
        </button>
      </div>
    </div>
  );
}
