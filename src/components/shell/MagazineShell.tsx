import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CropMarks } from '../ui/CropMarks';
import { FilmGrainOverlay } from '../ui/FilmGrainOverlay';

export interface ScreenMeta {
  index: number;
  code: string;
  label: string;
  paper: 'ivory' | 'oatmeal';
}

interface MagazineShellProps {
  screens: ScreenMeta[];
  currentIndex: number;
  onNavigate: (index: number) => void;
  accentColor: string;
  edition?: 'infp' | 'enfj';
  audioAvailable: boolean;
  isPlaying: boolean;
  onToggleAudio: () => void;
  coverNode: ReactNode;
  children: ReactNode;
}

export function MagazineShell({
  screens,
  currentIndex,
  onNavigate,
  accentColor,
  edition = 'infp',
  audioAvailable,
  isPlaying,
  onToggleAudio,
  coverNode,
  children,
}: MagazineShellProps) {
  const isCover = currentIndex === 0;
  const isEnfj = edition === 'enfj';
  const currentScreen = screens[currentIndex] ?? screens[0];
  const isHeavy = currentScreen.paper === 'oatmeal';
  const totalScreens = screens.length;
  const pageDisplay = `${String(currentIndex + 1).padStart(2, '0')} / ${String(
    totalScreens
  ).padStart(2, '0')}`;
  const progressRatio = (currentIndex + 1) / totalScreens;

  const surfaceClass = isEnfj
    ? isHeavy
      ? 'bg-[#F2E8D5]'
      : 'bg-[#FBF6EC]'
    : isHeavy
      ? 'bg-[#EAE4D9]'
      : 'bg-[#F6F2EA]';

  const handlePrev = () => {
    if (currentIndex > 0) {
      onNavigate(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < totalScreens - 1) {
      onNavigate(currentIndex + 1);
    } else {
      onNavigate(0);
    }
  };

  return (
    <div className="magazine-desk">
      <div
        className={`magazine-viewport flex flex-col text-[#1C1B19] transition-colors duration-400 ${surfaceClass}`}
      >
        <FilmGrainOverlay />
        <CropMarks />

        {/* Screen 00 Slipcase Cover Curtain */}
        <AnimatePresence initial={false}>
          {isCover && (
            <motion.div
              key="cover-curtain"
              initial={{ y: '-100%' }}
              animate={{ y: '0%' }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute inset-0 z-20 h-full w-full overflow-hidden text-[#1C1B19] ${
                isEnfj ? 'bg-[#F2E8D5]' : 'bg-[#EAE4D9]'
              }`}
            >
              {coverNode}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sunlit Editorial Header Bar (Screens 01 - 07) */}
        <header
          className={`relative z-10 flex h-11 shrink-0 items-center justify-between border-b px-5 transition-colors duration-400 ${
            isEnfj
              ? 'border-[#1C1B19]/20'
              : 'border-[rgba(28,27,25,0.14)]'
          } ${surfaceClass}`}
        >
          <div className="flex items-center gap-2">
            {isEnfj && (
              <span
                aria-hidden="true"
                className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#D48A27]/18 text-[10px] text-[#D48A27]"
              >
                ☀
              </span>
            )}
            <span className="editorial-mono text-[10px] font-medium tracking-[0.14em] text-[#1C1B19]">
              {pageDisplay}
            </span>
            <span className="editorial-mono text-[10px] text-[#706B62]">·</span>
            <span
              className={`editorial-mono text-[10px] ${
                isEnfj ? 'font-medium text-[#2F6B4F]' : 'text-[#706B62]'
              }`}
            >
              {currentScreen.label}
            </span>
          </div>

          {audioAvailable ? (
            <button
              type="button"
              onClick={onToggleAudio}
              aria-label={isPlaying ? '暂停背景音乐' : '播放背景音乐'}
              className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-end gap-[3px] pr-0.5 text-[#1C1B19] transition-opacity hover:opacity-70"
            >
              <span className="editorial-mono mr-1.5 text-[9px] text-[#706B62]">
                {isPlaying ? 'BGM' : 'MUTE'}
              </span>
              {[0, 1, 2].map((barIdx) => (
                <motion.span
                  key={barIdx}
                  className="block w-[1.5px] origin-bottom"
                  style={{
                    backgroundColor:
                      isEnfj && isPlaying ? '#2F6B4F' : '#1C1B19',
                  }}
                  animate={
                    isPlaying
                      ? {
                          height:
                            barIdx === 0
                              ? ['6px', '12px', '7px']
                              : barIdx === 1
                                ? ['11px', '5px', '13px']
                                : ['7px', '10px', '5px'],
                        }
                      : { height: barIdx === 1 ? '6px' : '4px' }
                  }
                  transition={
                    isPlaying
                      ? {
                          duration: 0.72 + barIdx * 0.14,
                          repeat: Infinity,
                          repeatType: 'mirror',
                          ease: 'easeInOut',
                        }
                      : { duration: 0.2 }
                  }
                />
              ))}
            </button>
          ) : (
            <span className="editorial-mono text-[9px] text-[#706B62]">
              {isEnfj ? 'ENFJ · NO.04' : '2026 ANNUAL'}
            </span>
          )}

          {/* Theme-accent hairline progress bar */}
          <motion.div
            aria-hidden="true"
            className="absolute right-0 -bottom-[1px] left-0 h-[2px] origin-left"
            style={{ backgroundColor: accentColor }}
            initial={false}
            animate={{ scaleX: progressRatio }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          />
        </header>

        {/* Active Screen Viewport */}
        <main className="relative z-10 min-h-0 flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            {!isCover && (
              <motion.section
                key={`screen-${edition}-${currentIndex}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full overflow-hidden"
              >
                {children}
              </motion.section>
            )}
          </AnimatePresence>
        </main>

        {/* Bottom Editorial Pagination Bar (Screens 01 - 07) */}
        {!isCover && (
          <nav
            aria-label="特刊翻页导航"
            className={`relative z-10 flex h-14 shrink-0 items-center justify-between border-t px-4 transition-colors duration-400 ${
              isEnfj
                ? 'border-[#1C1B19]/20'
                : 'border-[rgba(28,27,25,0.14)]'
            } ${surfaceClass}`}
          >
            <button
              type="button"
              onClick={handlePrev}
              className="editorial-mono flex min-h-[44px] min-w-[64px] cursor-pointer items-center justify-start text-[10px] text-[#1C1B19] transition-opacity active:opacity-50"
            >
              ← PREV
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="页面进度">
              {screens.map((s) => {
                const isActive = s.index === currentIndex;
                return (
                  <button
                    key={s.code}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`前往第 ${s.index + 1} 页：${s.label}`}
                    onClick={() => onNavigate(s.index)}
                    className="flex h-[32px] cursor-pointer items-center justify-center px-0.5"
                  >
                    {isEnfj ? (
                      <span
                        className="block transition-all duration-300"
                        style={{
                          width: isActive ? '8px' : '5px',
                          height: isActive ? '8px' : '5px',
                          transform: isActive ? 'rotate(45deg)' : 'rotate(0deg)',
                          backgroundColor: isActive
                            ? '#D48A27'
                            : 'rgba(47, 107, 79, 0.28)',
                        }}
                      />
                    ) : (
                      <span
                        className="block h-[3px] transition-all duration-300"
                        style={{
                          width: isActive ? '16px' : '4px',
                          backgroundColor: isActive
                            ? accentColor
                            : 'rgba(28, 27, 25, 0.22)',
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="editorial-mono flex min-h-[44px] min-w-[64px] cursor-pointer items-center justify-end text-[10px] text-[#1C1B19] transition-opacity active:opacity-50"
            >
              {currentIndex === totalScreens - 1 ? 'COVER ↺' : 'NEXT →'}
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
