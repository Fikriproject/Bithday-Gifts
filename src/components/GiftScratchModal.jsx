import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gift, Sparkles, X, Eye } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { audioManager } from '../utils/audioManager';
import { AntiqueStamp, VintageFlourish } from './VintageOrnaments';

/**
 * Sweet Alert Custom Berbentuk Box Hadiah Vintage + Kartu Gosok (Scratch Card)
 * Muncul otomatis setelah jeda pasca tiup lilin untuk menyingkap clue hadiah fisik!
 */
export default function GiftScratchModal({ isOpen, onClose }) {
  // 'wrapped' (box hadiah bergetar) -> 'scratch' (kartu gosok terbuka)
  const [stage, setStage] = useState('wrapped');
  const [scratchedPct, setScratchedPct] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);

  const canvasRef = useRef(null);
  const cardRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastSoundRef = useRef(0);
  const cfg = siteConfig.finale.giftSurprise;

  // Reset saat modal dibuka lagi (kalau sudah pernah tergosok penuh, langsung tampilkan clue)
  useEffect(() => {
    if (!isOpen) return;
    if (isRevealed) {
      setStage('scratch');
    } else {
      setStage('wrapped');
      setScratchedPct(0);
    }
  }, [isOpen, isRevealed]);

  // Inisialisasi lapisan emas foil pada Canvas Scratch Card
  useEffect(() => {
    if (!isOpen || stage !== 'scratch' || isRevealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    const rect = cardRef.current?.getBoundingClientRect();
    const W = Math.max(280, Math.round(rect?.width || 360));
    const H = Math.max(210, Math.round(rect?.height || 240));
    canvas.width = W;
    canvas.height = H;

    // Gradasi foil emas vintage
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#c89e5a');
    grad.addColorStop(0.35, '#e6c584');
    grad.addColorStop(0.65, '#b98b49');
    grad.addColorStop(1, '#dfc080');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Motif bintik foil antik
    const speckles = Math.round((W * H) / 350);
    ctx.fillStyle = 'rgba(255, 250, 232, 0.22)';
    for (let i = 0; i < speckles; i++) {
      ctx.fillRect((i * 37) % W, (i * 53) % H, 2, 2);
    }

    // Bingkai garis putus-putus & teks ajakan gosok
    ctx.strokeStyle = 'rgba(74, 53, 40, 0.35)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 5]);
    ctx.strokeRect(10, 10, W - 20, H - 20);
    ctx.setLineDash([]);

    ctx.fillStyle = '#4a3220';
    ctx.font = 'bold 14px "Special Elite", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✦ GOSOK DI SINI ✦', W / 2, H / 2 - 10);
    ctx.font = '12px Georgia, serif';
    ctx.fillStyle = '#5c3f2a';
    ctx.fillText('Tarik jarimu untuk membuka clue kado', W / 2, H / 2 + 14);
  }, [isOpen, stage, isRevealed]);

  const revealCompletely = () => {
    if (isRevealed) return;
    setIsRevealed(true);
    setScratchedPct(100);
    audioManager.playCelebration();
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.55 },
      colors: ['#d4a962', '#c98a8b', '#8fa382', '#faf2e2'],
    });
  };

  const scratchAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    const now = performance.now();
    if (now - lastSoundRef.current > 180) {
      lastSoundRef.current = now;
      audioManager.playPaperRustle();
    }

    // Hitung persentase area tergosok (sampling cepat tiap 8 piksel)
    const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < img.length; i += 32) {
      total += 1;
      if (img[i] < 40) cleared += 1;
    }
    const pct = Math.round((cleared / total) * 100);
    setScratchedPct(pct);
    if (pct >= 52) {
      revealCompletely();
    }
  };

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[110] flex items-center justify-center bg-[#281a12]/72 p-4 backdrop-blur-xs"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.82, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 16 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md"
        >
          {/* Pita washi dekoratif di atas kartu */}
          <div className="washi-tape washi-gold pointer-events-none absolute -top-3 left-1/2 z-20 h-6 w-28 -translate-x-1/2 -rotate-1" />

          <div className="aged-parchment vintage-stitched relative max-h-[88dvh] overflow-y-auto rounded-2xl border-2 border-[#b5946d] p-5 text-center shadow-2xl sm:p-7">
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup kotak hadiah"
              className="sticky top-0 z-20 float-right -mr-1 -mt-1 flex h-8 w-8 items-center justify-center rounded-full border border-[#bfa280] bg-[#faf2e2] text-[#3f2b20] transition hover:bg-[#eadbc4]"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="clear-both" />

          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#b97779] bg-[#f8e7e4] px-3.5 py-0.5 text-[10px] font-bold tracking-[0.18em] text-[#945052]"
            style={{ fontFamily: 'var(--font-typewriter)' }}
          >
            <Sparkles className="h-3 w-3" />
            {cfg.alertBadge}
          </span>

          <h3
            className="mt-3 text-2xl font-semibold text-[#3f2b20] sm:text-3xl"
            style={{ fontFamily: 'var(--font-serif-display)' }}
          >
            {cfg.alertTitle}
          </h3>
          <VintageFlourish className="mt-1.5 w-36" />

          {stage === 'wrapped' ? (
            <div className="mt-4">
              {/* Ilustrasi Box Hadiah Vintage yang Bergetar Lucu */}
              <motion.div
                animate={{ rotate: [-3, 3, -3, 2, 0], scale: [1, 1.04, 1] }}
                transition={{ duration: 1.9, repeat: Infinity, repeatDelay: 0.7 }}
                onClick={() => {
                  audioManager.playPaperRustle();
                  setStage('scratch');
                }}
                className="mx-auto my-4 flex h-36 w-36 cursor-pointer items-center justify-center"
              >
                <svg viewBox="0 0 160 160" className="paper-sticker h-36 w-36">
                  {/* Badan Kotak Kado Kraft */}
                  <rect x="26" y="64" width="108" height="76" rx="8" fill="#d9be9c" stroke="#faf2e2" strokeWidth="3.5" />
                  {/* Pita vertikal */}
                  <rect x="70" y="64" width="20" height="76" fill="#b97779" />
                  {/* Tutup Kotak */}
                  <rect x="20" y="46" width="120" height="24" rx="6" fill="#e5cba9" stroke="#faf2e2" strokeWidth="3.5" />
                  <rect x="70" y="46" width="20" height="24" fill="#a86365" />
                  {/* Simpul pita atas */}
                  <path d="M80 46 C58 18, 36 30, 52 46 Z" fill="#b97779" stroke="#faf2e2" strokeWidth="2.5" />
                  <path d="M80 46 C102 18, 124 30, 108 46 Z" fill="#b97779" stroke="#faf2e2" strokeWidth="2.5" />
                  <circle cx="80" cy="46" r="8" fill="#9a5557" />
                  {/* Bintang kilau kecil */}
                  <circle cx="24" cy="30" r="3.5" fill="#d8aa5b" />
                  <circle cx="138" cy="36" r="3" fill="#d8aa5b" />
                </svg>
              </motion.div>

              <p className="text-sm leading-relaxed text-[#5c4333] sm:text-base">
                {cfg.alertSubtitle}
              </p>

              <button
                type="button"
                onClick={() => {
                  audioManager.playPaperRustle();
                  setStage('scratch');
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#b97779] px-6 py-2.5 text-sm font-semibold text-[#faf2e2] shadow-md transition hover:scale-105 hover:bg-[#a26163]"
              >
                <Gift className="h-4 w-4" />
                {cfg.openBoxButton}
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4"
            >
              <p className="mb-3 text-xs text-[#7c5d46]" style={{ fontFamily: 'var(--font-typewriter)' }}>
                {isRevealed
                  ? '✦ CLUE HADIAH TERBUKA ✦'
                  : `${cfg.scratchInstruction} (${scratchedPct}%)`}
              </p>

              {/* KARTU GOSOK INTERAKTIF (SCRATCH CARD) */}
              <div
                ref={cardRef}
                className="paper-cutout relative mx-auto min-h-[210px] w-full max-w-[380px] overflow-hidden rounded-xl border-2 border-[#b88c4f] bg-[#faf2e2]"
              >
                {/* Isi Clue Hadiah Fisik di Bawah Lapisan Emas */}
                <div className="lined-paper relative flex min-h-[210px] w-full flex-col items-center justify-center px-5 py-5 text-center sm:px-6 sm:py-6">
                  <AntiqueStamp
                    label="GIFT"
                    year="♥"
                    sub="CLUE"
                    className="pointer-events-none absolute -right-2 -top-2 w-11 rotate-6 opacity-75"
                  />
                  <span
                    className="px-6 text-[10px] font-bold tracking-[0.2em] text-[#b97779]"
                    style={{ fontFamily: 'var(--font-typewriter)' }}
                  >
                    {cfg.clueTitle}
                  </span>
                  <p
                    className="mt-2.5 text-lg leading-relaxed text-[#3f2b20] sm:text-xl"
                    style={{ fontFamily: 'var(--font-handwriting)' }}
                  >
                    {cfg.clueText}
                  </p>
                  <span className="mt-3 text-[11px] italic text-[#7c5d46]">
                    {cfg.clueFooter}
                  </span>
                </div>

                {/* Lapisan Canvas Emas yang Bisa Digosok */}
                {!isRevealed && (
                  <canvas
                    ref={canvasRef}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    className="absolute inset-0 h-full w-full cursor-pointer touch-none select-none"
                  />
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {!isRevealed && (
                  <button
                    type="button"
                    onClick={revealCompletely}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#bfa280] bg-[#f4e8d5] px-4 py-1.5 text-xs font-medium text-[#5c4333] transition hover:bg-[#e8d5ba]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Buka Semua Langsung
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-[#3f2b20] px-5 py-2 text-xs font-semibold text-[#faf2e2] transition hover:bg-[#573d2e]"
                >
                  {isRevealed ? 'Siap Cari Kadonya! ♥' : 'Tutup'}
                </button>
              </div>
            </motion.div>
          )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
