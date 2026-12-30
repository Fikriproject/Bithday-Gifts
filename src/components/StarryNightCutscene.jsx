import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Gift, Sparkles, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { audioManager } from '../utils/audioManager';

/**
 * Cutscene Romantis Malam Berbintang (4 Fase Berurutan):
 * - Fase 1 (0–2.4s): Langit berubah malam berbintang + karakter kamu berjalan menghampiri pacarmu
 * - Fase 2 (2.4–4.8s): Keduanya berhadapan & berpegangan tangan dengan cahaya hati lembut
 * - Fase 3 (4.8–7.0s): Kamu melangkah ke samping, merangkul bahunya, dan kalian berdua menatap langit malam
 * - Fase 4 (7.0s+): Bintang jatuh melintas indah di langit malam disertai kalimat romantis
 */
export default function StarryNightCutscene({ onClose, onGoToFinale }) {
  const canvasRef = useRef(null);
  const [phaseLabel, setPhaseLabel] = useState('Langit malam mulai turun...');
  const [showQuote, setShowQuote] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const ending = siteConfig.game.starryEnding;
  const girlColors = siteConfig.game.characterColors;
  const boyColors = siteConfig.game.partnerColors;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    setShowQuote(false);
    setPhaseLabel('Langit berubah menjadi malam berbintang...');
    audioManager.playCelebration();

    let animId;
    const startTime = performance.now();

    // Bintang tetap yang berkelip
    const stars = Array.from({ length: 115 }, (_, i) => ({
      x: ((i * 73.7) % 100) / 100,
      y: ((i * 31.3) % 62) / 100,
      r: 0.7 + (i % 4) * 0.45,
      twinkleSpeed: 1.5 + (i % 5) * 0.6,
      phase: i * 1.1,
    }));

    // Kunang-kunang hangat di padang rumput malam
    const fireflies = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random(),
      y: 0.56 + Math.random() * 0.36,
      phase: i * 0.9,
      speed: 0.4 + Math.random() * 0.7,
    }));

    // Bintang jatuh (shooting stars)
    const shootingStars = [];
    let lastShootTime = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const isCompact =
        window.innerWidth <= 768 ||
        Boolean(window.matchMedia?.('(pointer: coarse)').matches);
      const dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1.35 : 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const drawGirl = (x, y, pose, leanX, headTiltUp, now) => {
      ctx.save();
      ctx.translate(x + leanX, y);

      // Bayangan di rumput
      ctx.fillStyle = 'rgba(10, 12, 26, 0.35)';
      ctx.beginPath();
      ctx.ellipse(0, 28, 18, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      const breathe = Math.sin(now * 0.003) * -1.2;
      ctx.translate(0, breathe);

      ctx.strokeStyle = 'rgba(250, 242, 226, 0.85)';
      ctx.lineWidth = 2.6;
      ctx.lineJoin = 'round';

      // Kaki
      ctx.fillStyle = '#3b2820';
      ctx.fillRect(-7, 13, 5, 14);
      ctx.fillRect(2, 13, 5, 14);

      // Gaun / Dress
      ctx.fillStyle = girlColors.dress;
      ctx.beginPath();
      ctx.moveTo(-14, 16);
      ctx.lineTo(-9, -10);
      ctx.lineTo(9, -10);
      ctx.lineTo(15, 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Tangan kanan terjulur saat pegangan tangan di Fase 2
      if (pose === 'holding') {
        ctx.strokeStyle = girlColors.skin;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(8, -2);
        ctx.quadraticCurveTo(18, 2, 27, 0);
        ctx.stroke();
      }

      // Kepala & rambut panjang
      ctx.save();
      ctx.translate(0, -23);
      ctx.rotate(headTiltUp * -0.14);

      ctx.fillStyle = girlColors.hair;
      ctx.strokeStyle = 'rgba(250, 242, 226, 0.85)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Rambut tergerai ke bahu
      ctx.beginPath();
      ctx.roundRect(-15, 0, 30, 14, 7);
      ctx.fill();

      if (pose !== 'sky') {
        // Wajah menghadap kanan (ke arah kamu)
        ctx.fillStyle = girlColors.skin;
        ctx.beginPath();
        ctx.arc(3, 0, 11.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = girlColors.hair;
        ctx.beginPath();
        ctx.arc(1, -5, 12, Math.PI, 0);
        ctx.fill();
        // Mata tersenyum hangat
        ctx.strokeStyle = '#3f2b20';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(6, -1, 2.4, Math.PI + 0.3, -0.3);
        ctx.stroke();
        ctx.fillStyle = 'rgba(215, 128, 130, 0.5)';
        ctx.beginPath();
        ctx.ellipse(7, 3, 3, 1.6, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Menghadap langit malam (tampak belakang-serong dengan pita rambut & sedikit pipi menengadah)
        ctx.fillStyle = '#e5be7a';
        ctx.beginPath();
        ctx.arc(0, -11, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      ctx.restore();
    };

    const drawBoy = (x, y, pose, walkCycle, isWalking, armWrapProgress, now) => {
      ctx.save();
      ctx.translate(x, y);

      ctx.fillStyle = 'rgba(10, 12, 26, 0.35)';
      ctx.beginPath();
      ctx.ellipse(0, 29, 19, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      const stride = isWalking ? Math.sin(walkCycle) : 0;
      const bob = isWalking ? Math.abs(Math.sin(walkCycle)) * -5 : Math.sin(now * 0.0028 + 1) * -1.2;
      ctx.translate(0, bob);

      ctx.strokeStyle = 'rgba(250, 242, 226, 0.85)';
      ctx.lineWidth = 2.6;
      ctx.lineJoin = 'round';

      // Celana & kaki melangkah
      ctx.fillStyle = boyColors.pants;
      ctx.fillRect(-8 + stride * 5, 13, 6, 15);
      ctx.fillRect(2 - stride * 5, 13, 6, 15);

      // Jaket / kemeja kamu
      ctx.fillStyle = boyColors.jacket;
      ctx.beginPath();
      ctx.roundRect(-13, -12, 26, 28, 7);
      ctx.fill();
      ctx.stroke();

      // Kerah kemeja dalam
      if (pose !== 'sky') {
        ctx.fillStyle = boyColors.shirt;
        ctx.beginPath();
        ctx.moveTo(-4, -12);
        ctx.lineTo(0, -3);
        ctx.lineTo(4, -12);
        ctx.closePath();
        ctx.fill();
      }

      // Tangan kiri terjulur saat pegangan tangan (Fase 2)
      if (pose === 'holding') {
        ctx.strokeStyle = boyColors.skin;
        ctx.lineWidth = 5.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-10, -2);
        ctx.quadraticCurveTo(-20, 2, -28, 0);
        ctx.stroke();
      }

      // Lengan kiri merangkul bahu pacarmu dengan hangat! (Fase 3 & 4)
      if (armWrapProgress > 0.05) {
        const reach = armWrapProgress * 46;
        ctx.strokeStyle = boyColors.jacket;
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-10, -7);
        ctx.quadraticCurveTo(-10 - reach * 0.5, -13, -10 - reach, -5);
        ctx.stroke();

        // Tangan lembut di bahu kiri pacarmu
        ctx.fillStyle = boyColors.skin;
        ctx.beginPath();
        ctx.arc(-10 - reach, -5, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Kepala & rambut
      ctx.save();
      ctx.translate(0, -25);
      ctx.rotate(pose === 'sky' ? 0.08 : 0);

      ctx.fillStyle = boyColors.hair;
      ctx.strokeStyle = 'rgba(250, 242, 226, 0.85)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, 15.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (pose !== 'sky') {
        // Wajah menghadap kiri (ke arah pacarmu)
        ctx.fillStyle = boyColors.skin;
        ctx.beginPath();
        ctx.arc(-3, 1, 11.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = boyColors.hair;
        ctx.beginPath();
        ctx.arc(0, -5, 12.5, Math.PI, 0);
        ctx.fill();

        if (boyColors.hasGlasses) {
          ctx.strokeStyle = '#3f2b20';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(-7, 0, 3.5, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.strokeStyle = '#3f2b20';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(-6, -1, 2.4, Math.PI + 0.3, -0.3);
          ctx.stroke();
        }
      }

      ctx.restore();
      ctx.restore();
    };

    const render = (now) => {
      const elapsed = (now - startTime) / 1000;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;

      // Update label cerita halus tiap fase
      if (elapsed > 2.3 && elapsed <= 4.7) {
        setPhaseLabel('Berhadapan & berpegangan tangan...');
      } else if (elapsed > 4.7 && elapsed <= 6.8) {
        setPhaseLabel('Merangkul hangat & menatap langit malam bersama...');
      } else if (elapsed > 6.8) {
        setPhaseLabel('Bintang jatuh untuk hari ulang tahunmu ✦');
        setShowQuote(true);
      }

      // 1. Transisi Langit Sore -> Malam Berbintang
      const nightMix = Math.min(1, elapsed / 2.2);
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      if (nightMix < 1) {
        skyGrad.addColorStop(0, `rgb(${Math.round(92 - 74 * nightMix)}, ${Math.round(72 - 50 * nightMix)}, ${Math.round(95 - 48 * nightMix)})`);
        skyGrad.addColorStop(0.55, `rgb(${Math.round(168 - 130 * nightMix)}, ${Math.round(115 - 75 * nightMix)}, ${Math.round(118 - 48 * nightMix)})`);
        skyGrad.addColorStop(1, `rgb(${Math.round(190 - 132 * nightMix)}, ${Math.round(145 - 98 * nightMix)}, ${Math.round(120 - 52 * nightMix)})`);
      } else {
        skyGrad.addColorStop(0, '#12162f');
        skyGrad.addColorStop(0.55, '#262846');
        skyGrad.addColorStop(1, '#3a2f44');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // 2. Bintang berkelip di langit malam
      for (const s of stars) {
        const twinkle = 0.45 + 0.55 * Math.sin(now * 0.002 * s.twinkleSpeed + s.phase);
        ctx.fillStyle = `rgba(255, 248, 224, ${nightMix * twinkle})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Bulan sabit vintage bercahaya lembut
      if (nightMix > 0.2) {
        const moonX = w * 0.8;
        const moonY = h * 0.19;
        const moonGlow = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 72);
        moonGlow.addColorStop(0, `rgba(255, 240, 195, ${0.35 * nightMix})`);
        moonGlow.addColorStop(1, 'rgba(255, 240, 195, 0)');
        ctx.fillStyle = moonGlow;
        ctx.beginPath();
        ctx.arc(moonX, moonY, 72, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.globalAlpha = nightMix;
        ctx.fillStyle = '#fff3cf';
        ctx.beginPath();
        ctx.arc(moonX, moonY, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#181c38';
        ctx.beginPath();
        ctx.arc(moonX - 8, moonY - 5, 19, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 4. Bintang Jatuh (Shooting Stars) — mulai banyak melintas di Fase 3 & 4!
      if (elapsed > 5.0 && now - lastShootTime > 1250) {
        lastShootTime = now;
        shootingStars.push({
          x: w * (0.18 + Math.random() * 0.65),
          y: h * (0.06 + Math.random() * 0.25),
          vx: -(260 + Math.random() * 140),
          vy: 115 + Math.random() * 65,
          life: 1,
        });
      }

      for (const st of shootingStars) {
        st.x += st.vx * 0.016;
        st.y += st.vy * 0.016;
        st.life -= 0.015;
        if (st.life > 0) {
          const tailX = st.x - st.vx * 0.22;
          const tailY = st.y - st.vy * 0.22;
          const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 250, 224, ${st.life})`);
          grad.addColorStop(0.4, `rgba(245, 206, 134, ${st.life * 0.6})`);
          grad.addColorStop(1, 'rgba(245, 206, 134, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(st.x, st.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 252, 236, ${st.life})`;
          ctx.beginPath();
          ctx.arc(st.x, st.y, 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      while (shootingStars.length > 0 && shootingStars[0].life <= 0) {
        shootingStars.shift();
      }

      // 5. Siluet Bukit Malam Paper-Craft
      const hillY = h * 0.68;
      ctx.fillStyle = '#1f233a';
      ctx.beginPath();
      ctx.moveTo(0, hillY + 20);
      ctx.quadraticCurveTo(w * 0.28, hillY - 38, w * 0.56, hillY + 6);
      ctx.quadraticCurveTo(w * 0.82, hillY + 42, w, hillY - 14);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#29323e';
      ctx.beginPath();
      ctx.moveTo(0, hillY + 38);
      ctx.quadraticCurveTo(w * 0.5, hillY - 12, w, hillY + 34);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      // 6. Koreografi Karakter Kamu & Pacarmu!
      const centerX = w * 0.5;
      const groundY = hillY + 32;

      const girlX = centerX - 24;
      let boyX = w + 40;
      let pose = 'stand';
      let isWalking = false;
      let armWrap = 0;
      let girlLean = 0;
      let headTiltUp = 0;

      if (elapsed < 2.4) {
        // Fase 1: Kamu berjalan masuk dari kanan menghampiri pacarmu
        const t = Math.min(1, elapsed / 2.2);
        const eased = 1 - Math.pow(1 - t, 3);
        boyX = (w * 0.88) + ((centerX + 32) - w * 0.88) * eased;
        isWalking = t < 0.96;
        pose = 'stand';
      } else if (elapsed < 4.8) {
        // Fase 2: Berhadapan & Berpegangan Tangan!
        boyX = centerX + 32;
        pose = 'holding';
      } else {
        // Fase 3 & 4: Melangkah merapat ke samping, merangkul, dan menatap langit malam!
        const tHug = Math.min(1, (elapsed - 4.8) / 1.4);
        const easedHug = tHug * tHug * (3 - 2 * tHug);
        boyX = (centerX + 32) - easedHug * 14; // merapat berdampingan
        pose = tHug > 0.35 ? 'sky' : 'holding';
        armWrap = easedHug;
        girlLean = easedHug * 5; // kepala pacarmu condong lembut ke bahumu
        headTiltUp = easedHug;
      }

      drawGirl(girlX, groundY, pose, girlLean, headTiltUp, now);
      drawBoy(boyX, groundY - 2, pose, elapsed * 10, isWalking, armWrap, now);

      // Cahaya hati hangat di antara tangan yang berpegangan (Fase 2) & di atas bahu saat merangkul (Fase 3+)
      if (elapsed >= 2.5) {
        const heartAlpha = elapsed < 4.8 ? Math.min(1, (elapsed - 2.5) * 1.4) : 0.75;
        const heartY = elapsed < 4.8 ? groundY - 12 - Math.sin(now * 0.004) * 5 : groundY - 56 - Math.sin(now * 0.003) * 4;
        const heartX = elapsed < 4.8 ? centerX + 4 : centerX - 2;

        ctx.save();
        ctx.translate(heartX, heartY);
        ctx.globalAlpha = heartAlpha;
        const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
        glow.addColorStop(0, 'rgba(235, 162, 165, 0.75)');
        glow.addColorStop(1, 'rgba(235, 162, 165, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#e59ca0';
        ctx.beginPath();
        ctx.moveTo(0, 5);
        ctx.bezierCurveTo(-10, -2, -10, -10, 0, -4);
        ctx.bezierCurveTo(10, -10, 10, -2, 0, 5);
        ctx.fill();
        ctx.restore();
      }

      // 7. Kunang-kunang malam berkilau lembut
      for (const ff of fireflies) {
        const fx = (ff.x * w) + Math.sin(now * 0.0009 * ff.speed + ff.phase) * 24;
        const fy = (ff.y * h) + Math.cos(now * 0.0012 * ff.speed + ff.phase) * 16;
        const pulse = 0.35 + 0.65 * Math.abs(Math.sin(now * 0.0025 + ff.phase));
        ctx.fillStyle = `rgba(255, 228, 138, ${nightMix * pulse * 0.85})`;
        ctx.beginPath();
        ctx.arc(fx, fy, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [replayKey, girlColors, boyColors]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-40 flex flex-col overflow-hidden bg-[#12162f]"
    >
      {/* Kanvas Cutscene Malam Berbintang */}
      <div className="relative flex-1 w-full">
        <canvas ref={canvasRef} className="block h-full w-full" />

        {/* Badge fase di kiri atas & tombol tutup di kanan atas */}
        <div className="absolute inset-x-4 top-[max(0.85rem,env(safe-area-inset-top))] z-20 flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-[#f2d39c]/35 bg-[#1a1d36]/88 px-3.5 py-1 text-[11px] tracking-wider text-[#f5e7c9]"
            style={{ fontFamily: 'var(--font-typewriter)' }}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#f2d39c]" />
            {phaseLabel}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Kembali ke peta"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f5e7c9]/30 bg-[#1a1d36]/88 text-[#f5e7c9] transition hover:bg-[#2c3157]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Kartu Puisi & Tombol Aksi di Bawah setelah Bintang Jatuh Muncul */}
        {showQuote && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="absolute inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 mx-auto max-w-xl rounded-2xl border border-[#f2d39c]/35 bg-[#171b33]/90 p-4 text-center text-[#faf2e2] shadow-2xl sm:p-5"
          >
            <p
              className="text-xl leading-snug text-[#fff3d6] sm:text-2xl"
              style={{ fontFamily: 'var(--font-handwriting)' }}
            >
              {ending.cutsceneQuote}
            </p>
            <p className="mt-1.5 text-xs text-[#d6c9b8] sm:text-sm">
              {ending.cutsceneSub}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={onGoToFinale}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#c98a8b] px-4 py-2 text-xs font-semibold text-[#faf2e2] shadow transition hover:bg-[#b57677]"
              >
                <Gift className="h-3.5 w-3.5" />
                Lanjut ke Surat & Kue ✨
              </button>
              <button
                type="button"
                onClick={() => setReplayKey((k) => k + 1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f2d39c]/35 bg-[#252a4a]/80 px-3.5 py-2 text-xs font-medium text-[#f5e7c9] transition hover:bg-[#323861]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Tonton Ulang
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[#f5e7c9]/25 px-3.5 py-2 text-xs text-[#d8cab8] transition hover:bg-white/10"
              >
                Lihat Peta Malam
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
