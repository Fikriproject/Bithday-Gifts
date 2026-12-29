import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, Star, Ticket, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { audioManager } from '../utils/audioManager';
import {
  AntiqueStamp,
  PhotoCorners,
  VintageFlourish,
} from './VintageOrnaments';

/**
 * Pop-up Secret Ending Vintage saat menyalakan & meniup lilin sampai 3 kali!
 * Menampilkan pesan lucu/romantis, galeri Polaroid bonus rahasia (swipeable), dan kupon 3 permintaan.
 */
export default function SecretWishModal({ isOpen, onClose }) {
  const cfg = siteConfig.finale.secretBlowEnding;
  const [photoIdx, setPhotoIdx] = useState(0);
  const touchStartXRef = useRef(null);

  const photos = cfg
    ? Array.isArray(cfg.photos) && cfg.photos.length > 0
      ? cfg.photos.map((item, idx) =>
          typeof item === 'string'
            ? { src: item, caption: cfg.photoCaption || `Bonus foto rahasia (#${idx + 1})` }
            : {
                src: item.src,
                caption: item.caption || cfg.photoCaption || `Bonus foto rahasia (#${idx + 1})`,
              }
        )
      : cfg.photo
      ? [{ src: cfg.photo, caption: cfg.photoCaption || 'Bonus foto rahasia ♥' }]
      : []
    : [];

  useEffect(() => {
    if (isOpen) {
      setPhotoIdx(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (photos.length <= 1) return;
      if (e.key === 'ArrowRight') {
        audioManager.playPaperRustle();
        setPhotoIdx((i) => (i + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        audioManager.playPaperRustle();
        setPhotoIdx((i) => (i - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose, photos.length]);

  if (!isOpen || !cfg) return null;

  const safeIdx = photos.length > 0 ? photoIdx % photos.length : 0;
  const currentPhoto = photos[safeIdx];
  const photoSrc = currentPhoto ? encodeURI(currentPhoto.src) : '';

  const goPrev = () => {
    if (photos.length <= 1) return;
    audioManager.playPaperRustle();
    setPhotoIdx((i) => (i - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    if (photos.length <= 1) return;
    audioManager.playPaperRustle();
    setPhotoIdx((i) => (i + 1) % photos.length);
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null || photos.length <= 1) return;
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
        className="fixed inset-0 z-[115] flex items-center justify-center bg-[#281a12]/74 p-4 backdrop-blur-xs"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.84, y: 26 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 16 }}
          transition={{ type: 'spring', stiffness: 270, damping: 22 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md"
        >
          {/* Pita washi emas dekoratif di atas kartu */}
          <div className="washi-tape washi-gold pointer-events-none absolute -top-3 left-1/2 z-20 h-6 w-28 -translate-x-1/2 -rotate-1" />

          <div className="aged-parchment vintage-stitched relative max-h-[88dvh] overflow-y-auto rounded-2xl border-2 border-[#b88c4f] p-6 text-center shadow-2xl sm:p-7">
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup secret ending"
              className="sticky top-0 z-30 float-right -mr-1 -mt-1 flex h-8 w-8 items-center justify-center rounded-full border border-[#bfa280] bg-[#faf2e2] text-[#3f2b20] transition hover:bg-[#eadbc4]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="clear-both" />

            <span
              className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#b88c4f] bg-[#f8edd4] px-3.5 py-0.5 text-[10px] font-bold tracking-[0.18em] text-[#8a642c]"
              style={{ fontFamily: 'var(--font-typewriter)' }}
            >
              <Star className="h-3 w-3 fill-[#b88c4f] text-[#b88c4f]" />
              {cfg.badge}
            </span>

            <h3
              className="mt-3 text-2xl font-semibold text-[#3f2b20] sm:text-3xl"
              style={{ fontFamily: 'var(--font-serif-display)' }}
            >
              {cfg.title}
            </h3>
            <VintageFlourish className="mt-1.5 w-36" />
            <p className="mt-2 text-xs text-[#7c5d46] sm:text-sm">
              {cfg.subtitle}
            </p>

            {/* Galeri Polaroid Bonus Rahasia (Swipeable & Navigasi Panah) */}
            {currentPhoto && (
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="paper-cutout relative mx-auto mt-5 w-full max-w-[300px] rotate-[-1deg] rounded-sm border border-[#cbb293] bg-[#faf2e2] p-2.5 pb-3.5"
              >
                <AntiqueStamp
                  label="SECRET"
                  year="3×"
                  sub="ENDING"
                  color="#b88c4f"
                  className="pointer-events-none absolute -right-4 -top-4 z-30 w-14 rotate-6"
                />

                <div className="relative h-56 w-full overflow-hidden rounded-[2px] bg-[#eadbc6] sm:h-64">
                  <PhotoCorners />
                  <img
                    src={photoSrc}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-md sepia-[0.25]"
                  />
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentPhoto.src}
                      src={photoSrc}
                      alt={currentPhoto.caption}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="relative z-10 h-full w-full object-contain sepia-[0.08]"
                    />
                  </AnimatePresence>

                  {photos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Foto rahasia sebelumnya"
                        className="absolute left-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#faf2e2]/92 text-[#3f2b20] shadow hover:bg-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Foto rahasia berikutnya"
                        className="absolute right-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#faf2e2]/92 text-[#3f2b20] shadow hover:bg-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                  <p
                    className="text-left text-base leading-snug text-[#4f3829] sm:text-lg"
                    style={{ fontFamily: 'var(--font-handwriting)' }}
                  >
                    {currentPhoto.caption}
                  </p>
                  {photos.length > 1 && (
                    <span
                      className="shrink-0 text-[11px] text-[#8a684e]"
                      style={{ fontFamily: 'var(--font-typewriter)' }}
                    >
                      {safeIdx + 1}/{photos.length}
                    </span>
                  )}
                </div>

                {photos.length > 1 && (
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
                    {photos.map((p, i) => (
                      <button
                        key={p.src}
                        type="button"
                        onClick={() => {
                          audioManager.playPaperRustle();
                          setPhotoIdx(i);
                        }}
                        aria-label={`Lihat foto rahasia ${i + 1}`}
                        className={`h-2 rounded-full transition-all ${
                          i === safeIdx ? 'w-5 bg-[#b88c4f]' : 'w-2 bg-[#d4bfa3]'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Pesan Kocak / Romantis */}
            <p className="mt-5 text-sm leading-relaxed text-[#4f3829] sm:text-base">
              {cfg.message}
            </p>

            {/* Kupon Rahasia 3 Permintaan */}
            <div className="mt-5 rounded-xl border-2 border-dashed border-[#b88c4f] bg-[#faf2e2]/90 p-3.5 text-center shadow-xs">
              <span
                className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] text-[#9b7236]"
                style={{ fontFamily: 'var(--font-typewriter)' }}
              >
                <Ticket className="h-3.5 w-3.5 text-[#b88c4f]" />
                {cfg.couponBadge}
              </span>
              <p
                className="mt-1.5 text-xl font-semibold text-[#3f2b20]"
                style={{ fontFamily: 'var(--font-serif-display)' }}
              >
                {cfg.couponTitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#6b4f3a] sm:text-sm">
                {cfg.couponDetail}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#3f2b20] px-6 py-2.5 text-xs font-semibold text-[#faf2e2] shadow transition hover:scale-105 hover:bg-[#573d2e]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#f2d39c]" />
              {cfg.buttonText}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
