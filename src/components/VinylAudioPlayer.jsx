import { useEffect, useState } from 'react';
import { Volume2, VolumeX, Music2 } from 'lucide-react';
import { audioManager } from '../utils/audioManager';
import { siteConfig } from '../data/siteConfig';

export default function VinylAudioPlayer({ activeTrackLabel }) {
  const [audioState, setAudioState] = useState(audioManager.getState());

  useEffect(() => {
    return audioManager.subscribe(setAudioState);
  }, []);

  const handleToggle = () => {
    if (!audioState.bgmRunning) {
      audioManager.startBgm(siteConfig.bgm.src, siteConfig.bgm.volume);
    } else {
      audioManager.toggleMute();
    }
  };

  const isPlaying = audioState.bgmRunning && !audioState.isMuted;

  return (
    <button
      type="button"
      onClick={handleToggle}
      title={isPlaying ? 'Bisukan musik' : 'Putar musik'}
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border border-[#b79875] bg-[#faf2e2]/95 py-1.5 pl-1.5 pr-3 text-left shadow-[0_8px_22px_rgba(63,43,32,0.22)] backdrop-blur-sm transition hover:scale-[1.03] active:scale-95 sm:bottom-6 sm:right-6 sm:gap-2.5 sm:pl-2 sm:pr-3.5"
    >
      {/* Mini piringan hitam vintage */}
      <div
        className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#38251c] shadow-inner ${
          isPlaying ? 'animate-vinyl' : ''
        }`}
      >
        <div className="h-6 w-6 rounded-full border border-[#6e5240]/60" />
        <div className="absolute flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#b97779]">
          <div className="h-1 w-1 rounded-full bg-[#faf2e2]" />
        </div>
      </div>

      <div className="hidden max-w-[145px] sm:block">
        <p
          className="truncate text-[10px] uppercase tracking-wider text-[#8a684e]"
          style={{ fontFamily: 'var(--font-typewriter)' }}
        >
          {audioState.isMemoryPlaying ? 'Memori Diputar' : 'Sedang Diputar'}
        </p>
        <p className="truncate text-sm font-semibold leading-tight text-[#3f2b20]">
          {activeTrackLabel || siteConfig.bgm.title}
        </p>
      </div>

      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eadbc4] text-[#3f2b20]">
        {isPlaying ? (
          audioState.isMemoryPlaying ? (
            <Music2 className="h-3.5 w-3.5 text-[#b97779]" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-[#8d705c]" />
        )}
      </span>
    </button>
  );
}
