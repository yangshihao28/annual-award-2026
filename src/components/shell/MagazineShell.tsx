import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CropMarks } from '../ui/CropMarks';
import { FilmGrainOverlay } from '../ui/FilmGrainOverlay';

export interface ScreenMeta {
  index: number;
  code: string;
  label: string;
  theme: 'dark' | 'light';
}

interface MagazineShellProps {
  screens: ScreenMeta[];
  currentIndex: number;
  onNavigate: (index: number) => void;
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
  audioAvailable,
  isPlaying,
  onToggleAudio,
  coverNode,
  children,
}: MagazineShellProps) {
  const isCover = currentIndex === 0;
  const currentScreen = screens[currentIndex] ?? screens[0];
  const isDark = currentScreen.theme === 'dark';
  const totalScreens = screens.length;
  const pageDisplay = `${String(currentIndex + 1).padStart(2, '0')} / ${String(
    totalScreens
  ).padStart(2, '0')}`;
  const progressRatio = (currentIndex + 1) / totalScreens;

  const bgClass = isDark ? 'bg-[#0E0E0D] text-[#EDE9E0]' : 'bg-[#F3EFE6] text-[#161614]';
  const borderClass = isDark
    ? 'border-[rgba(237,233,224,0.14)]'
    : 'border-[rgba(22,22,20,0.14)]';
  const mutedClass = isDark ? 'text-[#8E897F]' : 'text-[#6E6A62]';
  const activeDotBg = isDark ? 'bg-[#EDE9E0]' : 'bg-[#161614]';
  const idleDotBg = isDark ? 'bg-[#EDE9E0]/25' : 'bg-[#161614]/25';
  const progressFill = isDark ? 'bg-[#EDE9E0]' : 'bg-[#161614]';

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
        className={`magazine-viewport flex flex-col transition-colors duration-400 ${bgClass}`}
      >
        <FilmGrainOverlay />
        <CropMarks theme={currentScreen.theme} />

        {/* Screen 00 Slipcase Curtain Overlay */}
        <AnimatePresence initial={false}>
          {isCover && (
            <motion.div
              key="cover-curtain"
              initial={{ y: '-100%' }}
              animate={{ y: '0%' }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 z-20 h-full w-full overflow-hidden bg-[#0E0E0D] text-[#EDE9E0]"
            >
              {coverNode}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Inner Editorial Chrome (Screens 01 - 07) */}
        <header
          className={`relative z-10 flex h-11 shrink-0 items-center justify-between border-b px-5 transition-colors duration-400 ${borderClass}`}
        >
          <div className="flex items-center gap-2">
            <span className="editorial-mono text-[10px] font-medium tracking-[0.14em]">
              {pageDisplay}
            </span>
            <span className={`editorial-mono text-[10px] ${mutedClass}`}>·</span>
            <span className={`editorial-mono text-[10px] ${mutedClass}`}>
              {currentScreen.label}
            </span>
          </div>

          {audioAvailable ? (
            <button
              type="button"
              onClick={onToggleAudio}
              aria-label={isPlaying ? '暂停背景音乐' : '播放背景音乐'}
              className="flex min-h-[44px] min-w-[44px] items-center justify-end gap-[3px] pr-0.5 transition-opacity hover:opacity-75"
            >
              <span className={`editorial-mono mr-1.5 text-[9px] ${mutedClass}`}>
                {isPlaying ? 'BGM' : 'MUTE'}
              </span>
              {[0, 1, 2].map((barIdx) => (
                <motion.span
                  key={barIdx}
                  className={`block w-[1px] origin-bottom ${
                    isDark ? 'bg-[#EDE9E0]' : 'bg-[#161614]'
                  }`}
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
            <span className={`editorial-mono text-[9px] ${mutedClass}`}>
              2026 ANNUAL
            </span>
          )}

          {/* Hairline reading progress bar */}
          <motion.div
            aria-hidden="true"
            className={`absolute right-0 -bottom-[1px] left-0 h-[1.5px] origin-left ${progressFill}`}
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
                key={`screen-${currentIndex}`}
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
            className={`relative z-10 flex h-14 shrink-0 items-center justify-between border-t px-4 transition-colors duration-400 ${borderClass}`}
          >
            <button
              type="button"
              onClick={handlePrev}
              className="editorial-mono flex min-h-[44px] min-w-[64px] items-center justify-start text-[10px] transition-opacity active:opacity-50"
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
                    className="flex h-[32px] items-center justify-center px-0.5"
                  >
                    <span
                      className={`block h-[3px] transition-all duration-300 ${
                        isActive ? `w-4 ${activeDotBg}` : `w-[4px] ${idleDotBg}`
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="editorial-mono flex min-h-[44px] min-w-[64px] items-center justify-end text-[10px] transition-opacity active:opacity-50"
            >
              {currentIndex === totalScreens - 1 ? 'COVER ↺' : 'NEXT →'}
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
