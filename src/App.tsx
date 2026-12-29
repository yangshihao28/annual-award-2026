import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { resolveProfileFromHash } from './data';
import { MagazineShell, type ScreenMeta } from './components/shell/MagazineShell';
import { CoverScreen } from './screens/CoverScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { ChronicleScreen } from './screens/ChronicleScreen';
import { PhotoStackScreen } from './screens/PhotoStackScreen';
import { NikonViewfinderScreen } from './screens/NikonViewfinderScreen';
import { ContactSheetScreen } from './screens/ContactSheetScreen';
import { GptColumnScreen } from './screens/GptColumnScreen';
import { PaddockColumnScreen } from './screens/PaddockColumnScreen';
import { DrinkAuditScreen } from './screens/DrinkAuditScreen';
import { AwardCardScreen } from './screens/AwardCardScreen';
import {
  playPageFlip,
  playUnseal,
  setSfxEnabled,
  unlockSfx,
} from './utils/sfx';

export default function App() {
  const [routeHash, setRouteHash] = useState(() => window.location.hash);
  const profile = resolveProfileFromHash(routeHash);
  const [currentIndex, setCurrentIndex] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioAvailable, setAudioAvailable] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const screens: ScreenMeta[] = useMemo(() => {
    const isNikon = profile.featureMode === 'nikon-viewfinder';
    const isPaddock = profile.columnMode === 'paddock-vip';
    return [
      { index: 0, code: '00', label: 'COVER', paper: 'oatmeal' },
      { index: 1, code: '01', label: 'PROFILE', paper: 'ivory' },
      { index: 2, code: '02', label: 'CHRONICLE', paper: 'ivory' },
      {
        index: 3,
        code: '03',
        label: isNikon ? 'NIKON FINDER' : 'FEATURE',
        paper: 'oatmeal',
      },
      { index: 4, code: '04', label: 'GALLERY ARCHIVE', paper: 'oatmeal' },
      {
        index: 5,
        code: '05',
        label: isPaddock ? 'PADDOCK VIP' : 'Q&A COLUMN',
        paper: 'ivory',
      },
      { index: 6, code: '06', label: 'FIELD AUDIT', paper: 'ivory' },
      { index: 7, code: '07', label: 'ANNUAL AWARD', paper: 'oatmeal' },
    ];
  }, [profile.columnMode, profile.featureMode]);

  // Sync page title per edition
  useEffect(() => {
    document.title =
      profile.slug === 'friend2'
        ? 'THE 2026 ANNUAL · 李雅琪年度颁奖特刊'
        : 'THE 2026 ANNUAL · 刘嘉欣年度颁奖特刊';
  }, [profile.slug]);

  // Sync Hash Route (#/friend1, #/friend2, #/2026/yaqi)
  useEffect(() => {
    const handleHashChange = () => {
      setRouteHash(window.location.hash);
      setCurrentIndex(0);
      setIsPlaying(false);
      setAudioAvailable(false);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Unseal cover synchronously inside user click stack (iOS / WeChat audio policy compliant)
  const handleUnseal = useCallback(() => {
    unlockSfx();
    setSfxEnabled(true);
    playUnseal();

    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.92;
      audio
        .play()
        .then(() => {
          setAudioAvailable(true);
          setIsPlaying(true);
        })
        .catch(() => {
          // Silently ignore if autoplay blocked
        });
    }
    setCurrentIndex(1);
  }, []);

  const handleNavigate = useCallback((nextIdx: number) => {
    playPageFlip();
    setCurrentIndex(nextIdx);
  }, []);

  const handleToggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audioAvailable) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setSfxEnabled(false);
    } else {
      setSfxEnabled(true);
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [audioAvailable, isPlaying]);

  const accentColor =
    profile.slug === 'friend2'
      ? profile.theme?.accentGold ?? '#D48A27'
      : profile.theme?.accentRed ?? '#C83E2B';

  const renderInnerScreen = () => {
    switch (currentIndex) {
      case 1:
        return <ProfileScreen profile={profile} />;
      case 2:
        return <ChronicleScreen profile={profile} />;
      case 3:
        return profile.featureMode === 'nikon-viewfinder' ? (
          <NikonViewfinderScreen profile={profile} />
        ) : (
          <PhotoStackScreen profile={profile} />
        );
      case 4:
        return <ContactSheetScreen profile={profile} />;
      case 5:
        return profile.columnMode === 'paddock-vip' ? (
          <PaddockColumnScreen profile={profile} />
        ) : (
          <GptColumnScreen profile={profile} />
        );
      case 6:
        return <DrinkAuditScreen profile={profile} />;
      case 7:
        return <AwardCardScreen profile={profile} />;
      default:
        return null;
    }
  };

  return (
    <>
      <audio
        key={profile.bgmSrc}
        ref={audioRef}
        src={profile.bgmSrc}
        loop
        playsInline
        preload="auto"
        onLoadedMetadata={() => setAudioAvailable(true)}
        onCanPlay={() => setAudioAvailable(true)}
        onError={() => {
          setAudioAvailable(false);
          setIsPlaying(false);
        }}
        onEnded={() => setIsPlaying(false)}
      />

      <MagazineShell
        screens={screens}
        currentIndex={currentIndex}
        onNavigate={handleNavigate}
        accentColor={accentColor}
        edition={profile.slug === 'friend2' ? 'enfj' : 'infp'}
        audioAvailable={audioAvailable}
        isPlaying={isPlaying}
        onToggleAudio={handleToggleAudio}
        coverNode={<CoverScreen profile={profile} onUnseal={handleUnseal} />}
      >
        {renderInnerScreen()}
      </MagazineShell>
    </>
  );
}
