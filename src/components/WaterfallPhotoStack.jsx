import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronsDown, RotateCcw, Sparkles, ArrowDown } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { audioManager } from '../utils/audioManager';
import {
  LaceDoily,
  PressedRose,
  PhotoCorners,
  CoffeeRingStain,
  AntiqueStamp,
} from './VintageOrnaments';

const MAX_PULL_PX = 180;

export default function WaterfallPhotoStack() {
  const { sectionLabel, title, subtitle, pullLabel, cards } = siteConfig.waterfallPhotos;
  const [pullPx, setPullPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartYRef = useRef(0);
  const dragStartPullRef = useRef(0);
  const lastSoundIndexRef = useRef(0);

  const totalSteps = Math.max(1, cards.length - 1);
  const progress = Math.max(0, Math.min(1, pullPx / MAX_PULL_PX));
  const currentCardIndex = Math.min(
    cards.length - 1,
    Math.floor(progress * totalSteps + 0.35)
  );

  const updatePull = (nextPx) => {
    const clamped = Math.max(0, Math.min(MAX_PULL_PX, nextPx));
    setPullPx(clamped);

    const nextIdx = Math.min(
      cards.length - 1,
      Math.floor((clamped / MAX_PULL_PX) * totalSteps + 0.35)
    );
    if (nextIdx !== lastSoundIndexRef.current) {
      lastSoundIndexRef.current = nextIdx;
      audioManager.playPaperRustle();
    }
  };

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartYRef.current = e.clientY;
    dragStartPullRef.current = pullPx;
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const deltaY = e.clientY - dragStartYRef.current;
    updatePull(dragStartPullRef.current + deltaY);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
  };

  const stepToCard = (targetIdx) => {
    const targetProgress = targetIdx / totalSteps;
    updatePull(targetProgress * MAX_PULL_PX);
  };

  return (
    <div className="relative mx-auto my-18 max-w-4xl px-2 sm:my-28 sm:px-4">
      <CoffeeRingStain className="absolute -right-8 -top-10 h-44 w-44 opacity-80" />
      <PressedRose className="absolute -left-6 top-16 hidden h-36 w-32 -rotate-12 md:block" />
      <LaceDoily className="absolute -bottom-8 left-1/2 h-56 w-56 -translate-x-1/2 opacity-60" />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <span
          className="inline-flex items-center gap-2 rounded-full border border-[#b59777] bg-[#f8efe0]/90 px-4 py-1 text-[11px] tracking-[0.22em] text-[#6d4f3b]"
          style={{ fontFamily: 'var(--font-typewriter)' }}
        >
          <Sparkles className="h-3.5 w-3.5 text-[#b97779]" />
          {sectionLabel}
        </span>
        <h3
          className="mt-3 text-3xl font-semibold text-[#3f2b20] sm:text-4xl"
          style={{ fontFamily: 'var(--font-serif-display)' }}
        >
          {title}
        </h3>
        <p className="mt-2.5 text-base leading-relaxed text-[#654c3b] sm:text-lg">
          {subtitle}
        </p>
      </div>

      {/* Papan Dasar Scrapbook Waterfall Card */}
      <div className="aged-parchment vintage-stitched relative z-10 mx-auto mt-9 max-w-xl rounded-2xl border-2 border-[#b79875] px-4 pb-8 pt-8 sm:px-10 sm:pb-10">
        <div className="washi-tape washi-rose pointer-events-none absolute -top-3 left-6 h-6 w-24 -rotate-3 sm:left-8" />
        <AntiqueStamp
          label="ALBUM"
          year={`0${currentCardIndex + 1}`}
          sub="PULL TAB"
          className="absolute right-2 -top-4 w-16 rotate-6 sm:-right-3 sm:-top-5 sm:w-20"
        />

        {/* Indikator foto yang sedang terbuka */}
        <div className="mb-5 flex items-center justify-between border-b border-dashed border-[#bfa483] pb-3">
          <span
            className="text-xs tracking-[0.18em] text-[#7a5b44]"
            style={{ fontFamily: 'var(--font-typewriter)' }}
          >
            FOTO TERBUKA: {currentCardIndex + 1} / {cards.length}
          </span>
          <div className="flex items-center gap-1.5">
            {cards.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => stepToCard(idx)}
                aria-label={`Buka foto ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx <= currentCardIndex
                    ? 'w-5 bg-[#b97779]'
                    : 'w-2.5 bg-[#d4bfa3] hover:bg-[#b59777]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* AREA TUMPUKAN FOTO 3D (WATERFALL STACK) */}
        <div className="perspective-1400 relative mx-auto w-full max-w-[360px]">
          {/* Lipatan kertas akordeon di atas tumpukan */}
          <div className="mx-auto mb-1.5 flex w-[90%] flex-col gap-1">
            {cards.slice(0, -1).map((c, idx) => {
              const segStart = idx / totalSteps;
              const segEnd = (idx + 1) / totalSteps;
              const localFlip = Math.max(0, Math.min(1, (progress - segStart) / (segEnd - segStart)));
              return (
                <div
                  key={`hinge-${c.id}`}
                  className="h-1.5 rounded-t-sm border-t border-[#b79875]/70 bg-[#e6d5bc] transition-all duration-100"
                  style={{
                    opacity: 0.45 + localFlip * 0.55,
                    transform: `scaleX(${0.92 + idx * 0.015})`,
                  }}
                />
              );
            })}
          </div>

          {/* Tumpukan Kartu Foto Bertingkat — proporsi seimbang di HP & desktop dengan ruang aman di atas slot */}
          <div className="relative h-[375px] w-full sm:h-[415px]">
            {cards.map((card, idx) => {
              const isLast = idx === cards.length - 1;
              const segStart = idx / totalSteps;
              const segEnd = (idx + 1) / totalSteps;
              const flipAmount = isLast
                ? 0
                : Math.max(0, Math.min(1, (progress - segStart) / (segEnd - segStart)));

              const rotateX = flipAmount * 155;
              const stackOffsetY = Math.min(20, Math.max(0, (idx - currentCardIndex) * 4));
              const stackScale = 1 - Math.max(0, idx - currentCardIndex) * 0.02;
              const zIndex = flipAmount > 0.52 ? idx + 1 : cards.length + 10 - idx;
              const cardSrc = encodeURI(card.src);

              return (
                <div
                  key={card.id}
                  style={{
                    zIndex,
                    transformOrigin: 'top center',
                    transform: `translateY(${stackOffsetY - flipAmount * 22}px) scale(${stackScale}) rotateX(${rotateX}deg)`,
                    opacity: flipAmount > 0.72 ? Math.max(0.08, 1 - (flipAmount - 0.72) * 3.2) : 1,
                    transition: isDragging ? 'none' : 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s',
                  }}
                  className="transform-style-3d paper-cutout absolute inset-x-0 top-0 rounded-sm border border-[#d6c0a2] bg-[#fffdf8] p-3 pb-4"
                >
                  <div className="mb-2 flex items-center justify-between border-b border-dashed border-[#d8c3a5] pb-1.5">
                    <span
                      className="text-[10px] font-bold tracking-[0.18em] text-[#8a684e]"
                      style={{ fontFamily: 'var(--font-typewriter)' }}
                    >
                      {card.date}
                    </span>
                    <span
                      className="text-[10px] text-[#b97779]"
                      style={{ fontFamily: 'var(--font-typewriter)' }}
                    >
                      {isLast ? '★ RAHASIA' : `TARIK #${idx + 1}`}
                    </span>
                  </div>

                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#eadbc6]">
                    <PhotoCorners color="#4a3528" />
                    <img
                      src={cardSrc}
                      alt=""
                      aria-hidden="true"
                      draggable={false}
                      className="pointer-events-none absolute inset-0 h-full w-full scale-110 select-none object-cover opacity-35 blur-md sepia-[0.25]"
                    />
                    <img
                      src={cardSrc}
                      alt={card.title}
                      draggable={false}
                      className="relative z-10 h-full w-full select-none object-contain sepia-[0.1]"
                    />
                  </div>

                  {/* Judul & Catatan 2 baris dengan ruang bersih */}
                  <div className="mt-2.5 min-h-[62px] px-1 text-center">
                    <p
                      className="text-xl font-semibold leading-tight text-[#3f2b20]"
                      style={{ fontFamily: 'var(--font-handwriting)' }}
                    >
                      {card.title}
                    </p>
                    <p className="mt-1 text-sm leading-snug text-[#6a4f3d]">
                      {card.note}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* MEKANISME PENARIK PITA COKELAT — diberi jarak lega mt-5 di bawah kartu Polaroid */}
          <div className="relative mt-5 flex flex-col items-center">
            <div className="relative z-20 h-3 w-40 rounded-full border border-[#9f7d5b] bg-[#bfa280] shadow-inner" />

            <div
              className="relative flex w-full flex-col items-center"
              style={{ height: `${MAX_PULL_PX + 132}px` }}
            >
              <div className="pointer-events-none absolute bottom-10 top-2 w-px border-l-2 border-dashed border-[#a98a68]/55" />

              <div
                className="kraft-texture pointer-events-none w-16 rounded-b-sm border-x border-[#9f7d5b] shadow-sm"
                style={{
                  height: `${24 + pullPx}px`,
                  transition: isDragging ? 'none' : 'height 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <div className="mx-auto h-full w-px border-l border-dashed border-[#6e4f37]/50" />
              </div>

              <motion.div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                whileHover={{ scale: 1.04 }}
                className={`kraft-texture paper-cutout relative z-30 -mt-1 flex touch-none select-none flex-col items-center rounded-b-xl border-2 border-[#8c6745] px-5 py-2.5 text-center ${
                  isDragging ? 'cursor-grabbing ring-2 ring-[#b97779]/60' : 'cursor-grab'
                }`}
              >
                <span className="mb-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#b88c4f] bg-[#efe4d2] shadow-inner" />

                <span
                  className="inline-flex items-center gap-1 text-[11px] font-bold tracking-[0.16em] text-[#4a3223]"
                  style={{ fontFamily: 'var(--font-typewriter)' }}
                >
                  {progress > 0.92 ? 'SEMUA TERBUKA ♥' : pullLabel}
                </span>

                <span className="mt-0.5 text-[10px] text-[#6d4e37]">
                  {isDragging
                    ? `${Math.round(progress * 100)}% ditarik`
                    : 'Pegang & seret ke bawah'}
                </span>

                <div className="twine-vertical mt-1 h-4 w-[4px] rounded-full" />
              </motion.div>

              {pullPx < 15 && !isDragging && (
                <motion.div
                  animate={{ y: [0, 7, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none mt-2 flex items-center gap-1 text-xs text-[#8a684e]"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                  <span style={{ fontFamily: 'var(--font-handwriting)', fontSize: '1.1rem' }}>
                    Tarik makin jauh untuk buka foto berikutnya!
                  </span>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-2 border-t border-dashed border-[#c7ae90] pt-4">
          <button
            type="button"
            onClick={() => stepToCard(Math.min(cards.length - 1, currentCardIndex + 1))}
            disabled={currentCardIndex >= cards.length - 1}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#4a3528] px-4 py-1.5 text-xs font-semibold text-[#faf2e2] transition hover:bg-[#5e4434] disabled:opacity-40"
          >
            <ChevronsDown className="h-3.5 w-3.5" />
            Tarik +1 Foto
          </button>
          <button
            type="button"
            onClick={() => stepToCard(0)}
            disabled={pullPx === 0}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#b59777] bg-[#f4e8d5] px-4 py-1.5 text-xs font-semibold text-[#5a3f2f] transition hover:bg-[#e8d5ba] disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Tutup Tumpukan
          </button>
        </div>
      </div>
    </div>
  );
}
