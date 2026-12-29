import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Sparkles, MoveRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { audioManager } from '../utils/audioManager';
import {
  LaceDoily,
  PressedBotanical,
  AntiqueStamp,
  PhotoCorners,
  BrassPaperclip,
  VintageFlourish,
} from './VintageOrnaments';

const PULL_THRESHOLD = 135;

export default function TwineTiedCard() {
  // 'tied' | 'untying' | 'open' | 'retying'
  const [stage, setStage] = useState('tied');
  // Sub-step saat animasi mengikat kembali: 0=tutup pintu, 1=lilit tali, 2=selipkan bunga, 3=bentuk simpul pita
  const [retieStep, setRetieStep] = useState(0);
  const [pullPx, setPullPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef({ x: 0, y: 0, startPull: 0 });
  const movedRef = useRef(false);
  const data = siteConfig.twineCard;
  const insidePhotoSrc = encodeURI(data.insidePhoto);

  const pullRatio = Math.max(0, Math.min(1, pullPx / PULL_THRESHOLD));
  const isOpen = stage === 'open';

  const triggerCompleteUntie = () => {
    setStage('untying');
    audioManager.playTwinePull();
    // Animasikan sisa tarikan sampai lepas sempurna
    const startVal = pullPx;
    const startTime = performance.now();
    const duration = 520;

    const animatePull = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setPullPx(startVal + (PULL_THRESHOLD - startVal) * eased);
      if (t < 1) {
        requestAnimationFrame(animatePull);
      } else {
        setTimeout(() => {
          audioManager.playPaperRustle();
          setStage('open');
        }, 180);
      }
    };
    requestAnimationFrame(animatePull);
  };

  const handlePointerDown = (e) => {
    if (stage !== 'tied') return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    movedRef.current = false;
    dragStartRef.current = { x: e.clientX, y: e.clientY, startPull: pullPx };
    audioManager.playTwinePull();
  };

  const handlePointerMove = (e) => {
    if (!isDragging || stage !== 'tied') return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    // User bisa menarik ke kanan atau ke bawah secara natural
    const projected = Math.max(dx, dy, Math.hypot(Math.max(0, dx), Math.max(0, dy)) * 0.9);
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
      movedRef.current = true;
    }
    const nextPull = Math.max(0, Math.min(PULL_THRESHOLD, dragStartRef.current.startPull + projected));
    setPullPx(nextPull);

    if (nextPull >= PULL_THRESHOLD * 0.84) {
      setIsDragging(false);
      triggerCompleteUntie();
    }
  };

  const handlePointerUp = () => {
    if (!isDragging || stage !== 'tied') return;
    setIsDragging(false);
    if (!movedRef.current) {
      // Klik biasa juga menjalankan animasi tali tertarik mulus
      triggerCompleteUntie();
      return;
    }
    // Jika dilepas sebelum threshold, tali membal balik ke ikatan semula
    if (pullPx < PULL_THRESHOLD * 0.84) {
      setPullPx(0);
    }
  };

  // Animasi mengikat kembali secara bertahap dan realistis
  const handleRetie = () => {
    if (stage !== 'open') return;
    setStage('retying');
    setRetieStep(0);
    setPullPx(0);
    audioManager.playPaperRustle();

    // Tahap 1: Pintu sampul menutup, lalu tali melilit dari tepi
    setTimeout(() => {
      setRetieStep(1);
      audioManager.playTwinePull();
    }, 520);

    // Tahap 2: Ranting bunga kering diselipkan kembali
    setTimeout(() => {
      setRetieStep(2);
      audioManager.playPaperRustle();
    }, 1050);

    // Tahap 3: Simpul pita cokelat terbentuk & mengencang
    setTimeout(() => {
      setRetieStep(3);
      audioManager.playTwinePull();
    }, 1350);

    // Selesai kembali ke kondisi terikat rapi
    setTimeout(() => {
      setStage('tied');
      setRetieStep(0);
    }, 2100);
  };

  // Hitung bentuk dinamis simpul pita saat tali sedang ditarik (loop mengecil & ekor kanan memanjang!)
  const loopScale = Math.max(0.12, 1 - pullRatio * 0.88);
  const leftLoopPath = `M 110 62 C ${110 - 34 * loopScale} ${62 - 36 * loopScale}, ${110 - 78 * loopScale} ${62 - 22 * loopScale}, ${110 - 66 * loopScale} ${62 + 6 * loopScale} C ${110 - 56 * loopScale} ${62 + 24 * loopScale}, ${110 - 22 * loopScale} ${62 + 16 * loopScale}, 110 64`;
  const rightLoopPath = `M 110 62 C ${110 + 34 * loopScale} ${62 - 36 * loopScale}, ${110 + 78 * loopScale} ${62 - 22 * loopScale}, ${110 + 66 * loopScale} ${62 + 6 * loopScale} C ${110 + 56 * loopScale} ${62 + 24 * loopScale}, ${110 + 22 * loopScale} ${62 + 16 * loopScale}, 110 64`;
  const leftTailEndX = 68 + pullRatio * 24;
  const leftTailEndY = 114 - pullRatio * 22;
  const rightTailEndX = 154 + pullRatio * 56;
  const rightTailEndY = 112 + pullRatio * 14;

  const doorsClosed = stage === 'tied' || stage === 'untying' || stage === 'retying';

  return (
    <div className="relative mx-auto my-16 max-w-4xl px-2 sm:my-24 sm:px-4">
      <LaceDoily className="absolute -left-10 -top-12 h-44 w-44 opacity-75 sm:-left-6 sm:h-56 sm:w-56" />
      <LaceDoily className="absolute -bottom-10 -right-10 h-40 w-40 opacity-65 sm:h-52 sm:w-52" />

      <div className="relative z-10 mb-8 text-center">
        <span
          className="inline-flex items-center gap-2 rounded-full border border-[#b59777] bg-[#f8efe0]/90 px-4 py-1 text-[11px] tracking-[0.22em] text-[#6d4f3b]"
          style={{ fontFamily: 'var(--font-typewriter)' }}
        >
          <Sparkles className="h-3.5 w-3.5 text-[#b88c4f]" />
          {data.coverSubtitle}
        </span>
        <h3
          className="mt-3 text-3xl font-semibold text-[#3f2b20] sm:text-4xl"
          style={{ fontFamily: 'var(--font-serif-display)' }}
        >
          {data.coverTitle}
        </h3>
        <p className="mt-2 text-base text-[#6e5240]">
          {stage === 'open'
            ? 'Ikatan tali cokelat berhasil terurai — baca pesan manis di dalamnya!'
            : stage === 'retying'
            ? 'Sedang menutup kartu & mengikat simpul tali cokelat kembali...'
            : 'Pegang & tarik ujung tag tali cokelat ke kanan/bawah untuk mengurai simpul!'}
        </p>
      </div>

      {/* Kontainer Kartu Gatefold 3D */}
      <div className="perspective-1400 relative mx-auto max-w-2xl">
        <div className="aged-parchment vintage-stitched relative min-h-[430px] overflow-visible rounded-lg border-2 border-[#b79875] p-6 sm:min-h-[410px] sm:p-10">
          {/* ISI DALAM KARTU */}
          <motion.div
            animate={{
              opacity: isOpen ? 1 : 0.15,
              scale: isOpen ? 1 : 0.96,
            }}
            transition={{ duration: 0.5 }}
            className="relative z-0 grid grid-cols-1 items-center gap-6 sm:grid-cols-12"
          >
            <div className="relative mx-auto w-full max-w-[215px] sm:col-span-5">
              <BrassPaperclip className="absolute -top-5 left-5 z-30 h-12 w-7 -rotate-6" />
              <div className="paper-cutout relative -rotate-2 rounded-[2px] border border-[#d6c0a2] bg-[#fffdf8] p-2.5 pb-4">
                <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#e7d6be]">
                  <PhotoCorners color="#4a3528" />
                  <img
                    src={insidePhotoSrc}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-md sepia-[0.25]"
                  />
                  <img
                    src={insidePhotoSrc}
                    alt={data.insidePhotoCaption}
                    className="relative z-10 h-full w-full object-contain sepia-[0.12] contrast-[0.98]"
                  />
                </div>
                <p
                  className="mt-2.5 text-center text-lg text-[#4a3528]"
                  style={{ fontFamily: 'var(--font-handwriting)' }}
                >
                  {data.insidePhotoCaption}
                </p>
              </div>
            </div>

            <div className="text-center sm:col-span-7 sm:text-left">
              <div className="flex items-center justify-center gap-2 sm:justify-between">
                <span
                  className="text-[11px] uppercase tracking-[0.2em] text-[#8a684e]"
                  style={{ fontFamily: 'var(--font-typewriter)' }}
                >
                  {data.insideDate}
                </span>
                <AntiqueStamp
                  label="LOVE"
                  year={siteConfig.birthdayAge}
                  sub="KEEPSAKE"
                  className="hidden w-16 rotate-6 sm:inline-block"
                />
              </div>

              <h4
                className="mt-2 text-2xl font-semibold text-[#3f2b20] sm:text-3xl"
                style={{ fontFamily: 'var(--font-serif-display)' }}
              >
                {data.insideTitle}
              </h4>

              <p className="mt-3 text-base leading-relaxed text-[#523a2c] sm:text-lg">
                {data.insideMessage}
              </p>

              <p
                className="mt-4 text-2xl text-[#b36f71]"
                style={{ fontFamily: 'var(--font-handwriting)' }}
              >
                {data.insideQuote}
              </p>

              {isOpen && (
                <div className="mt-5 flex justify-center sm:justify-start">
                  <button
                    type="button"
                    onClick={handleRetie}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#b59777] bg-[#f4e8d5] px-4 py-1.5 text-xs font-semibold text-[#5a3f2f] transition hover:bg-[#e8d5ba]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Ikat Kembali Tali Cokelat
                  </button>
                </div>
              )}
            </div>
          </motion.div>

          {/* PINTU SAMPUL KIRI */}
          <motion.div
            initial={false}
            animate={{
              rotateY: doorsClosed ? 0 : -158,
              opacity: doorsClosed ? 1 : 0,
            }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: 'left center',
              pointerEvents: isOpen ? 'none' : 'auto',
            }}
            className="kraft-texture absolute inset-y-0 left-0 z-20 flex w-1/2 flex-col justify-between rounded-l-lg border-r border-dashed border-[#8a6747]/70 p-4 shadow-[4px_0_16px_rgba(63,43,32,0.2)] sm:p-6"
          >
            <span
              className="text-[10px] tracking-[0.2em] text-[#6d4f38]"
              style={{ fontFamily: 'var(--font-typewriter)' }}
            >
              NO. 01
            </span>
            <div className="pr-3 text-right sm:pr-5">
              <p
                className="text-lg font-semibold text-[#4a3223] sm:text-2xl"
                style={{ fontFamily: 'var(--font-serif-display)' }}
              >
                Untuk
              </p>
              <p
                className="text-3xl text-[#8d4c4e] sm:text-4xl"
                style={{ fontFamily: 'var(--font-handwriting)' }}
              >
                {siteConfig.recipientName}
              </p>
            </div>
            <div className="text-[9px] tracking-widest text-[#7a5a40] sm:text-[10px]" style={{ fontFamily: 'var(--font-typewriter)' }}>
              HANDMADE ARCHIVE
            </div>
          </motion.div>

          {/* PINTU SAMPUL KANAN */}
          <motion.div
            initial={false}
            animate={{
              rotateY: doorsClosed ? 0 : 158,
              opacity: doorsClosed ? 1 : 0,
            }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: 'right center',
              pointerEvents: isOpen ? 'none' : 'auto',
            }}
            className="kraft-texture absolute inset-y-0 right-0 z-20 flex w-1/2 flex-col justify-between rounded-r-lg border-l border-dashed border-[#8a6747]/70 p-4 shadow-[-4px_0_16px_rgba(63,43,32,0.2)] sm:p-6"
          >
            <div className="flex justify-end">
              <AntiqueStamp
                label="VINTAGE"
                year={siteConfig.birthdayAge}
                sub="AIRMAIL"
                className="w-14 rotate-3 sm:w-16"
              />
            </div>
            <div className="pl-3 text-left sm:pl-5">
              <p
                className="text-[11px] uppercase tracking-[0.16em] text-[#6b4d37] sm:text-xs"
                style={{ fontFamily: 'var(--font-typewriter)' }}
              >
                {siteConfig.birthdayDate}
              </p>
              <VintageFlourish className="mx-0 mt-2 w-24 sm:w-28" />
            </div>
            <div className="text-right text-[9px] tracking-widest text-[#7a5a40] sm:text-[10px]" style={{ fontFamily: 'var(--font-typewriter)' }}>
              OPEN WITH LOVE
            </div>
          </motion.div>

          {/* LAYER TALI COKELAT & SIMPUL INTERAKTIF (SAAT TERIKAT ATAU SEDANG DITARIK) */}
          <AnimatePresence>
            {(stage === 'tied' || stage === 'untying') && (
              <motion.div
                key="twine-active"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 z-30 flex items-center justify-center"
              >
                {/* Tali horizontal kiri & kanan (melonggar saat pullRatio naik) */}
                <div
                  style={{
                    transform: `translateX(${-pullRatio * 48}px) translateY(${pullRatio * 10}px) rotate(${-pullRatio * 7}deg)`,
                    opacity: 1 - pullRatio * 0.85,
                    transition: isDragging ? 'none' : 'all 0.35s ease',
                  }}
                  className="twine-horizontal pointer-events-none absolute left-0 top-1/2 h-[6px] w-1/2 -translate-y-1/2 rounded-r-full"
                />
                <div
                  style={{
                    transform: `translateX(${pullRatio * 48}px) translateY(${pullRatio * 10}px) rotate(${pullRatio * 7}deg)`,
                    opacity: 1 - pullRatio * 0.85,
                    transition: isDragging ? 'none' : 'all 0.35s ease',
                  }}
                  className="twine-horizontal pointer-events-none absolute right-0 top-1/2 h-[6px] w-1/2 -translate-y-1/2 rounded-l-full"
                />

                {/* Tali vertikal */}
                <div
                  style={{
                    transform: `translateX(-50%) scaleY(${1 - pullRatio * 0.45})`,
                    opacity: 0.92 * (1 - pullRatio * 0.9),
                    transition: isDragging ? 'none' : 'all 0.35s ease',
                  }}
                  className="twine-vertical pointer-events-none absolute inset-y-0 left-1/2 w-[5px]"
                />

                {/* Ranting bunga kering terselip */}
                <div
                  style={{
                    transform: `translate(${-pullRatio * 40}px, ${-pullRatio * 34}px) rotate(${-24 - pullRatio * 20}deg)`,
                    opacity: 1 - pullRatio * 0.85,
                    transition: isDragging ? 'none' : 'all 0.35s ease',
                  }}
                  className="pointer-events-none absolute -mt-6 mr-12"
                >
                  <PressedBotanical className="h-32 w-24" />
                </div>

                {/* SVG Simpul Pita yang Secara Fisik Terurai Saat Tali Ditarik */}
                <div className="relative z-40 flex flex-col items-center">
                  <svg
                    viewBox="0 0 220 140"
                    className="paper-sticker pointer-events-none h-32 w-52 overflow-visible"
                  >
                    {/* Loop kiri mengecil seiring tarikan */}
                    <path
                      d={leftLoopPath}
                      fill="none"
                      stroke="#744b2d"
                      strokeWidth="9"
                      strokeLinecap="round"
                    />
                    <path
                      d={leftLoopPath}
                      fill="none"
                      stroke="#b38457"
                      strokeWidth="3.2"
                      strokeDasharray="5 4"
                      strokeLinecap="round"
                    />

                    {/* Loop kanan mengecil & tertarik keluar */}
                    <path
                      d={rightLoopPath}
                      fill="none"
                      stroke="#744b2d"
                      strokeWidth="9"
                      strokeLinecap="round"
                    />
                    <path
                      d={rightLoopPath}
                      fill="none"
                      stroke="#b38457"
                      strokeWidth="3.2"
                      strokeDasharray="5 4"
                      strokeLinecap="round"
                    />

                    {/* Ujung tali kiri */}
                    <path
                      d={`M 106 66 Q ${86 + pullRatio * 10} 92 ${leftTailEndX} ${leftTailEndY}`}
                      fill="none"
                      stroke="#684226"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />

                    {/* Ujung tali kanan yang ditarik memanjang! */}
                    <path
                      d={`M 114 66 Q ${134 + pullRatio * 28} ${88 + pullRatio * 6} ${rightTailEndX} ${rightTailEndY}`}
                      fill="none"
                      stroke="#684226"
                      strokeWidth="7.5"
                      strokeLinecap="round"
                    />
                    <path
                      d={`M 114 66 Q ${134 + pullRatio * 28} ${88 + pullRatio * 6} ${rightTailEndX} ${rightTailEndY}`}
                      fill="none"
                      stroke="#b38457"
                      strokeWidth="2.5"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                    />

                    {/* Simpul tengah yang memutar & melonggar */}
                    <ellipse
                      cx="110"
                      cy="63"
                      rx={13 - pullRatio * 5}
                      ry={11 - pullRatio * 4}
                      transform={`rotate(${pullRatio * 28} 110 63)`}
                      fill="#613d22"
                      stroke="#b68a5e"
                      strokeWidth="2.4"
                    />
                  </svg>

                  {/* PEGANGAN TAG TALI YANG BISA DITARIK */}
                  <motion.div
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    style={{
                      transform: `translate(${pullRatio * 48}px, ${pullRatio * 14}px) rotate(${2 + pullRatio * 8}deg)`,
                      transition: isDragging ? 'none' : 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    className={`paper-cutout -mt-7 ml-8 touch-none select-none rounded-sm border-2 border-[#9e7a55] bg-[#faf2e2] px-4 py-2 text-center sm:ml-14 ${
                      isDragging ? 'cursor-grabbing ring-2 ring-[#b97779]' : 'cursor-grab hover:scale-105'
                    }`}
                  >
                    <span className="mx-auto mb-1 block h-2.5 w-2.5 rounded-full border border-[#8a6544] bg-[#d4bc9c]" />
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#4a3528]"
                      style={{ fontFamily: 'var(--font-typewriter)' }}
                    >
                      {pullRatio > 0.15
                        ? `MENARIK ${Math.round(pullRatio * 100)}%`
                        : 'TARIK TALI'}
                      <MoveRight className="h-3.5 w-3.5 text-[#b97779]" />
                    </span>
                    <span className="mt-0.5 block text-[10px] text-[#7c5d46]">
                      Seret ke kanan / klik
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ANIMASI MENGIKAT KEMBALI (STEP-BY-STEP TYING ANIMATION) */}
          <AnimatePresence>
            {stage === 'retying' && (
              <motion.div
                key="twine-retying"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
              >
                {/* Step 1: Tali horizontal & vertikal melilit dari sisi luar menuju tengah */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: retieStep >= 1 ? 1 : 0 }}
                  transition={{ duration: 0.45, ease: 'easeInOut' }}
                  style={{ transformOrigin: 'left center' }}
                  className="twine-horizontal absolute left-0 top-1/2 h-[6px] w-1/2 -translate-y-1/2"
                />
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: retieStep >= 1 ? 1 : 0 }}
                  transition={{ duration: 0.45, ease: 'easeInOut' }}
                  style={{ transformOrigin: 'right center' }}
                  className="twine-horizontal absolute right-0 top-1/2 h-[6px] w-1/2 -translate-y-1/2"
                />
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: retieStep >= 1 ? 1 : 0 }}
                  transition={{ duration: 0.45, ease: 'easeInOut' }}
                  style={{ transformOrigin: 'top center' }}
                  className="twine-vertical absolute inset-y-0 left-1/2 w-[5px] -translate-x-1/2"
                />

                {/* Step 2: Ranting bunga kering diselipkan masuk */}
                <motion.div
                  initial={{ opacity: 0, x: -45, y: -35, rotate: -40 }}
                  animate={
                    retieStep >= 2
                      ? { opacity: 1, x: 0, y: 0, rotate: -24 }
                      : { opacity: 0, x: -45, y: -35, rotate: -40 }
                  }
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="absolute -mt-6 mr-12"
                >
                  <PressedBotanical className="h-32 w-24" />
                </motion.div>

                {/* Step 3: Simpul pita cokelat melingkar & mengencang (animated pathLength) */}
                {retieStep >= 3 && (
                  <svg viewBox="0 0 220 140" className="paper-sticker h-32 w-52 overflow-visible">
                    <motion.path
                      d="M 110 62 C 76 26, 32 40, 44 68 C 54 86, 88 78, 110 64"
                      fill="none"
                      stroke="#744b2d"
                      strokeWidth="9"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.48, ease: 'easeInOut' }}
                    />
                    <motion.path
                      d="M 110 62 C 144 26, 188 40, 176 68 C 166 86, 132 78, 110 64"
                      fill="none"
                      stroke="#744b2d"
                      strokeWidth="9"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.48, delay: 0.1, ease: 'easeInOut' }}
                    />
                    <motion.path
                      d="M 106 66 Q 86 92 68 114"
                      fill="none"
                      stroke="#684226"
                      strokeWidth="7"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.35, delay: 0.28 }}
                    />
                    <motion.path
                      d="M 114 66 Q 134 92 154 112"
                      fill="none"
                      stroke="#684226"
                      strokeWidth="7"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.35, delay: 0.32 }}
                    />
                    <motion.ellipse
                      cx="110"
                      cy="63"
                      rx="13"
                      ry="11"
                      fill="#613d22"
                      stroke="#b68a5e"
                      strokeWidth="2.4"
                      initial={{ scale: 0.2 }}
                      animate={{ scale: [0.4, 1.2, 1] }}
                      transition={{ duration: 0.45, delay: 0.2 }}
                    />
                  </svg>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
