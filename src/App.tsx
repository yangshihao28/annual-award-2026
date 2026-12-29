import { useCallback, useEffect, useRef, useState } from 'react';
import { resolveProfileFromHash } from './data';
import { MagazineShell, type ScreenMeta } from './components/shell/MagazineShell';
import { CoverScreen } from './screens/CoverScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { ChronicleScreen } from './screens/ChronicleScreen';
import { PhotoStackScreen } from './screens/PhotoStackScreen';
import { ContactSheetScreen } from './screens/ContactSheetScreen';
import { GptColumnScreen } from './screens/GptColumnScreen';
import { DrinkAuditScreen } from './screens/DrinkAuditScreen';
import { AwardCardScreen } from './screens/AwardCardScreen';

const SCREENS: ScreenMeta[] = [
  { index: 0, code: '00', label: 'COVER', theme: 'dark' },
  { index: 1, code: '01', label: 'PROFILE', theme: 'light' },
  { index: 2, code: '02', label: 'CHRONICLE', theme: 'light' },
  { index: 3, code: '03', label: 'FEATURE', theme: 'dark' },
  { index: 4, code: '04', label: 'CONTACT SHEET', theme: 'dark' },
  { index: 5, code: '05', label: 'Q&A COLUMN', theme: 'light' },
  { index: 6, code: '06', label: 'FIELD AUDIT', theme: 'light' },
  { index: 7, code: '07', label: 'ANNUAL AWARD', theme: 'dark' },
];

export default function App() {
  const [routeHash, setRouteHash] = useState(() => window.location.hash);
  // Derive profile directly from hash so Vite HMR updates to friend1.ts/friend2.ts appear immediately
  const profile = resolveProfileFromHash(routeHash);
  const [currentIndex, setCurrentIndex] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioAvailable, setAudioAvailable] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Sync Hash Route (#/friend1, #/friend2)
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
    const audio = audioRef.current;
    if (audio) {
      audio
        .play()
        .then(() => {
          setAudioAvailable(true);
          setIsPlaying(true);
        })
        .catch(() => {
          // Silently ignore if audio file does not exist yet or playback blocked
        });
    }
    setCurrentIndex(1);
  }, []);

  const handleToggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audioAvailable) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [audioAvailable, isPlaying]);

  const renderInnerScreen = () => {
    switch (currentIndex) {
      case 1:
        return <ProfileScreen profile={profile} />;
      case 2:
        return <ChronicleScreen profile={profile} />;
      case 3:
        return <PhotoStackScreen profile={profile} />;
      case 4:
        return <ContactSheetScreen profile={profile} />;
      case 5:
        return <GptColumnScreen profile={profile} />;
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
        ref={audioRef}
        src={profile.bgmSrc}
        loop
        preload="metadata"
        onCanPlay={() => setAudioAvailable(true)}
        onError={() => {
          setAudioAvailable(false);
          setIsPlaying(false);
        }}
        onEnded={() => setIsPlaying(false)}
      />

      <MagazineShell
        screens={SCREENS}
        currentIndex={currentIndex}
        onNavigate={setCurrentIndex}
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
