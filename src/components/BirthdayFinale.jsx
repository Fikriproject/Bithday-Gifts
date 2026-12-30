import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Flame, Mic, MicOff, RotateCcw, Sparkles, Heart, MailOpen, Wind, Gift, Star } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { audioManager } from '../utils/audioManager';
import {
  LaceDoily,
  PressedRose,
  CoffeeRingStain,
  AntiqueStamp,
  VintageFlourish,
} from './VintageOrnaments';
import GiftScratchModal from './GiftScratchModal';
import SecretWishModal from './SecretWishModal';

const CANDLE_DEFS = [
  { x: 118, topY: 90, h: 46, color: '#7e9271', resistance: 0.9 },
  { x: 170, topY: 80, h: 56, color: '#b97779', resistance: 1.15 },
  { x: 222, topY: 90, h: 46, color: '#b88c4f', resistance: 1.0 },
];

export default function BirthdayFinale() {
  const [letterOpen, setLetterOpen] = useState(true);
  // 'lit' | 'blowing' | 'out' | 'relighting'
  const [candleStatus, setCandleStatus] = useState('lit');
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState('');
  const [micStrength, setMicStrength] = useState(0);
  const [showGiftAlert, setShowGiftAlert] = useState(false);
  const [giftUnlocked, setGiftUnlocked] = useState(false);
  const [blowCount, setBlowCount] = useState(0);
  const [showSecretModal, setShowSecretModal] = useState(false);
  const [secretUnlocked, setSecretUnlocked] = useState(false);

  const giftTimerRef = useRef(null);
  const secretTimerRef = useRef(null);
  const giftAutoShownRef = useRef(false);
  const secretAutoShownRef = useRef(false);

  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const micCtxRef = useRef(null);
  const micRafRef = useRef(null);
  const micWindRef = useRef(0);

  // State simulasi fisika lilin 60fps
  const simRef = useRef({
    candles: CANDLE_DEFS.map((c) => ({
      ...c,
      life: 1, // 1 = nyala penuh, 0 = padam
      ember: 0, // 0..1 bara merah di sumbu sesaat setelah padam
      bend: 0, // sudut miring api tertiup angin
    })),
    smoke: [], // { x, y, vx, vy, r, alpha, life }
    sparks: [], // { x, y, vx, vy, life, color }
    gust: { active: false, elapsed: 0, duration: 1.55 },
    match: { active: false, elapsed: 0, x: 360, y: 60, litSteps: [false, false, false] },
    celebrated: false,
    blowCount: 0,
  });

  const stopMic = () => {
    if (micRafRef.current) cancelAnimationFrame(micRafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (micCtxRef.current) {
      micCtxRef.current.close().catch(() => {});
      micCtxRef.current = null;
    }
    micWindRef.current = 0;
    setMicStrength(0);
    setMicActive(false);
  };

  useEffect(() => {
    return () => {
      stopMic();
      if (giftTimerRef.current) clearTimeout(giftTimerRef.current);
      if (secretTimerRef.current) clearTimeout(secretTimerRef.current);
    };
  }, []);

  // Tiup ke-1: jeda 2.6 detik -> muncul otomatis Kartu Gosok Clue Kado Fisik.
  // Tiup ke-2: tidak membuka pop-up otomatis (hanya petunjuk lucu di kartu kue).
  // Tiup ke-3: muncul otomatis Secret Ending Modal + konfeti ekstra!
  // Tiup ke-4 dst: tidak ada pop-up otomatis, tapi keduanya tetap bisa dibuka ulang lewat tombol.
  useEffect(() => {
    const clearTimers = () => {
      if (giftTimerRef.current) {
        clearTimeout(giftTimerRef.current);
        giftTimerRef.current = null;
      }
      if (secretTimerRef.current) {
        clearTimeout(secretTimerRef.current);
        secretTimerRef.current = null;
      }
    };

    if (candleStatus === 'out') {
      const requiredBlows = siteConfig.finale.secretBlowEnding?.requiredBlows ?? 3;
      if (blowCount === 1 && !giftAutoShownRef.current) {
        const delay = siteConfig.finale.giftSurprise?.delayMs ?? 2600;
        giftTimerRef.current = setTimeout(() => {
          giftAutoShownRef.current = true;
          setGiftUnlocked(true);
          setShowGiftAlert(true);
          audioManager.playStamp();
        }, delay);
      } else if (blowCount === requiredBlows && !secretAutoShownRef.current) {
        const delay = siteConfig.finale.secretBlowEnding?.delayMs ?? 1200;
        secretTimerRef.current = setTimeout(() => {
          secretAutoShownRef.current = true;
          setSecretUnlocked(true);
          setShowSecretModal(true);
          audioManager.playStamp();
          launchConfetti();
        }, delay);
      }
    } else {
      clearTimers();
    }

    return clearTimers;
  }, [candleStatus, blowCount]);

  const launchConfetti = () => {
    audioManager.playCelebration();
    const colors = ['#c98a8b', '#8fa382', '#c59b5f', '#f5efe6', '#d8a596'];
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.65 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.7 },
        colors,
      });
    }, 320);
  };

  // Mulai animasi tiupan angin realistis saat klik tombol / kue
  const triggerClickBlow = () => {
    const sim = simRef.current;
    if (candleStatus === 'out' || candleStatus === 'relighting') return;
    if (sim.gust.active) return;

    audioManager.playBlowWind();
    sim.gust = { active: true, elapsed: 0, duration: 1.55 };
    setCandleStatus('blowing');
  };

  // Mulai animasi menyalakan kembali dengan batang korek api kayu!
  const triggerMatchRelight = () => {
    const sim = simRef.current;
    if (candleStatus === 'relighting' || candleStatus === 'lit') return;

    stopMic();
    audioManager.playMatchStrike();
    if (sim.blowCount >= 1 && !giftAutoShownRef.current) {
      giftAutoShownRef.current = true;
      setGiftUnlocked(true);
    }
    sim.celebrated = false;
    sim.gust.active = false;
    sim.match = {
      active: true,
      elapsed: 0,
      x: 345,
      y: 48,
      litSteps: [false, false, false],
    };
    setCandleStatus('relighting');
  };

  // Deteksi tiupan mikrofon secara real-time (menggerakkan api secara proporsional!)
  const toggleMicBlow = async () => {
    setMicError('');
    if (micActive) {
      stopMic();
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setMicError('Browser ini belum mendukung fitur tiup mikrofon. Klik tombol Tiup Lilin saja ya!');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      micCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.65;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);

      const listen = () => {
        analyser.getByteFrequencyData(data);
        // Fokus pada frekuensi rendah-menengah khas suara hembusan napas
        let sum = 0;
        const binCount = Math.min(48, data.length);
        for (let i = 0; i < binCount; i++) {
          sum += data[i];
        }
        const avg = sum / binCount;
        // Normalisasi: noise ruangan normal < 26, tiupan pelan 28-55, tiupan kuat > 65
        const wind = Math.max(0, Math.min(1.4, (avg - 24) / 48));
        micWindRef.current = wind;
        setMicStrength(Math.min(100, Math.round((wind / 1.1) * 100)));

        micRafRef.current = requestAnimationFrame(listen);
      };
      listen();
    } catch {
      setMicError('Izin mikrofon ditolak. Kamu tetap bisa klik langsung pada kue atau tombol Tiup Lilin!');
    }
  };

  // Loop Canvas 2D Realistik: Kue Paper-Craft + Fisika Api + Angin + Bara + Asap + Korek Api Kayu
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 340;
    const H = 265;
    const isCompact =
      window.innerWidth <= 768 ||
      Boolean(window.matchMedia?.('(pointer: coarse)').matches);
    const dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1.5 : 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let animId = null;
    let isVisible = true;
    let lastTime = performance.now();

    const spawnSparks = (x, y, count = 10) => {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 25 + Math.random() * 55;
        simRef.current.sparks.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 20,
          life: 0.45 + Math.random() * 0.25,
          color: Math.random() > 0.4 ? '#ffdf85' : '#ff9843',
        });
      }
    };

    const spawnSmoke = (x, y, wind) => {
      simRef.current.smoke.push({
        x: x + (Math.random() - 0.5) * 3,
        y,
        vx: wind * 28 + (Math.random() - 0.5) * 10,
        vy: -(22 + Math.random() * 16),
        r: 3.5 + Math.random() * 3,
        alpha: 0.52,
        life: 1,
      });
    };

    const drawRealisticFlame = (x, y, scale, bendRad, time, seed) => {
      if (scale <= 0.03) return;
      const flicker = Math.sin(time * 0.024 + seed) * 0.08 + Math.cos(time * 0.041 + seed) * 0.05;
      const h = (26 + flicker * 14) * scale;
      const w = (10.5 - Math.abs(bendRad) * 2.4) * scale;

      ctx.save();
      ctx.translate(x, y);

      // Halo cahaya hangat menyebar ke sekitar kue
      const halo = ctx.createRadialGradient(0, -h * 0.4, 2, 0, -h * 0.4, 48 * scale);
      halo.addColorStop(0, 'rgba(255, 210, 110, 0.36)');
      halo.addColorStop(0.5, 'rgba(255, 165, 65, 0.12)');
      halo.addColorStop(1, 'rgba(255, 165, 65, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, -h * 0.4, 48 * scale, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(bendRad);

      // Lapisan Luar (Oranye Hangat)
      const tipX = Math.sin(time * 0.03 + seed) * (2.5 + Math.abs(bendRad) * 6);
      const outerGrad = ctx.createLinearGradient(0, 2, tipX, -h);
      outerGrad.addColorStop(0, 'rgba(255, 122, 24, 0.92)');
      outerGrad.addColorStop(0.55, 'rgba(255, 184, 52, 0.95)');
      outerGrad.addColorStop(1, 'rgba(255, 232, 120, 0.4)');
      ctx.fillStyle = outerGrad;
      ctx.beginPath();
      ctx.moveTo(0, 2);
      ctx.bezierCurveTo(w, -h * 0.15, w * 0.72, -h * 0.72, tipX, -h);
      ctx.bezierCurveTo(-w * 0.72, -h * 0.72, -w, -h * 0.15, 0, 2);
      ctx.fill();

      // Lapisan Tengah (Kuning Emas Terang)
      ctx.fillStyle = 'rgba(255, 246, 186, 0.92)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(w * 0.56, -h * 0.12, w * 0.38, -h * 0.54, tipX * 0.65, -h * 0.68);
      ctx.bezierCurveTo(-w * 0.38, -h * 0.54, -w * 0.56, -h * 0.12, 0, 0);
      ctx.fill();

      // Inti Biru Panas di Pangkal Sumbu
      ctx.fillStyle = 'rgba(110, 175, 255, 0.72)';
      ctx.beginPath();
      ctx.ellipse(0, -2.5 * scale, w * 0.28, 3.8 * scale, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const sim = simRef.current;

      // 1. Hitung gaya angin total (dari tombol klik gust + mikrofon real-time)
      let wind = micWindRef.current;
      if (sim.gust.active) {
        sim.gust.elapsed += dt;
        const p = sim.gust.elapsed / sim.gust.duration;
        // Kurva hembusan napas realistis: naik cepat -> kuat -> mereda lembut
        const gustCurve = Math.sin(Math.min(1, p) * Math.PI) * 1.35;
        wind = Math.max(wind, gustCurve);
        if (p >= 1) {
          sim.gust.active = false;
        }
      }

      // 2. Update fisika tiap lilin
      let anyLit = false;
      sim.candles.forEach((c, idx) => {
        if (c.life > 0) {
          anyLit = true;
          // Api meliuk mengikuti arah angin + turbulensi acak
          const turbulence = Math.sin(now * 0.038 + idx * 2.4) * (0.08 + wind * 0.28);
          const targetBend = wind * 0.85 + turbulence;
          c.bend += (targetBend - c.bend) * Math.min(1, dt * 16);

          // Jika angin cukup kuat, api perlahan menyusut & padam berurutan (kiri -> tengah -> kanan)
          const threshold = 0.42 + idx * 0.11;
          if (wind > threshold) {
            const drain = (wind - threshold + 0.35) * dt * (1.25 / c.resistance);
            c.life = Math.max(0, c.life - drain);
            if (c.life === 0) {
              // Tepat saat padam: sumbu membara merah & mengeluarkan kepulan asap!
              c.ember = 1;
              for (let s = 0; s < 5; s++) {
                spawnSmoke(c.x, c.topY - 9, wind);
              }
            }
          } else if (!sim.match.active && c.life < 1) {
            // Jika tiupan berhenti sebelum padam, api pelan-pelan pulih normal!
            c.life = Math.min(1, c.life + dt * 0.9);
          }
        } else {
          // Bara merah perlahan redup & terus mengeluarkan asap tipis melayang
          if (c.ember > 0) {
            c.ember = Math.max(0, c.ember - dt * 0.42);
            if (Math.random() < dt * 14) {
              spawnSmoke(c.x, c.topY - 9, wind * 0.5 + 0.12);
            }
          }
        }
      });

      // Cek apakah semua lilin baru saja padam sempurna!
      if (!anyLit && !sim.match.active && !sim.celebrated) {
        sim.celebrated = true;
        sim.blowCount += 1;
        sim.gust.active = false;
        stopMic();
        setBlowCount(sim.blowCount);
        setCandleStatus('out');
        launchConfetti();
      }

      // 3. Animasi Korek Api Kayu saat Menyalakan Lilin Kembali
      if (sim.match.active) {
        sim.match.elapsed += dt;
        const t = sim.match.elapsed;

        // Jalur halus korek api: masuk kanan -> lilin 1 -> lilin 2 -> lilin 3 -> keluar kanan
        const waypoints = [
          { t: 0.0, x: 330, y: 42 },
          { t: 0.45, x: CANDLE_DEFS[0].x + 8, y: CANDLE_DEFS[0].topY - 11 },
          { t: 0.85, x: CANDLE_DEFS[0].x + 8, y: CANDLE_DEFS[0].topY - 11 },
          { t: 1.25, x: CANDLE_DEFS[1].x + 8, y: CANDLE_DEFS[1].topY - 11 },
          { t: 1.65, x: CANDLE_DEFS[1].x + 8, y: CANDLE_DEFS[1].topY - 11 },
          { t: 2.05, x: CANDLE_DEFS[2].x + 8, y: CANDLE_DEFS[2].topY - 11 },
          { t: 2.45, x: CANDLE_DEFS[2].x + 8, y: CANDLE_DEFS[2].topY - 11 },
          { t: 2.95, x: 350, y: 40 },
        ];

        for (let i = 0; i < waypoints.length - 1; i++) {
          const a = waypoints[i];
          const b = waypoints[i + 1];
          if (t >= a.t && t <= b.t) {
            const local = (t - a.t) / (b.t - a.t);
            const eased = local * local * (3 - 2 * local);
            sim.match.x = a.x + (b.x - a.x) * eased;
            sim.match.y = a.y + (b.y - a.y) * eased;
            break;
          }
        }

        // Nyalakan lilin satu per satu tepat saat kepala korek menyentuh sumbu!
        const igniteTimes = [0.55, 1.35, 2.15];
        igniteTimes.forEach((it, idx) => {
          if (t >= it && !sim.match.litSteps[idx]) {
            sim.match.litSteps[idx] = true;
            audioManager.playMatchStrike();
            spawnSparks(CANDLE_DEFS[idx].x, CANDLE_DEFS[idx].topY - 8, 12);
          }
          if (sim.match.litSteps[idx]) {
            sim.candles[idx].life = Math.min(1, sim.candles[idx].life + dt * 2.2);
            sim.candles[idx].ember = 0;
          }
        });

        if (t >= 3.0) {
          sim.match.active = false;
          setCandleStatus('lit');
        }
      }

      // 4. Update partikel asap & percikan api
      sim.smoke.forEach((p) => {
        p.x += p.vx * dt + Math.sin(now * 0.006 + p.y * 0.08) * 14 * dt;
        p.y += p.vy * dt;
        p.r += dt * 7.5;
        p.life -= dt * 0.55;
      });
      sim.smoke = sim.smoke.filter((p) => p.life > 0);

      sim.sparks.forEach((sp) => {
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vy += 120 * dt;
        sp.life -= dt;
      });
      sim.sparks = sim.sparks.filter((sp) => sp.life > 0);

      // 5. Render Keseluruhan Kue & Lilin Realistik
      ctx.clearRect(0, 0, W, H);

      // Cahaya ambient hangat di belakang kue tergantung berapa lilin menyala
      const totalFlame = sim.candles.reduce((s, c) => s + c.life, 0) / 3;
      if (totalFlame > 0.05) {
        const bgGlow = ctx.createRadialGradient(170, 95, 10, 170, 115, 155);
        bgGlow.addColorStop(0, `rgba(255, 212, 128, ${0.32 * totalFlame})`);
        bgGlow.addColorStop(1, 'rgba(255, 212, 128, 0)');
        ctx.fillStyle = bgGlow;
        ctx.beginPath();
        ctx.arc(170, 115, 155, 0, Math.PI * 2);
        ctx.fill();
      }

      // Garis angin hembusan transparan saat meniup!
      if (wind > 0.25) {
        ctx.save();
        ctx.strokeStyle = `rgba(124, 93, 70, ${Math.min(0.45, wind * 0.3)})`;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        for (let i = 0; i < 4; i++) {
          const offset = ((now * 0.35 + i * 75) % 240) - 40;
          const wy = 48 + i * 16;
          ctx.beginPath();
          ctx.moveTo(offset, wy);
          ctx.quadraticCurveTo(offset + 35, wy - 7, offset + 75, wy + 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Gambar Kue Paper-Craft Vintage
      ctx.save();
      if (!isCompact) {
        ctx.shadowColor = 'rgba(63, 43, 32, 0.2)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 5;
      }

      // Piring kue
      ctx.fillStyle = '#cfb696';
      ctx.strokeStyle = '#faf2e2';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(170, 232, 126, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Layer kue bawah
      ctx.fillStyle = '#e9cfaf';
      ctx.beginPath();
      ctx.roundRect(66, 172, 208, 56, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#b97779';
      ctx.beginPath();
      ctx.moveTo(66, 188);
      ctx.quadraticCurveTo(92, 204, 118, 188);
      ctx.quadraticCurveTo(144, 204, 170, 188);
      ctx.quadraticCurveTo(196, 204, 222, 188);
      ctx.quadraticCurveTo(248, 204, 274, 188);
      ctx.lineTo(274, 172);
      ctx.lineTo(66, 172);
      ctx.closePath();
      ctx.fill();

      // Mutiara krim kue bawah
      ctx.fillStyle = '#faf2e2';
      for (const mx of [96, 133, 170, 207, 244]) {
        ctx.beginPath();
        ctx.arc(mx, 210, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Layer kue atas
      ctx.fillStyle = '#f5e3cc';
      ctx.beginPath();
      ctx.roundRect(92, 130, 156, 48, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ce8e90';
      ctx.beginPath();
      ctx.moveTo(92, 145);
      ctx.quadraticCurveTo(112, 159, 131, 145);
      ctx.quadraticCurveTo(150, 159, 170, 145);
      ctx.quadraticCurveTo(190, 159, 209, 145);
      ctx.quadraticCurveTo(228, 159, 248, 145);
      ctx.lineTo(248, 130);
      ctx.lineTo(92, 130);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Batang 3 Lilin + Sumbu + Bara + Api Realistik
      sim.candles.forEach((c, idx) => {
        ctx.save();
        ctx.fillStyle = c.color;
        ctx.strokeStyle = '#faf2e2';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(c.x - 6.5, c.topY, 13, c.h, 4);
        ctx.fill();
        ctx.stroke();

        // Garis lilin spiral vintage
        ctx.strokeStyle = 'rgba(255, 250, 240, 0.35)';
        ctx.lineWidth = 1.5;
        for (let sy = c.topY + 10; sy < c.topY + c.h - 6; sy += 10) {
          ctx.beginPath();
          ctx.moveTo(c.x - 5, sy);
          ctx.lineTo(c.x + 5, sy - 4);
          ctx.stroke();
        }

        // Sumbu lilin
        ctx.strokeStyle = '#3f2b20';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(c.x, c.topY);
        ctx.lineTo(c.x, c.topY - 8);
        ctx.stroke();

        // Bara merah membara di ujung sumbu saat baru padam!
        if (c.ember > 0.05) {
          const emberGlow = ctx.createRadialGradient(c.x, c.topY - 8, 0.5, c.x, c.topY - 8, 7);
          emberGlow.addColorStop(0, `rgba(255, 110, 35, ${c.ember})`);
          emberGlow.addColorStop(1, 'rgba(255, 80, 20, 0)');
          ctx.fillStyle = emberGlow;
          ctx.beginPath();
          ctx.arc(c.x, c.topY - 8, 7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Api lilin berlapis dengan fisika angin
        drawRealisticFlame(c.x, c.topY - 9, c.life, c.bend, now, idx * 3.1);
      });

      // Partikel Asap Melayang Halus
      for (const p of sim.smoke) {
        ctx.save();
        const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.r);
        grad.addColorStop(0, `rgba(180, 168, 158, ${p.alpha * p.life})`);
        grad.addColorStop(1, 'rgba(180, 168, 158, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Percikan Api saat Korek Menyentuh Sumbu
      for (const sp of sim.sparks) {
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = Math.max(0, sp.life * 1.5);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Batang Korek Api Kayu Vintage saat Menyalakan Lilin!
      if (sim.match.active) {
        const mx = sim.match.x;
        const my = sim.match.y;
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(-0.32);

        // Batang kayu
        ctx.fillStyle = '#d9b484';
        ctx.strokeStyle = '#9a7144';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(0, -2.5, 68, 5, 2);
        ctx.fill();
        ctx.stroke();

        // Kepala fosfor merah-cokelat
        ctx.fillStyle = '#9e3e36';
        ctx.beginPath();
        ctx.ellipse(0, 0, 6, 4.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Api kecil menari di ujung korek api
        drawRealisticFlame(mx - 2, my - 3, 0.72, -0.15, now, 9.7);
      }

      if (isVisible) {
        animId = requestAnimationFrame(tick);
      } else {
        animId = null;
      }
    };

    const startLoop = () => {
      if (animId === null && isVisible) {
        lastTime = performance.now();
        animId = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = entry.isIntersecting;
        if (nextVisible === isVisible) return;
        isVisible = nextVisible;
        if (isVisible) {
          startLoop();
        } else if (animId !== null) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      },
      { rootMargin: '120px' }
    );
    io.observe(canvas);

    startLoop();
    return () => {
      io.disconnect();
      if (animId !== null) cancelAnimationFrame(animId);
    };
  }, []);

  const isOut = candleStatus === 'out';
  const isRelighting = candleStatus === 'relighting';
  const isBlowing = candleStatus === 'blowing';
  const secretCfg = siteConfig.finale.secretBlowEnding;
  const requiredBlows = secretCfg?.requiredBlows ?? 3;

  return (
    <section
      id="birthday-finale-section"
      className="paper-texture torn-top relative scroll-mt-14 overflow-hidden pb-28 pt-20 sm:pt-28"
    >
      <LaceDoily className="absolute -left-14 top-16 h-56 w-56 opacity-70" />
      <CoffeeRingStain className="absolute right-6 top-24 h-44 w-44 opacity-80" />
      <PressedRose className="absolute bottom-24 right-6 hidden h-40 w-36 rotate-12 md:block" />

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full border border-[#b79875] bg-[#faf2e2]/90 px-4 py-1 text-xs tracking-[0.2em] text-[#6d4f3b]"
            style={{ fontFamily: 'var(--font-typewriter)' }}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#b97779]" />
            {siteConfig.finale.chapterLabel}
          </span>
          <h2
            className="mt-4 text-3xl font-semibold text-[#3f2b20] sm:text-5xl"
            style={{ fontFamily: 'var(--font-serif-display)' }}
          >
            {siteConfig.finale.title}
          </h2>
          <VintageFlourish className="mt-3 w-48" />
        </div>

        {/* Surat Ulang Tahun Vintage */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="paper-cutout lined-paper relative mx-auto mt-12 max-w-3xl rounded-lg border-2 border-[#bfa280] p-6 sm:p-10"
        >
          <div className="washi-tape washi-sage pointer-events-none absolute -top-3 left-1/2 h-6 w-32 -translate-x-1/2 rotate-1" />
          <AntiqueStamp
            label="WISHES"
            year={siteConfig.birthdayAge}
            sub="LETTER"
            className="absolute right-2 -top-4 hidden w-16 rotate-6 sm:-right-3 sm:-top-5 sm:inline-block"
          />

          <div className="flex items-center justify-between border-b border-dashed border-[#bfa483] pb-3 pr-12">
            <span
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#7c5d46]"
              style={{ fontFamily: 'var(--font-typewriter)' }}
            >
              <MailOpen className="h-4 w-4 text-[#b97779]" />
              Surat Untuk {siteConfig.recipientName}
            </span>
            <button
              type="button"
              onClick={() => {
                audioManager.playPaperRustle();
                setLetterOpen((v) => !v);
              }}
              className="text-xs font-medium text-[#7c5d46] underline underline-offset-4 hover:text-[#3f2b20]"
            >
              {letterOpen ? 'Lipat Surat' : 'Buka Surat'}
            </button>
          </div>

          <AnimatePresence initial={false}>
            {letterOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="overflow-hidden"
              >
                <p
                  className="mt-6 text-2xl font-semibold text-[#3f2b20] sm:text-3xl"
                  style={{ fontFamily: 'var(--font-handwriting)' }}
                >
                  {siteConfig.finale.letterGreeting}
                </p>

                <div className="mt-4 space-y-4 text-lg leading-relaxed text-[#4f3829]">
                  {siteConfig.finale.letterParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="mt-8 text-right">
                  <p className="text-base italic text-[#7c614e]">
                    {siteConfig.finale.letterClosing}
                  </p>
                  <p
                    className="mt-1 text-3xl text-[#b97779]"
                    style={{ fontFamily: 'var(--font-handwriting)' }}
                  >
                    {siteConfig.senderName} ♥
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Kue Ulang Tahun dengan Fisika Api Lilin & Korek Api Realistik */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="aged-parchment vintage-stitched relative mx-auto mt-14 max-w-2xl rounded-2xl border-2 border-[#bfa280] px-6 py-9 text-center sm:px-10"
        >
          <p
            className="text-xs uppercase tracking-[0.2em] text-[#7c5d46]"
            style={{ fontFamily: 'var(--font-typewriter)' }}
          >
            MAKE A WISH
          </p>

          {/* Kanvas Kue & Lilin Realistik 60fps */}
          <div className="mt-3 flex justify-center">
            <canvas
              ref={canvasRef}
              onClick={!isOut && !isRelighting ? triggerClickBlow : undefined}
              title={!isOut ? 'Klik untuk meniup lilin!' : 'Klik Nyalakan Lilin Lagi untuk korek api'}
              className={`h-auto w-full max-w-[340px] select-none ${!isOut && !isRelighting ? 'cursor-pointer' : ''}`}
            />
          </div>

          {!isOut ? (
            <div className="mt-3 space-y-4">
              <p className="text-base text-[#5c4435] sm:text-lg">
                {isRelighting
                  ? 'Menyalakan lilin satu per satu dengan batang korek api...'
                  : isBlowing
                  ? 'Fuuuuh... api sedang ditiup!'
                  : siteConfig.finale.wishPrompt}
              </p>

              {micActive && (
                <div className="mx-auto max-w-xs">
                  <div className="flex items-center justify-between text-[11px] text-[#7c5d46]">
                    <span className="inline-flex items-center gap-1">
                      <Wind className="h-3.5 w-3.5 text-[#b97779]" />
                      Kekuatan Tiupan
                    </span>
                    <span>{micStrength}%</span>
                  </div>
                  <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-[#e6d7c1]">
                    <div
                      className="h-full rounded-full bg-[#b97779] transition-all duration-75"
                      style={{ width: `${micStrength}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-[#7c5d46]">
                    Tiup ke mikrofon HP/laptop — lihat api meliuk & padam satu per satu!
                  </p>
                </div>
              )}

              {micError && <p className="text-xs text-[#a85759]">{micError}</p>}

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={isRelighting || isBlowing}
                  onClick={triggerClickBlow}
                  className="inline-flex items-center gap-2 rounded-full bg-[#b97779] px-6 py-2.5 text-sm font-semibold text-[#faf2e2] shadow-md transition hover:scale-105 hover:bg-[#a36365] active:scale-95 disabled:opacity-55"
                >
                  <Flame className="h-4 w-4" />
                  {isBlowing ? 'Sedang Meniup...' : 'Tiup Lilin Sekarang!'}
                </button>

                <button
                  type="button"
                  disabled={isRelighting}
                  onClick={toggleMicBlow}
                  className="inline-flex items-center gap-2 rounded-full border border-[#b59777] bg-[#f4e8d5] px-5 py-2.5 text-sm font-medium text-[#3f2b20] transition hover:bg-[#e8d5ba] disabled:opacity-50"
                >
                  {micActive ? <MicOff className="h-4 w-4 text-[#b97779]" /> : <Mic className="h-4 w-4" />}
                  {micActive ? 'Matikan Mikrofon' : 'Tiup Pakai Mikrofon'}
                </button>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-3 space-y-4"
            >
              <span
                className={`inline-block rounded-full border border-dashed px-4 py-1 text-[11px] font-bold tracking-[0.2em] ${
                  blowCount >= requiredBlows
                    ? 'border-[#b88c4f] bg-[#f8edd4] text-[#8a642c]'
                    : 'border-[#b97779] bg-[#f8e7e4] text-[#945052]'
                }`}
                style={{ fontFamily: 'var(--font-typewriter)' }}
              >
                {blowCount >= requiredBlows
                  ? secretCfg?.thirdBlowBadge || '★ SECRET ENDING TERBUKA • 3× WISH ★'
                  : blowCount === 2
                  ? secretCfg?.secondBlowBadge || '✦ MAKE A WISH ×2 ✦'
                  : '✦ MAKE A WISH GRANTED ✦'}
              </span>
              {blowCount === 2 ? (
                <p
                  className="mx-auto max-w-md text-2xl font-semibold leading-snug text-[#b97779] sm:text-3xl"
                  style={{ fontFamily: 'var(--font-handwriting)' }}
                >
                  {secretCfg?.secondBlowMessage}
                </p>
              ) : (
                <p
                  className="text-3xl font-semibold text-[#b97779] sm:text-4xl"
                  style={{ fontFamily: 'var(--font-handwriting)' }}
                >
                  {siteConfig.finale.afterBlowMessage}
                </p>
              )}
              <p className="inline-flex items-center gap-1.5 text-sm text-[#7c614e]">
                <Heart className="h-4 w-4 fill-[#b97779] text-[#b97779]" />
                Selamat Ulang Tahun ke-{siteConfig.birthdayAge}, {siteConfig.recipientName}!
              </p>
              {blowCount > requiredBlows && (
                <p className="text-xs italic text-[#7c5d46]">
                  Sudah {blowCount}× tiup lilin hari ini — semua doamu resmi tercatat! ♥
                </p>
              )}

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {giftUnlocked && (
                  <button
                    type="button"
                    onClick={() => setShowGiftAlert(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#b97779] px-5 py-2 text-xs font-semibold text-[#faf2e2] shadow transition hover:scale-105 hover:bg-[#a26163]"
                  >
                    <Gift className="h-3.5 w-3.5" />
                    Buka Lagi Clue Hadiah Fisik
                  </button>
                )}
                {secretUnlocked && (
                  <button
                    type="button"
                    onClick={() => {
                      audioManager.playPaperRustle();
                      setShowSecretModal(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#b88c4f] px-5 py-2 text-xs font-semibold text-[#faf2e2] shadow transition hover:scale-105 hover:bg-[#9f773f]"
                  >
                    <Star className="h-3.5 w-3.5 fill-current" />
                    Buka Lagi Secret Ending (3× Tiup)
                  </button>
                )}
                <button
                  type="button"
                  onClick={triggerMatchRelight}
                  className="inline-flex items-center gap-2 rounded-full border border-[#b59777] bg-[#f4e8d5] px-5 py-2 text-xs font-semibold text-[#5c4435] transition hover:bg-[#e8d5ba]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Nyalakan Lilin Lagi (Pakai Korek Api)
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>

        <footer className="mt-14 text-center text-xs text-[#7c5d46]">
          <p style={{ fontFamily: 'var(--font-typewriter)' }}>
            Dibuat khusus dengan penuh cinta untuk {siteConfig.recipientName} • {siteConfig.birthdayDate}
          </p>
        </footer>
      </div>
      {/* Sweet Alert Custom Box Hadiah + Kartu Gosok Clue Kado Fisik */}
      <GiftScratchModal
        isOpen={showGiftAlert}
        onClose={() => setShowGiftAlert(false)}
      />
      {/* Secret Ending Modal setelah 3x tiup lilin */}
      <SecretWishModal
        isOpen={showSecretModal}
        onClose={() => setShowSecretModal(false)}
      />
    </section>
  );
}
