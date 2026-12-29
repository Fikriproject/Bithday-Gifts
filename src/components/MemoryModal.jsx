import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  Calendar,
  Sparkles,
  Gift,
} from 'lucide-react';
import { audioManager } from '../utils/audioManager';
import { PhotoCorners } from './VintageOrnaments';

export default function MemoryModal({ memory, onClose, onGoToFinale }) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [isPlayingSound, setIsPlayingSound] = useState(false);
  const touchStartXRef = useRef(null);

  useEffect(() => {
    if (!memory) return;
    setPhotoIdx(0);

    if (memory.audio) {
      audioManager.playMemoryAudio(memory.audio, () => {
        setIsPlayingSound(false);
      });
      setIsPlayingSound(true);
    }

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setPhotoIdx((i) => (i + 1) % memory.photos.length);
      }
      if (e.key === 'ArrowLeft') {
        setPhotoIdx((i) => (i - 1 + memory.photos.length) % memory.photos.length);
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.removeEventListener('keydown', handleKey);
      audioManager.stopMemoryAudio();
    };
  }, [memory, onClose]);

  const toggleSound = () => {
    if (!memory?.audio) return;
    if (isPlayingSound) {
      audioManager.stopMemoryAudio();
      setIsPlayingSound(false);
    } else {
      audioManager.playMemoryAudio(memory.audio, () => {
        setIsPlayingSound(false);
      });
      setIsPlayingSound(true);
    }
  };

  if (!memory) return null;

  const currentPhoto = memory.photos[photoIdx] || memory.photos[0];
  const currentPhotoSrc = encodeURI(currentPhoto.src);
  const goPrev = () => {
    audioManager.playPaperRustle();
    setPhotoIdx((i) => (i - 1 + memory.photos.length) % memory.photos.length);
  };
  const goNext = () => {
    audioManager.playPaperRustle();
    setPhotoIdx((i) => (i + 1) % memory.photos.length);
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null || memory.photos.length <= 1) return;
    const diff = e.changedTouches[0].clientX - touchStartXRef.current;
    if (diff > 45) goPrev();
    if (diff < -45) goNext();
    touchStartXRef.current = null;
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#2c1d15]/68 p-3.5 backdrop-blur-xs sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24, rotate: -1 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="aged-parchment vintage-stitched relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border-2 border-[#b79875] p-5 sm:p-8"
        >
          <div className="washi-tape washi-rose pointer-events-none absolute -top-2 left-8 h-6 w-24 -rotate-3" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup kenangan"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#b79875] bg-[#faf2e2] text-[#3f2b20] shadow-xs transition hover:bg-[#e8d5ba]"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Header Stempel & Judul */}
          <div className="flex flex-wrap items-center gap-2 pr-10">
            <span
              className="inline-flex items-center gap-1.5 rounded border border-dashed border-[#b97779] bg-[#f8e7e4] px-2.5 py-0.5 text-[11px] font-bold tracking-widest text-[#945052]"
              style={{ fontFamily: 'var(--font-typewriter)' }}
            >
              <Sparkles className="h-3 w-3" />
              {memory.stampCode}
            </span>
            <span
              className="inline-flex items-center gap-1 text-xs text-[#735845]"
              style={{ fontFamily: 'var(--font-typewriter)' }}
            >
              <Calendar className="h-3.5 w-3.5" />
              {memory.date}
            </span>
          </div>

          <h3
            className="mt-2 text-2xl font-semibold text-[#3f2b20] sm:text-3xl"
            style={{ fontFamily: 'var(--font-serif-display)' }}
          >
            {memory.title}
          </h3>

          {/* Layout 2 Kolom */}
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
            {/* Kolom Foto Polaroid (Swipeable di HP) */}
            <div className="md:col-span-7">
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="paper-cutout relative rounded-[2px] border border-[#d6c0a2] bg-[#fffdf8] p-3 pb-4"
              >
                <div className="relative h-[300px] w-full overflow-hidden rounded-[2px] bg-[#eadbc6] sm:h-[360px]">
                  <PhotoCorners color="#3f2b20" />
                  <img
                    src={currentPhotoSrc}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-md sepia-[0.25]"
                  />
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentPhoto.src}
                      src={currentPhotoSrc}
                      alt={currentPhoto.caption}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="relative z-10 h-full w-full object-contain sepia-[0.08]"
                    />
                  </AnimatePresence>

                  {memory.photos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Foto sebelumnya"
                        className="absolute left-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#faf2e2]/92 text-[#3f2b20] shadow hover:bg-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Foto berikutnya"
                        className="absolute right-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#faf2e2]/92 text-[#3f2b20] shadow hover:bg-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <p
                    className="text-xl leading-snug text-[#3f2b20]"
                    style={{ fontFamily: 'var(--font-handwriting)' }}
                  >
                    {currentPhoto.caption}
                  </p>
                  {memory.photos.length > 1 && (
                    <span
                      className="shrink-0 text-[11px] text-[#8a684e]"
                      style={{ fontFamily: 'var(--font-typewriter)' }}
                    >
                      {photoIdx + 1}/{memory.photos.length}
                    </span>
                  )}
                </div>

                {/* Indikator titik foto */}
                {memory.photos.length > 1 && (
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
                    {memory.photos.map((p, i) => (
                      <button
                        key={p.src}
                        type="button"
                        onClick={() => {
                          audioManager.playPaperRustle();
                          setPhotoIdx(i);
                        }}
                        aria-label={`Lihat foto ${i + 1}`}
                        className={`h-2 rounded-full transition-all ${
                          i === photoIdx ? 'w-5 bg-[#b97779]' : 'w-2 bg-[#d4bfa3]'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Kolom Cerita & Sound Player */}
            <div className="flex flex-col justify-between gap-4 md:col-span-5">
              <div className="lined-paper rounded-lg border border-[#cfb89a] p-4 shadow-xs">
                <p className="text-base leading-relaxed text-[#4a3326] sm:text-lg">
                  {memory.story}
                </p>
              </div>

              {memory.audio && (
                <div className="rounded-xl border border-[#bfa280] bg-[#f6ebd8] p-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#7c5d46]"
                      style={{ fontFamily: 'var(--font-typewriter)' }}
                    >
                      <Volume2 className="h-3.5 w-3.5 text-[#b97779]" />
                      {memory.audio.typeLabel || 'Sound Kenangan'}
                    </span>

                    <div className="flex h-4 items-end gap-0.5">
                      {[0.4, 0.9, 0.6, 1].map((h, i) => (
                        <motion.span
                          key={i}
                          animate={isPlayingSound ? { scaleY: [0.3, h, 0.35] } : { scaleY: 0.25 }}
                          transition={{
                            duration: 0.65 + i * 0.12,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          style={{ transformOrigin: 'bottom' }}
                          className="h-full w-1 rounded-full bg-[#b97779]"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-1.5 font-semibold text-[#3f2b20]">{memory.audio.label}</p>

                  <button
                    type="button"
                    onClick={toggleSound}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#3f2b20] px-4 py-2 text-xs font-semibold tracking-wide text-[#faf2e2] transition hover:bg-[#573d2e]"
                  >
                    {isPlayingSound ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        Jeda Suara Kenangan
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        Putar Suara Kenangan
                      </>
                    )}
                  </button>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {memory.isFinaleSpot && onGoToFinale && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onGoToFinale();
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#b97779] px-4 py-2.5 text-sm font-semibold text-[#faf2e2] shadow transition hover:bg-[#a36365]"
                  >
                    <Gift className="h-4 w-4" />
                    Buka Surat & Kue Ultah
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 rounded-full border border-[#b59777] bg-[#faf2e2] px-4 py-2.5 text-sm font-medium text-[#3f2b20] transition hover:bg-[#eadbc4]"
                >
                  Kembali ke Peta
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
