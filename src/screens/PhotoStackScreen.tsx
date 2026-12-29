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
import { playPop, playShutter } from '../utils/sfx';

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
        className="pointer-events-none absolute top-1.5 left-1.5 z-10 h-2.5 w-2.5 border-t-2 border-l-2 border-[#1C1B19]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 right-1.5 z-10 h-2.5 w-2.5 border-t-2 border-r-2 border-[#1C1B19]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-1.5 z-10 h-2.5 w-2.5 border-b-2 border-l-2 border-[#1C1B19]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 bottom-1.5 z-10 h-2.5 w-2.5 border-r-2 border-b-2 border-[#1C1B19]/60"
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
      playShutter();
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
      initial={{ scale: 0.96, y: 6, opacity: 0.94 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      className="absolute w-[min(276px,74vw)] cursor-grab touch-none rounded-[2px] border border-[rgba(28,27,25,0.12)] bg-[#FCFBF8] p-2.5 pb-3 text-[#1C1B19] shadow-[0_14px_34px_rgba(28,27,25,0.13)] active:cursor-grabbing"
    >
      <div className="relative aspect-[4/5] max-h-[36dvh] w-full overflow-hidden bg-[#E3DDD0]">
        <PhotoCorners />
        <DarkroomImage
          src={photo.image}
          alt={photo.caption}
          aspectLabel="4:5"
          filenameHint={`stack-${String(originalIndex + 1).padStart(2, '0')}.webp`}
          className="h-full w-full"
        />
      </div>

      <div className="mt-2.5 border-t border-[rgba(28,27,25,0.12)] pt-2">
        <div className="flex items-center justify-between gap-1.5">
          <span className="editorial-mono truncate text-[7.6px] font-medium tracking-[0.06em] text-[#706B62]">
            {photo.frameCode} · {photo.exif}
          </span>
          <span aria-hidden="true" className="flex shrink-0 items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C83E2B]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#B5945B]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#1C1B19]" />
          </span>
        </div>
        <p className="mt-1 line-clamp-2 text-[11.5px] leading-[1.55] text-[#1C1B19]">
          {photo.caption}
        </p>
        <div className="mt-1 flex items-center justify-between">
          <span className="editorial-mono text-[8px] text-[#706B62]">
            {photo.location}
          </span>
          <span className="editorial-mono text-[8px] text-[#C83E2B]">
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
  const accentGold = profile.theme?.accentGold ?? '#B5945B';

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
    playPop();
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
    <div className="bg-paper-oatmeal relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-3 text-[#1C1B19]">
      {/* Rotating stamp peeking behind lower-right of stack */}
      <RotatingSeal
        idSuffix="stack-chupian"
        ringText="★ 100% 出片率 · 废片退散 · FRAME BY FRAME · "
        centerTop="出片"
        centerBottom="MAX"
        color={accentGold}
        size={78}
        className="absolute right-1 bottom-16 z-0 opacity-75"
      />

      {/* Asymmetric Editorial Feature Header */}
      <div className="relative z-10 shrink-0">
        <div className="flex items-end justify-between gap-2 border-b border-[rgba(28,27,25,0.14)] pb-2">
          <div className="flex items-center gap-2">
            <h2 className="editorial-title -rotate-2 text-[36px] leading-none font-bold text-[#1C1B19]">
              {photoFeature.keywordCn}
            </h2>
            <CameraFlashDoodle color="#1C1B19" className="h-9 w-11 opacity-85" />
          </div>

          <div className="text-right">
            <span
              className="editorial-mono block text-[8.5px] font-medium"
              style={{ color: accentGold }}
            >
              KEYWORD OF 2026
            </span>
            <span className="font-display block text-[16px] leading-tight tracking-[0.06em] text-[#1C1B19]/90 italic">
              {photoFeature.keywordEn}
            </span>
          </div>
        </div>

        {/* Playful editorial speech-callout ribbon */}
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-[2px] border border-[#C83E2B]/45 bg-[#FCFBF8] px-2.5 py-1 -rotate-[0.6deg] shadow-[2px_2px_0px_rgba(200,62,43,0.15)]">
          <span className="editorial-mono text-[8px] font-medium text-[#C83E2B]">
            QUOTE
          </span>
          <p className="text-[11.5px] text-[#1C1B19]">{photoFeature.intro}</p>
        </div>
      </div>

      {/* Central Draggable Bright-White Polaroid Stack */}
      <div className="relative z-10 my-2 flex min-h-0 flex-1 items-center justify-center">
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
              className="pointer-events-none absolute top-1 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-[2px] border border-[#1C1B19] bg-[#1C1B19] px-2.5 py-1 text-[10.5px] font-medium text-[#F6F2EA] shadow-[2px_2px_0px_#C83E2B]"
            >
              {memeToast.text}
            </motion.div>
          )}
        </AnimatePresence>

        <SparkleCluster
          color="#C83E2B"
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
                  opacity: Math.max(0.55, 1 - stackDepth * 0.15),
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                style={{ zIndex: 20 - stackDepth }}
                className="pointer-events-none absolute w-[min(276px,74vw)] rounded-[2px] border border-[rgba(28,27,25,0.1)] bg-[#FCFBF8] p-2.5 pb-3 text-[#1C1B19] shadow-[0_10px_24px_rgba(28,27,25,0.08)]"
              >
                <div className="aspect-[4/5] max-h-[36dvh] w-full overflow-hidden bg-[#E3DDD0]">
                  <DarkroomImage
                    src={photo.image}
                    alt={photo.caption}
                    aspectLabel="4:5"
                    filenameHint={`stack-${String(origIdx + 1).padStart(2, '0')}.webp`}
                    className="h-full w-full"
                  />
                </div>
                <div className="mt-2.5 border-t border-[rgba(28,27,25,0.12)] pt-2">
                  <span className="editorial-mono block truncate text-[7.6px] text-[#706B62]">
                    {photo.frameCode} · {photo.exif}
                  </span>
                  <p className="mt-1 line-clamp-2 text-[11.5px] leading-[1.55] text-[#1C1B19]">
                    {photo.caption}
                  </p>
                  <span className="editorial-mono mt-1 block text-[8px] text-[#706B62]">
                    {photo.location}
                  </span>
                </div>
              </motion.div>
            );
          })}
      </div>

      {/* Bottom Counter & Tap Fallback */}
      <div className="relative z-10 flex shrink-0 items-center justify-between border-t border-[rgba(28,27,25,0.14)] pt-2.5">
        <div>
          <span className="editorial-mono block text-[10px] font-medium text-[#1C1B19]">
            FRAME {String(topOrigIndex + 1).padStart(2, '0')} /{' '}
            {String(photos.length).padStart(2, '0')}
          </span>
          <span className="editorial-mono text-[8.5px] text-[#706B62]">
            ← 左右拖拽甩飞相卡 →
          </span>
        </div>

        <button
          type="button"
          onClick={() => externalFlingRef.current?.(-1)}
          className="editorial-mono min-h-[38px] cursor-pointer rounded-[2px] border border-[#1C1B19] bg-[#1C1B19] px-3 py-1.5 text-[10px] text-[#F6F2EA] shadow-[2px_2px_0px_#B5945B] transition-opacity hover:opacity-85 active:translate-x-[1px] active:translate-y-[1px]"
        >
          下一张 →
        </button>
      </div>
    </div>
  );
}
