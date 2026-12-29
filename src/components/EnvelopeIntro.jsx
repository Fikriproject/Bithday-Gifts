import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Volume2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { audioManager } from '../utils/audioManager';
import {
  LaceDoily,
  PressedRose,
  PressedBotanical,
  CoffeeRingStain,
  AntiqueStamp,
} from './VintageOrnaments';

export default function EnvelopeIntro({ onOpenComplete }) {
  const [stage, setStage] = useState('sealed'); // sealed -> opening -> done

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    audioManager.playPaperRustle();
    audioManager.startBgm(siteConfig.bgm.src, siteConfig.bgm.volume);
    setStage('opening');

    setTimeout(() => {
      setStage('done');
      onOpenComplete();
    }, 1500);
  };

  const isOpening = stage === 'opening';

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.75, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-5 py-8 kraft-texture"
        >
          {/* Ornamen latar meja vintage */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <LaceDoily className="absolute -left-16 -top-16 h-64 w-64 opacity-70 sm:h-80 sm:w-80" />
            <LaceDoily className="absolute -bottom-20 -right-14 h-64 w-64 opacity-60 sm:h-80 sm:w-80" />
            <CoffeeRingStain className="absolute right-8 top-10 h-44 w-44 opacity-90" />
            <PressedRose className="absolute bottom-8 left-4 h-36 w-32 rotate-12 opacity-90 sm:left-16" />
            <PressedBotanical className="absolute right-4 top-1/3 hidden h-40 w-28 -rotate-12 opacity-85 sm:block sm:right-16" />
            <div className="absolute inset-4 rounded-2xl border border-dashed border-[#4a3528]/25 sm:inset-8" />
          </div>

          {/* Label atas */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 mb-6 text-center"
          >
            <span
              className="inline-flex items-center gap-2 rounded-full border border-[#4a3528]/25 bg-[#faf2e2]/90 px-4 py-1 text-[11px] tracking-[0.2em] text-[#644b3b] shadow-xs sm:text-xs"
              style={{ fontFamily: 'var(--font-typewriter)' }}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#b88c4f]" />
              {siteConfig.envelope.postmark}
            </span>
          </motion.div>

          {/* Amplop Vintage Interaktif — rapi di iOS Safari & Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: -1.2 }}
            animate={{
              opacity: 1,
              y: isOpening ? 28 : 0,
              rotate: isOpening ? 0 : -1,
            }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-md cursor-pointer select-none pt-4"
            onClick={handleOpen}
          >
            {/* Renda kertas mengintip di belakang amplop */}
            <LaceDoily className="absolute -left-10 -top-6 z-0 h-36 w-36 opacity-80" />

            {/* Kartu surat yang meluncur naik rapi di depan tutup amplop yang terbuka */}
            <motion.div
              initial={{ y: 24, opacity: 0, scale: 0.94 }}
              animate={
                isOpening
                  ? { y: -96, opacity: 1, scale: 1 }
                  : { y: 24, opacity: 0, scale: 0.94 }
              }
              transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="aged-parchment pointer-events-none absolute inset-x-4 top-6 z-30 rounded-lg border border-[#b79875] px-5 py-5 text-center shadow-xl"
            >
              <p
                className="text-[11px] tracking-widest text-[#8c6d56]"
                style={{ fontFamily: 'var(--font-typewriter)' }}
              >
                {siteConfig.birthdayDate}
              </p>
              <p
                className="mt-1 text-2xl font-semibold leading-snug text-[#3f2b20]"
                style={{ fontFamily: 'var(--font-serif-display)' }}
              >
                Selamat Ulang Tahun, {siteConfig.recipientName}!
              </p>
              <p
                className="mt-1 text-lg text-[#b97779]"
                style={{ fontFamily: 'var(--font-handwriting)' }}
              >
                Membuka buku kliping kenangan kita...
              </p>
            </motion.div>

            {/* Badan amplop kertas perkamen tua */}
            <div className="aged-parchment vintage-stitched relative overflow-hidden rounded-xl border-2 border-[#a88a68]">
              {/* Motif garis tepi pos udara vintage */}
              <div
                className="relative z-10 h-2.5 w-full opacity-80"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(135deg, #b97779 0px, #b97779 12px, transparent 12px, transparent 20px, #7e9271 20px, #7e9271 32px, transparent 32px, transparent 40px)',
                }}
              />

              {/* Tutup amplop (flap) — memakai scaleY & opacity halus agar tidak glitch di iOS Safari */}
              <div className="relative h-32 w-full sm:h-36">
                <motion.div
                  initial={false}
                  animate={
                    isOpening
                      ? { scaleY: 0.08, opacity: 0.25 }
                      : { scaleY: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  style={{ transformOrigin: 'top center' }}
                  className="relative z-20 h-full w-full"
                >
                  <svg
                    viewBox="0 0 400 150"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-sm"
                  >
                    <polygon
                      points="0,0 400,0 200,138"
                      fill="#e7d4b6"
                      stroke="#b59775"
                      strokeWidth="2"
                    />
                  </svg>

                  {/* Tali cokelat tipis melintang melewati segel */}
                  <div className="twine-horizontal pointer-events-none absolute bottom-8 inset-x-0 h-[4px] opacity-90" />
                </motion.div>

                {/* Segel Lilin (Wax Seal) */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.09 }}
                  whileTap={{ scale: 0.94 }}
                  animate={
                    isOpening
                      ? { scale: 0, opacity: 0 }
                      : { scale: [1, 1.05, 1], opacity: 1 }
                  }
                  transition={
                    isOpening
                      ? { duration: 0.28 }
                      : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="absolute bottom-1 left-1/2 z-30 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#944d4f] bg-gradient-to-br from-[#c97c7e] via-[#a8595c] to-[#7c393c] text-[#faf2e2] shadow-[0_6px_18px_rgba(92,35,38,0.5)]"
                  aria-label="Buka segel amplop"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#f5d5d5]/45">
                    <Heart className="h-5 w-5 fill-[#faf2e2]/90 text-[#faf2e2]" />
                  </div>
                </motion.button>
              </div>

              {/* Prangko tua diletakkan rapi di badan amplop kanan bawah tutup agar tidak bertabrakan */}
              <div className="pointer-events-none absolute right-4 top-36 z-10 hidden sm:block">
                <AntiqueStamp
                  label="BIRTHDAY"
                  year={siteConfig.birthdayAge}
                  sub="POST"
                  className="w-16 rotate-3"
                />
              </div>

              {/* Bagian bawah amplop */}
              <div className="relative z-10 px-6 pb-8 pt-4 text-center">
                <p
                  className="text-xs uppercase tracking-[0.2em] text-[#7c5d46]"
                  style={{ fontFamily: 'var(--font-typewriter)' }}
                >
                  {siteConfig.envelope.toLabel}
                </p>
                <h1
                  className="mt-1.5 text-4xl font-semibold text-[#3f2b20] sm:text-5xl"
                  style={{ fontFamily: 'var(--font-handwriting)' }}
                >
                  {siteConfig.recipientName}
                </h1>
                <p className="mx-auto mt-2 max-w-xs text-base leading-relaxed text-[#644b3b]">
                  {siteConfig.envelope.subtitle}
                </p>

                <div className="mt-6 flex flex-col items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#3f2b20] px-6 py-2.5 text-sm font-medium tracking-wide text-[#faf2e2] shadow-md transition hover:bg-[#573d2e]">
                    {siteConfig.envelope.buttonText}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#735845]">
                    <Volume2 className="h-3.5 w-3.5" />
                    Aktifkan suara HP/laptop untuk pengalaman terbaik
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
