import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, RotateCw, Sparkles, Compass } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { audioManager } from '../utils/audioManager';
import TwineTiedCard from './TwineTiedCard';
import WaterfallPhotoStack from './WaterfallPhotoStack';
import {
  LaceDoily,
  PressedRose,
  PressedBotanical,
  CoffeeRingStain,
  AntiqueStamp,
  TornBookScrap,
  VintageTicket,
  BrassPaperclip,
  PhotoCorners,
  VintageFlourish,
} from './VintageOrnaments';

gsap.registerPlugin(ScrollTrigger);

function FlippablePolaroid({ item, index }) {
  const [flipped, setFlipped] = useState(false);
  const photoSrc = encodeURI(item.src);

  const tapeClass =
    item.tape === 'sage'
      ? 'washi-sage'
      : item.tape === 'gold'
      ? 'washi-gold'
      : 'washi-rose';

  const handleFlip = () => {
    audioManager.playPaperRustle();
    setFlipped((prev) => !prev);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: item.tilt * 1.4 }}
      whileInView={{ opacity: 1, y: 0, rotate: item.tilt }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03, rotate: 0, zIndex: 20 }}
      onClick={handleFlip}
      className="polaroid-card perspective-1000 relative mx-auto w-full max-w-[300px] cursor-pointer select-none"
    >
      {/* Washi tape + klip kuningan pada Polaroid */}
      <div
        className={`washi-tape ${tapeClass} pointer-events-none absolute -top-3.5 left-1/2 z-30 h-7 w-28 -translate-x-1/2 -rotate-2`}
      />
      {index === 1 && (
        <BrassPaperclip className="absolute -top-5 right-5 z-30 h-11 w-6 rotate-6" />
      )}

      <div
        className={`transform-style-3d relative h-[370px] w-full transition-transform duration-700 ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Sisi Depan Polaroid dengan Sudut Bingkai Klasik */}
        <div className="backface-hidden paper-cutout absolute inset-0 flex flex-col rounded-[2px] border border-[#d6c0a2] bg-[#fffdf8] p-3.5 pb-5">
          <div className="relative h-60 w-full overflow-hidden rounded-[2px] bg-[#eadcc9]">
            <PhotoCorners color="#3f2b20" />
            <img
              src={photoSrc}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-md sepia-[0.25]"
            />
            <img
              src={photoSrc}
              alt={item.caption}
              className="relative z-10 h-full w-full object-contain sepia-[0.12] contrast-[0.98]"
              loading="lazy"
            />
            <span
              className="absolute bottom-2.5 right-2.5 z-20 rounded-xs bg-[#3f2b20]/75 px-2 py-0.5 text-[10px] tracking-wider text-[#faf2e2]"
              style={{ fontFamily: 'var(--font-typewriter)' }}
            >
              {item.date}
            </span>
          </div>

          <div className="mt-3 flex flex-1 flex-col justify-between text-center">
            <p
              className="text-xl leading-snug text-[#3f2b20]"
              style={{ fontFamily: 'var(--font-handwriting)' }}
            >
              {item.caption}
            </p>
            <span className="mt-1 inline-flex items-center justify-center gap-1 text-[11px] text-[#8d6f5a]">
              <RotateCw className="h-3 w-3" />
              Tap untuk balik & baca catatan
            </span>
          </div>
        </div>

        {/* Sisi Belakang Polaroid (Catatan Rahasia Bergaris) */}
        <div className="backface-hidden rotate-y-180 paper-cutout lined-paper absolute inset-0 flex flex-col justify-between rounded-[2px] border border-[#c9b091] p-6 text-center">
          <div className="flex items-center justify-between border-b border-dashed border-[#bfa483] pb-2">
            <span
              className="text-[11px] uppercase tracking-widest text-[#7c5f49]"
              style={{ fontFamily: 'var(--font-typewriter)' }}
            >
              Catatan Rahasia
            </span>
            <span
              className="text-[11px] text-[#b97779]"
              style={{ fontFamily: 'var(--font-typewriter)' }}
            >
              {item.date}
            </span>
          </div>

          <p
            className="my-auto text-2xl leading-relaxed text-[#3f2b20]"
            style={{ fontFamily: 'var(--font-handwriting)' }}
          >
            “{item.backNote}”
          </p>

          <span className="inline-flex items-center justify-center gap-1 text-xs text-[#7c5f49]">
            <RotateCw className="h-3 w-3" />
            Tap untuk kembali ke foto
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function ScrapbookParallax({ isVisible, onJumpToGame }) {
  const containerRef = useRef(null);
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    if (!isVisible) return;
    const fullText = siteConfig.scrapbook.typewriterLines.join(' ');
    let idx = 0;
    const timer = setInterval(() => {
      idx += 1;
      setTypedText(fullText.slice(0, idx));
      if (idx >= fullText.length) {
        clearInterval(timer);
      }
    }, 34);
    return () => clearInterval(timer);
  }, [isVisible]);

  // GSAP Multi-layer Parallax pada ornamen scrapbook vintage
  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to('.parallax-slow', {
        yPercent: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to('.parallax-fast', {
        yPercent: -38,
        rotation: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      gsap.to('.parallax-reverse', {
        yPercent: 22,
        rotation: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top center',
          end: 'bottom top',
          scrub: 1.1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="paper-texture relative overflow-hidden pb-20 pt-20 sm:pb-28 sm:pt-28"
    >
      {/* Layer Ornamen Vintage Ephemera Parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <LaceDoily className="parallax-slow absolute -left-16 top-12 h-56 w-56 opacity-75 sm:h-72 sm:w-72" />
        <CoffeeRingStain className="parallax-slow absolute left-6 top-72 h-44 w-44 opacity-85 sm:left-20" />
        <PressedRose className="parallax-fast absolute -right-4 top-24 h-36 w-32 rotate-12 sm:right-10 sm:h-44 sm:w-40" />

        <div className="parallax-reverse absolute -left-4 top-[28%] hidden -rotate-6 lg:block">
          <TornBookScrap
            heading="Vintage Diary • Vol. I"
            excerpt="Every photograph holds a whisper of laughter, a warm afternoon, and a quiet promise kept close to the heart..."
          />
        </div>

        <PressedBotanical className="parallax-fast absolute right-4 top-[38%] hidden h-44 w-32 -rotate-12 opacity-90 lg:block" />
        <CoffeeRingStain className="parallax-slow absolute bottom-40 left-8 h-48 w-48 opacity-75" />
        <LaceDoily className="parallax-slow absolute -right-14 bottom-24 h-60 w-60 opacity-65" />
      </div>

      {/* Konten Utama Scrapbook */}
      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        {/* Header Hero Scrapbook */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span
            className="inline-flex items-center gap-2 rounded-full border border-[#b79875] bg-[#faf2e2]/95 px-4 py-1 text-xs tracking-[0.22em] text-[#6d4f3b] shadow-xs"
            style={{ fontFamily: 'var(--font-typewriter)' }}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#b88c4f]" />
            {siteConfig.scrapbook.chapterLabel}
          </span>

          <h1
            className="mt-5 text-4xl font-semibold leading-tight text-[#3f2b20] sm:text-6xl"
            style={{ fontFamily: 'var(--font-serif-display)' }}
          >
            {siteConfig.scrapbook.headline}{' '}
            <span
              className="inline-block text-[#b97779] italic"
              style={{ fontFamily: 'var(--font-handwriting)', fontSize: '1.22em' }}
            >
              {siteConfig.recipientName}!
            </span>
          </h1>

          <VintageFlourish className="mt-3 w-52" />

          {/* Kartu kutipan mesin tik di atas kertas tua + tiket vintage */}
          <div className="aged-parchment vintage-stitched relative mx-auto mt-7 max-w-2xl rounded-md border border-[#bfa280] px-6 py-6 sm:px-9">
            <div className="washi-tape washi-gold pointer-events-none absolute -top-3 left-8 h-6 w-24 -rotate-3" />
            <AntiqueStamp
              label="SPECIAL"
              year={siteConfig.birthdayAge}
              sub="ARCHIVE"
              className="absolute -right-3 -top-5 hidden w-16 rotate-6 sm:inline-block"
            />
            <p
              className="min-h-[68px] text-sm leading-relaxed text-[#4f3829] sm:text-base"
              style={{ fontFamily: 'var(--font-typewriter)' }}
            >
              {typedText}
              <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-[#b97779] align-middle" />
            </p>
          </div>

          {/* Tiket vintage + Tombol pintas */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <VintageTicket
              title="ADMIT TWO"
              code={`AGE ${siteConfig.birthdayAge}`}
              note="BIRTHDAY EDITION"
              className="-rotate-1"
            />
            <button
              type="button"
              onClick={onJumpToGame}
              className="inline-flex items-center gap-2 rounded-full bg-[#3f2b20] px-6 py-2.5 text-sm font-medium text-[#faf2e2] shadow-md transition hover:bg-[#573d2e]"
            >
              <Compass className="h-4 w-4 text-[#e2be84]" />
              Langsung ke Peta Mini-Game
            </button>
          </div>
          <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-[#765944]">
            <ArrowDown className="h-4 w-4 animate-bounce" />
            scroll pelan untuk membuka kartu tali cokelat & tumpukan foto tarik
          </p>
        </motion.div>

        {/* FITUR BARU 1: Kartu Terikat Tali Cokelat */}
        <div id="twine-card-section" className="scroll-mt-16">
          <TwineTiedCard />
        </div>

        {/* FITUR BARU 2: Tumpukan Foto dengan Penarik (Waterfall Pull-Tab) */}
        <div id="waterfall-stack-section" className="scroll-mt-16">
          <WaterfallPhotoStack />
        </div>

        {/* Galeri Polaroid Interaktif (Bisa Dibalik!) */}
        <div className="mt-16 sm:mt-22">
          <div className="mb-10 text-center">
            <span
              className="text-xs uppercase tracking-[0.22em] text-[#8a684e]"
              style={{ fontFamily: 'var(--font-typewriter)' }}
            >
              POTRET POLAROID • CATATAN DI BALIK FOTO
            </span>
            <VintageFlourish className="mt-2 w-40" />
            <p
              className="mt-2 text-2xl text-[#5c4333] sm:text-3xl"
              style={{ fontFamily: 'var(--font-handwriting)' }}
            >
              Klik foto Polaroid di bawah ini untuk membalik & membaca pesan tersembunyi ↓
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
            {siteConfig.scrapbook.polaroids.map((item, idx) => (
              <FlippablePolaroid key={item.id} item={item} index={idx} />
            ))}
          </div>
        </div>

        {/* Mini Timeline Catatan Sobekan Kertas */}
        <div className="mt-20 sm:mt-24">
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
            {siteConfig.scrapbook.timelineNotes.map((note, idx) => (
              <motion.div
                key={note.year}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="aged-parchment torn-bottom relative rounded-t-md border border-[#c9b091] p-6 pb-8"
              >
                <div className="washi-tape washi-kraft pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-1" />
                <span
                  className="inline-block rounded bg-[#e2d0b6] px-2.5 py-0.5 text-xs tracking-wider text-[#644937]"
                  style={{ fontFamily: 'var(--font-typewriter)' }}
                >
                  {note.year}
                </span>
                <h3
                  className="mt-3 text-xl font-semibold text-[#3f2b20]"
                  style={{ fontFamily: 'var(--font-serif-display)' }}
                >
                  {note.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#5c4333]">{note.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
