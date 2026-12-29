import { useState, useCallback, useEffect } from 'react';
import { BookOpen, Compass, Gift, Layers, Ribbon } from 'lucide-react';
import EnvelopeIntro from './components/EnvelopeIntro';
import ScrapbookParallax from './components/ScrapbookParallax';
import MemoryGameCanvas from './components/MemoryGameCanvas';
import BirthdayFinale from './components/BirthdayFinale';
import VinylAudioPlayer from './components/VinylAudioPlayer';
import { audioManager } from './utils/audioManager';
import { memories } from './data/memories';

const NAV_ITEMS = [
  { id: 'scrapbook-top', label: 'Scrapbook', shortLabel: 'Scrapbook', icon: BookOpen, color: '#b97779' },
  { id: 'twine-card-section', label: 'Kartu Tali', shortLabel: 'Tali', icon: Ribbon, color: '#8c613b' },
  { id: 'waterfall-stack-section', label: 'Album Tarik', shortLabel: 'Tarik', icon: Layers, color: '#b97779' },
  { id: 'memory-game-section', label: 'Peta Game', shortLabel: 'Peta', icon: Compass, color: '#7e9271' },
  { id: 'birthday-finale-section', label: 'Surat & Kue', shortLabel: 'Kue', icon: Gift, color: '#b88c4f' },
];

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [visitedIds, setVisitedIds] = useState([]);
  const [activeMemory, setActiveMemory] = useState(null);
  const [activeSection, setActiveSection] = useState('scrapbook-top');

  // Scroll-spy halus untuk menandai bagian yang sedang dilihat di navigasi atas
  useEffect(() => {
    if (!introDone) return;
    const handleScroll = () => {
      const probeY = window.scrollY + window.innerHeight * 0.32;
      let current = 'scrapbook-top';
      for (const item of NAV_ITEMS) {
        if (item.id === 'scrapbook-top') continue;
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probeY) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [introDone]);

  const handleSelectMemory = useCallback(
    (memory) => {
      // Penguncian ketat berurutan #1 -> #6 (tidak bisa loncat!)
      const nextIdx = memories.findIndex((m) => !visitedIds.includes(m.id));
      const targetIdx = memories.findIndex((m) => m.id === memory.id);
      if (!visitedIds.includes(memory.id) && nextIdx !== -1 && targetIdx > nextIdx) {
        return;
      }

      setActiveMemory(memory);
      setVisitedIds((prev) => {
        if (prev.includes(memory.id)) {
          audioManager.playPaperRustle();
          return prev;
        }
        audioManager.playStamp();
        return [...prev, memory.id];
      });
    },
    [visitedIds]
  );

  const handleCloseMemory = useCallback(() => {
    audioManager.playPaperRustle();
    setActiveMemory(null);
  }, []);

  const scrollToSection = (id) => {
    if (id === 'scrapbook-top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="vintage-grain min-h-screen bg-[#efe4d2] text-[#3f2b20]">
      {/* 1. Amplop Pembuka Bersegel Lilin */}
      {!introDone && <EnvelopeIntro onOpenComplete={() => setIntroDone(true)} />}

      {/* Navigasi Bookmark Vintage Mengambang di Atas dengan Active Highlight */}
      {introDone && (
        <nav
          aria-label="Navigasi halaman"
          className="fixed left-1/2 top-2.5 z-30 w-[96vw] max-w-fit -translate-x-1/2"
        >
          <div className="flex items-center justify-center gap-0.5 rounded-full border border-[#b79875] bg-[#faf2e2]/95 px-1.5 py-1.5 shadow-[0_6px_22px_rgba(63,43,32,0.18)] backdrop-blur-sm sm:gap-1 sm:px-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition sm:gap-1.5 sm:px-3 sm:text-xs ${
                    isActive
                      ? 'bg-[#3f2b20] text-[#faf2e2] shadow-xs'
                      : 'text-[#5c4435] hover:bg-[#eadbc4]'
                  }`}
                >
                  <Icon
                    className="h-3.5 w-3.5"
                    style={{ color: isActive ? '#f2d39c' : item.color }}
                  />
                  <span className="sm:hidden">{item.shortLabel}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* 2. Halaman Scrapbook Parallax + Kartu Tali Cokelat + Album Tarik Waterfall */}
      <main>
        <ScrapbookParallax
          isVisible={introDone}
          onJumpToGame={() => scrollToSection('memory-game-section')}
        />

        {/* 3. Mini-Game Peta Kenangan Paper Craft 2D (Fullscreen + Joystick + NPC + Modal) */}
        <MemoryGameCanvas
          visitedIds={visitedIds}
          activeMemory={activeMemory}
          onSelectMemory={handleSelectMemory}
          onCloseMemory={handleCloseMemory}
          onJumpToFinale={() => scrollToSection('birthday-finale-section')}
        />

        {/* 4. Grand Finale: Surat Ulang Tahun & Kue Tiup Lilin */}
        <BirthdayFinale />
      </main>

      {/* Pemutar Vinyl BGM Mengambang */}
      {introDone && (
        <VinylAudioPlayer activeTrackLabel={activeMemory?.audio?.label} />
      )}
    </div>
  );
}
