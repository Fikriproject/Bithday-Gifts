import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Sparkles,
  Check,
  MapPin,
  Gift,
  Maximize2,
  Minimize2,
  MessageCircle,
  LockOpen,
  Lock,
  Volume2,
  VolumeX,
  Moon,
  ScrollText,
} from 'lucide-react';
import { memories } from '../data/memories';
import { siteConfig } from '../data/siteConfig';
import { audioManager } from '../utils/audioManager';
import { LaceDoily, AntiqueStamp, VintageFlourish } from './VintageOrnaments';
import MemoryModal from './MemoryModal';
import StarryNightCutscene from './StarryNightCutscene';

const WORLD_W = 1200;
const WORLD_H = 800;
const INTERACT_RADIUS = 115;

const DECOR_TREES = [
  { x: 95, y: 120, scale: 1.08, type: 'pine' },
  { x: 340, y: 108, scale: 0.92, type: 'round' },
  { x: 645, y: 108, scale: 0.85, type: 'pine' },
  { x: 975, y: 118, scale: 1.05, type: 'round' },
  { x: 1120, y: 185, scale: 0.95, type: 'pine' },
  { x: 95, y: 430, scale: 1.0, type: 'round' },
  { x: 355, y: 360, scale: 0.88, type: 'pine' },
  { x: 765, y: 370, scale: 0.9, type: 'round' },
  { x: 1120, y: 520, scale: 1.02, type: 'pine' },
  { x: 95, y: 720, scale: 0.98, type: 'pine' },
  { x: 375, y: 718, scale: 0.9, type: 'round' },
  { x: 745, y: 715, scale: 1.04, type: 'pine' },
  { x: 1095, y: 712, scale: 0.96, type: 'round' },
];

const WILDFLOWERS = [
  { x: 280, y: 260, c: '#c98a8b' },
  { x: 465, y: 225, c: '#e5b869' },
  { x: 655, y: 215, c: '#c98a8b' },
  { x: 895, y: 225, c: '#d89b96' },
  { x: 930, y: 440, c: '#e5b869' },
  { x: 350, y: 555, c: '#c98a8b' },
  { x: 615, y: 560, c: '#e5b869' },
  { x: 760, y: 530, c: '#c98a8b' },
  { x: 810, y: 715, c: '#8fa382' },
  { x: 300, y: 720, c: '#e5b869' },
];

const BUTTERFLIES = [
  { baseX: 340, baseY: 290, rx: 75, ry: 45, speed: 0.0009, color: '#e5b869', phase: 0 },
  { baseX: 730, baseY: 250, rx: 85, ry: 40, speed: 0.00075, color: '#d9989a', phase: 2.1 },
  { baseX: 480, baseY: 540, rx: 90, ry: 50, speed: 0.0008, color: '#f5efe6', phase: 4.2 },
  { baseX: 880, baseY: 480, rx: 65, ry: 42, speed: 0.001, color: '#e5b869', phase: 1.2 },
];

let enableCanvasShadowBlur = true;

function drawPaperShadow(ctx, fn) {
  if (!enableCanvasShadowBlur) {
    fn();
    return;
  }
  ctx.save();
  ctx.shadowColor = 'rgba(63, 43, 32, 0.25)';
  ctx.shadowBlur = 11;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 6;
  fn();
  ctx.restore();
}

function drawTree(ctx, x, y, scale, type, time) {
  const sway = Math.sin(time * 0.0018 + x * 0.02) * 2.8;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = 'rgba(63, 43, 32, 0.15)';
  ctx.beginPath();
  ctx.ellipse(3, 22, 22, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  drawPaperShadow(ctx, () => {
    ctx.fillStyle = '#75513b';
    ctx.strokeStyle = '#faf2e2';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-6, -2, 12, 24, 4);
    ctx.fill();
    ctx.stroke();

    if (type === 'pine') {
      ctx.fillStyle = '#748a68';
      ctx.beginPath();
      ctx.moveTo(sway, -44);
      ctx.lineTo(-24, -6);
      ctx.lineTo(24, -6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#899f7c';
      ctx.beginPath();
      ctx.moveTo(sway * 1.25, -58);
      ctx.lineTo(-18, -24);
      ctx.lineTo(18, -24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = '#829776';
      ctx.beginPath();
      ctx.arc(sway, -22, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#9db190';
      ctx.beginPath();
      ctx.arc(sway - 9, -29, 12, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  ctx.restore();
}

function drawBuilding(
  ctx,
  memory,
  isVisited,
  isNear,
  doorOpenRatio,
  time,
  stepNumber,
  isCurrentTarget,
  isLocked
) {
  const { x, y } = memory.mapPosition;
  const hoverPulse = isNear ? 1.04 + Math.sin(time * 0.005) * 0.015 : 1;

  ctx.save();
  ctx.translate(x, y);

  // Cahaya hangat menyebar dari bangunan (lebih terang untuk lokasi target berikutnya!)
  const glow = ctx.createRadialGradient(0, 0, 12, 0, 0, isCurrentTarget ? 88 : 78);
  glow.addColorStop(
    0,
    isCurrentTarget
      ? 'rgba(255, 224, 145, 0.5)'
      : isNear
      ? 'rgba(255, 226, 160, 0.42)'
      : isLocked
      ? 'rgba(180, 160, 140, 0.08)'
      : 'rgba(255, 226, 160, 0.16)'
  );
  glow.addColorStop(1, 'rgba(255, 226, 160, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, isCurrentTarget ? 88 : 78, 0, Math.PI * 2);
  ctx.fill();

  // Lingkaran area interaksi tipis di tanah
  ctx.save();
  ctx.strokeStyle = isCurrentTarget
    ? `rgba(185, 119, 121, ${0.55 + Math.sin(time * 0.005) * 0.3})`
    : isNear
    ? 'rgba(185, 119, 121, 0.85)'
    : isVisited
    ? 'rgba(126, 146, 113, 0.48)'
    : 'rgba(124, 96, 76, 0.22)';
  ctx.lineWidth = isCurrentTarget || isNear ? 2.5 : 1.5;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.ellipse(0, 28, 66, 32, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.scale(hoverPulse, hoverPulse);

  drawPaperShadow(ctx, () => {
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#faf2e2';
    ctx.lineWidth = 5;

    switch (memory.buildingType) {
      case 'bima': {
        // Area Taman & Stadion Bima: pohon rindang, bangku taman, & lampu hangat
        ctx.fillStyle = '#829776';
        ctx.beginPath();
        ctx.arc(-20, -24, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#75513b';
        ctx.fillRect(-24, -4, 8, 26);
        // Gerbang lengkung mini Bima
        ctx.fillStyle = '#e7d5bc';
        ctx.beginPath();
        ctx.roundRect(-6, -24, 42, 46, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = doorOpenRatio > 0.15 ? '#ffe3a3' : '#7e9271';
        ctx.beginPath();
        ctx.arc(15, 2, 12, Math.PI, 0);
        ctx.lineTo(27, 22);
        ctx.lineTo(3, 22);
        ctx.closePath();
        ctx.fill();
        // Lampu taman menyala
        ctx.fillStyle = '#ffe29c';
        ctx.beginPath();
        ctx.arc(15, -14, 5 + Math.sin(time * 0.006) * 1, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'gacoan': {
        // Resto Mie Gacoan: kanopi terakota, lentera hangat, & ikon mangkuk mie mengepul!
        ctx.fillStyle = '#f5e4cd';
        ctx.beginPath();
        ctx.roundRect(-38, -22, 76, 46, 6);
        ctx.fill();
        ctx.stroke();
        // Atap kanopi merah bata-krem
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#b95a4b' : '#faf2e2';
          ctx.beginPath();
          ctx.roundRect(-42 + i * 21, -33, 21, 15, 4);
          ctx.fill();
        }
        // Ikon mangkuk mie di atas atap
        ctx.fillStyle = '#c98a8b';
        ctx.beginPath();
        ctx.arc(0, -39, 12, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Uap panas mie
        const steam = Math.sin(time * 0.005) * 4;
        ctx.strokeStyle = 'rgba(255,250,240,0.9)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-4, -44);
        ctx.quadraticCurveTo(-8 + steam, -54, -2, -62);
        ctx.moveTo(5, -44);
        ctx.quadraticCurveTo(9 - steam, -54, 3, -62);
        ctx.stroke();
        // Pintu & jendela hangat
        ctx.fillStyle = doorOpenRatio > 0.15 ? '#ffdf9e' : '#8b5e42';
        ctx.fillRect(-26, -4, 18, 28);
        ctx.fillStyle = '#ffe5ad';
        ctx.fillRect(2, -6, 26, 18);
        break;
      }
      case 'bioskop': {
        // Gedung Bioskop Vintage dengan papan marquee berkedip
        ctx.fillStyle = '#85534c';
        ctx.beginPath();
        ctx.roundRect(-40, -28, 80, 52, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#faf2e2';
        ctx.beginPath();
        ctx.roundRect(-34, -42, 68, 18, 4);
        ctx.fill();
        for (let i = -26; i <= 26; i += 13) {
          const lit = (Math.floor(time / 350) + i) % 2 === 0;
          ctx.fillStyle = lit ? '#f6d27a' : '#c59b5f';
          ctx.beginPath();
          ctx.arc(i, -33, 2.7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = doorOpenRatio > 0.15 ? '#ffe3a3' : '#b97779';
        ctx.fillRect(-16, -8, 32, 32);
        ctx.fillStyle = '#f5e1b8';
        ctx.fillRect(-6, -4, 12 * (1 - doorOpenRatio * 0.5), 28);
        break;
      }
      case 'fotobooth': {
        // Bilik Fotobooth Retro dengan tirai pink tua & tanda kamera di atas!
        ctx.fillStyle = '#f8ebe3';
        ctx.beginPath();
        ctx.roundRect(-32, -26, 64, 50, 7);
        ctx.fill();
        ctx.stroke();
        // Papan kamera retro di atas bilik
        ctx.fillStyle = '#4a3528';
        ctx.beginPath();
        ctx.roundRect(-18, -42, 36, 18, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f2d39c';
        ctx.beginPath();
        ctx.arc(0, -33, 5.5, 0, Math.PI * 2);
        ctx.fill();
        // Tirai pintu bilik foto
        ctx.fillStyle = doorOpenRatio > 0.15 ? '#ffe5ad' : '#c98a8b';
        ctx.beginPath();
        ctx.roundRect(-22, -14, 24, 38, 3);
        ctx.fill();
        // Strip foto tempel di dinding samping
        ctx.fillStyle = '#fffdf8';
        ctx.fillRect(10, -14, 14, 30);
        ctx.fillStyle = '#d4a3a4';
        ctx.fillRect(12, -11, 10, 7);
        ctx.fillStyle = '#9bb08e';
        ctx.fillRect(12, -2, 10, 7);
        ctx.fillStyle = '#d9b57c';
        ctx.fillRect(12, 7, 10, 7);
        break;
      }
      case 'kuningan': {
        // Wisata Pegunungan Kuningan: gunung kembar berkabut & pondok kayu sejuk
        ctx.fillStyle = '#6f8772';
        ctx.beginPath();
        ctx.moveTo(-44, 20);
        ctx.lineTo(-10, -38);
        ctx.lineTo(24, 20);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#849d80';
        ctx.beginPath();
        ctx.moveTo(-12, 22);
        ctx.lineTo(20, -28);
        ctx.lineTo(46, 22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Pondok kecil hangat di kaki bukit
        ctx.fillStyle = '#f2dfca';
        ctx.beginPath();
        ctx.roundRect(-20, -2, 34, 24, 4);
        ctx.fill();
        ctx.fillStyle = '#a9634b';
        ctx.beginPath();
        ctx.moveTo(-25, -1);
        ctx.lineTo(-3, -18);
        ctx.lineTo(19, -1);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = doorOpenRatio > 0.15 ? '#ffe3a3' : '#7c553b';
        ctx.fillRect(-8, 6, 10, 16);
        break;
      }
      case 'wmk': {
        // Spot Nongkrong WMK: kafe kayu estetik dengan lampu gantung hangat
        ctx.fillStyle = '#f2e2cb';
        ctx.beginPath();
        ctx.roundRect(-38, -20, 76, 44, 6);
        ctx.fill();
        ctx.stroke();
        // Atap datar kayu + lampu string hangat
        ctx.fillStyle = '#8f6142';
        ctx.beginPath();
        ctx.roundRect(-42, -30, 84, 13, 4);
        ctx.fill();
        ctx.stroke();
        for (let lx = -26; lx <= 26; lx += 13) {
          ctx.fillStyle = '#ffe299';
          ctx.beginPath();
          ctx.arc(lx, -15, 3, 0, Math.PI * 2);
          ctx.fill();
        }
        // Pintu & jendela lebar hangat
        ctx.fillStyle = doorOpenRatio > 0.15 ? '#ffdf9e' : '#7a5238';
        ctx.fillRect(-26, -4, 18, 28);
        ctx.fillStyle = '#ffe7b3';
        ctx.fillRect(0, -4, 28, 18);
        break;
      }
      case 'umc':
      default: {
        // Kampus UMC: bangunan klasik berpilar & atap segitiga elegan + lambang di tengah
        ctx.fillStyle = '#faf2e2';
        ctx.beginPath();
        ctx.roundRect(-40, -18, 80, 42, 5);
        ctx.fill();
        ctx.stroke();
        // Atap segitiga kampus klasik
        ctx.fillStyle = '#b97779';
        ctx.beginPath();
        ctx.moveTo(-46, -16);
        ctx.lineTo(0, -46);
        ctx.lineTo(46, -16);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Pilar-pilar depan
        ctx.fillStyle = '#e3d0b5';
        ctx.fillRect(-32, -12, 7, 36);
        ctx.fillRect(-16, -12, 7, 36);
        ctx.fillRect(9, -12, 7, 36);
        ctx.fillRect(25, -12, 7, 36);
        // Gerbang lengkung tengah
        ctx.fillStyle = doorOpenRatio > 0.15 ? '#ffe3a3' : '#8b5e42';
        ctx.beginPath();
        ctx.arc(0, 6, 9, Math.PI, 0);
        ctx.lineTo(9, 24);
        ctx.lineTo(-9, 24);
        ctx.closePath();
        ctx.fill();
        // Lingkaran emas jam/lambang atap
        ctx.fillStyle = '#f2d39c';
        ctx.beginPath();
        ctx.arc(0, -28, 6.5, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
    }
  });

  // Lencana Nomor Urut di kiri atas tiap bangunan (#1 .. #6)
  ctx.save();
  const badgeBounce = isCurrentTarget ? Math.sin(time * 0.006) * -3 : 0;
  ctx.translate(-34, -36 + badgeBounce);
  if (isCurrentTarget) {
    ctx.strokeStyle = 'rgba(242, 200, 120, 0.75)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 16 + Math.sin(time * 0.006) * 2, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = isVisited ? '#7e9271' : isCurrentTarget ? '#b97779' : '#b79e82';
  ctx.strokeStyle = '#faf2e2';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#faf2e2';
  ctx.font = 'bold 12px "Special Elite", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(stepNumber), 0, 1);
  ctx.restore();

  if (isVisited) {
    ctx.save();
    ctx.translate(34, -36);
    ctx.fillStyle = '#7e9271';
    ctx.strokeStyle = '#faf2e2';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#faf2e2';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-5, 0);
    ctx.lineTo(-1, 4);
    ctx.lineTo(5, -4);
    ctx.stroke();
    ctx.restore();
  }

  // Label pita kertas bernomor di bawah bangunan
  ctx.save();
  ctx.translate(0, 48);
  const fullLabel = `#${stepNumber} ${memory.shortLabel}${isLocked ? ' 🔒' : ''}`;
  ctx.font = '600 12.5px "Special Elite", monospace';
  const textW = ctx.measureText(fullLabel).width + 20;
  ctx.fillStyle = isNear || isCurrentTarget ? '#3f2b20' : '#faf2e2';
  ctx.strokeStyle = isCurrentTarget ? '#c59b5f' : '#b59777';
  ctx.lineWidth = isCurrentTarget ? 2 : 1.5;
  ctx.beginPath();
  ctx.roundRect(-textW / 2, -12, textW, 24, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = isNear || isCurrentTarget ? '#faf2e2' : isLocked ? '#7d6552' : '#3f2b20';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(fullLabel, 0, 1);
  ctx.restore();

  ctx.restore();
}

// Menggambar karakter (bisa untuk Player maupun NPC Penjaga Lokasi yang keluar & melambai!)
function drawPerson(ctx, opts, time) {
  const {
    x,
    y,
    facing = 'right',
    isMoving = false,
    walkCycle = 0,
    outfitColor = '#c98a8b',
    hairColor = '#4a3228',
    skinColor = '#f6d7be',
    hatColor = null,
    isWaving = false,
    speechTag = null,
    alpha = 1,
  } = opts;

  if (alpha <= 0.02) return;

  const stride = isMoving ? Math.sin(walkCycle) : 0;
  const bobY = isMoving ? Math.abs(Math.sin(walkCycle)) * -5.5 : Math.sin(time * 0.0032 + x) * -1.4;
  const bodyTilt = isMoving ? stride * 0.07 : 0;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);

  // Bayangan lembut di atas tanah kertas
  ctx.fillStyle = 'rgba(63, 43, 32, 0.24)';
  ctx.beginPath();
  ctx.ellipse(0, 18, 15, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(0, bobY);
  ctx.rotate(bodyTilt);
  if (facing === 'left') ctx.scale(-1, 1);

  drawPaperShadow(ctx, () => {
    ctx.strokeStyle = '#faf2e2';
    ctx.lineWidth = 3.5;
    ctx.lineJoin = 'round';

    // Kaki melangkah natural
    ctx.fillStyle = '#4a3528';
    ctx.beginPath();
    ctx.roundRect(-7 + stride * 5.5, 8, 5, 11, 2.5);
    ctx.roundRect(2 - stride * 5.5, 8, 5, 11, 2.5);
    ctx.fill();

    // Lengan belakang mengayun
    ctx.save();
    ctx.translate(-8, -3);
    ctx.rotate(-stride * 0.5);
    ctx.fillStyle = outfitColor;
    ctx.beginPath();
    ctx.roundRect(-3, 0, 5.5, 12, 3);
    ctx.fill();
    ctx.restore();

    // Badan / mantel vintage
    ctx.fillStyle = outfitColor;
    ctx.beginPath();
    ctx.moveTo(-12, 10);
    ctx.lineTo(-8, -8);
    ctx.lineTo(8, -8);
    ctx.lineTo(13, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Kerah kecil
    ctx.fillStyle = '#faf2e2';
    ctx.beginPath();
    ctx.arc(0, -7, 4.8, 0, Math.PI);
    ctx.fill();

    // Lengan depan (melambai ramah bila NPC sedang menyapa!)
    ctx.save();
    ctx.translate(8, -3);
    if (isWaving) {
      ctx.rotate(-2.4 + Math.sin(time * 0.012) * 0.45);
    } else {
      ctx.rotate(stride * 0.55);
    }
    ctx.fillStyle = outfitColor;
    ctx.beginPath();
    ctx.roundRect(-2.5, 0, 5.5, 12, 3);
    ctx.fill();
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(0, 12, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Rambut & kepala
    ctx.fillStyle = hairColor;
    ctx.beginPath();
    ctx.arc(0, -18, 14.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(1.2, -18, 11.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = hairColor;
    ctx.beginPath();
    ctx.arc(0, -22, 11.5, Math.PI, 0);
    ctx.fill();

    // Topi baret/vintage untuk NPC atau pita untuk Player
    if (hatColor) {
      ctx.fillStyle = hatColor;
      ctx.beginPath();
      ctx.ellipse(-1, -29, 13, 5.5, -0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = '#c59b5f';
      ctx.beginPath();
      ctx.arc(-7, -28, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mata berkedip & pipi merona
    const blink = Math.sin(time * 0.0022 + x * 0.05) > 0.985;
    ctx.fillStyle = '#3f2b20';
    if (blink) {
      ctx.fillRect(-3, -18, 4, 1.5);
      ctx.fillRect(4, -18, 4, 1.5);
    } else {
      ctx.beginPath();
      ctx.arc(-0.8, -18, 1.7, 0, Math.PI * 2);
      ctx.arc(6.2, -18, 1.7, 0, Math.PI * 2);
      ctx.fill();
    }

    // Senyum manis
    ctx.strokeStyle = '#6c4738';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(2.8, -15, 2.5, 0.2, Math.PI - 0.2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(201, 138, 139, 0.55)';
    ctx.beginPath();
    ctx.ellipse(-3.8, -15, 2.4, 1.3, 0, 0, Math.PI * 2);
    ctx.ellipse(8.6, -15, 2.4, 1.3, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();

  // Gelembung sapaan mungil di atas kepala NPC
  if (speechTag) {
    const floatY = Math.sin(time * 0.007) * 3.5;
    ctx.save();
    ctx.translate(0, -48 + floatY);
    ctx.font = 'bold 11px "Special Elite", monospace';
    const tw = ctx.measureText(speechTag).width + 18;
    ctx.fillStyle = '#faf2e2';
    ctx.strokeStyle = '#b97779';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-tw / 2, -12, tw, 22, 11);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3f2b20';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(speechTag, 0, -1);
    ctx.restore();
  }

  ctx.restore();
}

// Komponen Joystick Analog 360° Bergaya Vintage
function AnalogJoystick({ onVectorChange }) {
  const baseRef = useRef(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const maxRadius = 34;

  const updateFromPointer = (clientX, clientY) => {
    const rect = baseRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxRadius) {
      dx = (dx / dist) * maxRadius;
      dy = (dy / dist) * maxRadius;
    }
    setKnob({ x: dx, y: dy });
    onVectorChange(dx / maxRadius, dy / maxRadius);
  };

  const handleDown = (e) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setActive(true);
    updateFromPointer(e.clientX, e.clientY);
  };

  const handleMove = (e) => {
    if (!active) return;
    e.stopPropagation();
    updateFromPointer(e.clientX, e.clientY);
  };

  const handleUp = (e) => {
    if (!active) return;
    e.stopPropagation();
    setActive(false);
    setKnob({ x: 0, y: 0 });
    onVectorChange(0, 0);
  };

  return (
    <div
      ref={baseRef}
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={handleUp}
      onPointerCancel={handleUp}
      className="relative flex h-28 w-28 touch-none select-none items-center justify-center rounded-full border-2 border-[#a88864] bg-[#faf2e2]/92 shadow-[0_8px_22px_rgba(63,43,32,0.28)]"
      aria-label="Joystick analog untuk berjalan"
    >
      {/* Tanda kompas kecil di dasar joystick */}
      <span className="pointer-events-none absolute top-1.5 text-[9px] font-bold text-[#9a7b5c]" style={{ fontFamily: 'var(--font-typewriter)' }}>
        U
      </span>
      <span className="pointer-events-none absolute bottom-1.5 text-[9px] font-bold text-[#9a7b5c]" style={{ fontFamily: 'var(--font-typewriter)' }}>
        S
      </span>
      <span className="pointer-events-none absolute left-2 text-[9px] font-bold text-[#9a7b5c]" style={{ fontFamily: 'var(--font-typewriter)' }}>
        B
      </span>
      <span className="pointer-events-none absolute right-2 text-[9px] font-bold text-[#9a7b5c]" style={{ fontFamily: 'var(--font-typewriter)' }}>
        T
      </span>
      <div className="pointer-events-none h-16 w-16 rounded-full border border-dashed border-[#bfa483]/80" />

      {/* Tuas / Knob Joystick */}
      <div
        style={{
          transform: `translate(${knob.x}px, ${knob.y}px)`,
          transition: active ? 'none' : 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={`pointer-events-none absolute flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#faf2e2] shadow-md ${
          active
            ? 'bg-gradient-to-br from-[#c98a8b] to-[#9b5b5d] scale-105'
            : 'bg-gradient-to-br from-[#8c6343] to-[#5a3c26]'
        }`}
      >
        <div className="h-5 w-5 rounded-full border border-[#faf2e2]/45 bg-[#faf2e2]/20" />
      </div>
    </div>
  );
}

export default function MemoryGameCanvas({
  visitedIds,
  activeMemory,
  onSelectMemory,
  onCloseMemory,
  onJumpToFinale,
}) {
  const canvasRef = useRef(null);
  const gameFrameRef = useRef(null);

  const [nearbyMemory, setNearbyMemory] = useState(null);
  const [dialogueMemory, setDialogueMemory] = useState(null);
  const [typedGreeting, setTypedGreeting] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(audioManager.getState().isMuted);

  // State Misi, Reward Box 6/6, Mode Peta Malam, & Cutscene Romantis
  const [showMissionCard, setShowMissionCard] = useState(true);
  const [showRewardBox, setShowRewardBox] = useState(false);
  const [showStarryCutscene, setShowStarryCutscene] = useState(false);
  const [isNightMap, setIsNightMap] = useState(false);
  const [lockNotice, setLockNotice] = useState('');
  const isNightMapRef = useRef(false);
  const rewardShownRef = useRef(false);
  const lockNoticeTimerRef = useRef(null);

  useEffect(() => {
    isNightMapRef.current = isNightMap;
  }, [isNightMap]);

  useEffect(() => {
    return audioManager.subscribe((s) => setIsMuted(s.isMuted));
  }, []);

  useEffect(() => {
    return () => {
      if (lockNoticeTimerRef.current) clearTimeout(lockNoticeTimerRef.current);
    };
  }, []);

  const flashLockNotice = useCallback((msg) => {
    setLockNotice(msg);
    if (lockNoticeTimerRef.current) clearTimeout(lockNoticeTimerRef.current);
    lockNoticeTimerRef.current = setTimeout(() => setLockNotice(''), 3200);
  }, []);

  // Begitu semua 6/6 lokasi selesai dikunjungi & modal kenangan terakhir ditutup ->
  // otomatis munculkan kartu notifikasi Misi Selesai + Hadiah (menggunakan ref agar timer tidak batal!)
  useEffect(() => {
    if (
      visitedIds.length >= memories.length &&
      !activeMemory &&
      !rewardShownRef.current
    ) {
      rewardShownRef.current = true;
      const timer = setTimeout(() => {
        setDialogueMemory(null);
        audioManager.playCelebration();
        setShowRewardBox(true);
      }, 380);
      return () => clearTimeout(timer);
    }
  }, [visitedIds.length, activeMemory]);

  // Ref untuk game loop 60fps — spawn di persimpangan alami tengah
  const playerRef = useRef({
    x: 565,
    y: 340,
    facing: 'right',
    isMoving: false,
    walkCycle: 0,
  });
  const cameraRef = useRef({ x: 565, y: 340 });
  const keysRef = useRef({});
  const joystickRef = useRef({ dx: 0, dy: 0 });
  const targetPointRef = useRef(null);
  const ripplesRef = useRef([]);
  const footstepsRef = useRef([]);
  const lastStepSoundRef = useRef(0);
  const nearbyIdRef = useRef(null);
  const dismissedSpotRef = useRef(null);

  // Status animasi tiap NPC per lokasi: progress 0 (di dalam rumah) -> 1 (keluar menyambut di depan pintu)
  const npcStatesRef = useRef(
    Object.fromEntries(memories.map((m) => [m.id, { progress: 0, walkCycle: 0 }]))
  );

  const visitedSetRef = useRef(new Set(visitedIds));
  const nextOrderIdxRef = useRef(0);

  // Hitung urutan lokasi berikutnya yang wajib dibuka (0..5, atau -1 jika semua 6 selesai)
  const nextOrderIndex = memories.findIndex((m) => !visitedIds.includes(m.id));
  const nextRequiredMemory = nextOrderIndex === -1 ? null : memories[nextOrderIndex];

  useEffect(() => {
    visitedSetRef.current = new Set(visitedIds);
    nextOrderIdxRef.current = nextOrderIndex;
  }, [visitedIds, nextOrderIndex]);

  const isMemoryLocked = useCallback(
    (mem) => {
      if (!mem) return false;
      if (visitedIds.includes(mem.id)) return false;
      const idx = memories.findIndex((m) => m.id === mem.id);
      return nextOrderIndex !== -1 && idx > nextOrderIndex;
    },
    [visitedIds, nextOrderIndex]
  );

  const activeMemoryRef = useRef(activeMemory);
  const dialogueMemoryRef = useRef(dialogueMemory);
  const gamePausedRef = useRef(false);

  useEffect(() => {
    activeMemoryRef.current = activeMemory;
    const paused = Boolean(activeMemory || showMissionCard || showRewardBox || showStarryCutscene);
    gamePausedRef.current = paused;
    if (paused) {
      keysRef.current = {};
      joystickRef.current = { dx: 0, dy: 0 };
      targetPointRef.current = null;
    }
  }, [activeMemory, showMissionCard, showRewardBox, showStarryCutscene]);

  useEffect(() => {
    dialogueMemoryRef.current = dialogueMemory;
  }, [dialogueMemory]);

  const savedScrollYRef = useRef(0);

  // Sinkronisasi native Fullscreen API (desktop) & kunci scroll aman saat CSS fullscreen (iOS/HP)
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    if (isFullscreen) {
      savedScrollYRef.current = window.scrollY;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      if (savedScrollYRef.current > 0) {
        window.scrollTo({ top: savedScrollYRef.current, behavior: 'instant' });
      }
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  const toggleFullscreen = async () => {
    const el = gameFrameRef.current;
    if (!el) return;

    if (!isFullscreen) {
      savedScrollYRef.current = window.scrollY;
      setIsFullscreen(true);
      // Di desktop yang mendukung Fullscreen API penuh, coba aktifkan native fullscreen;
      // di HP (terutama iOS Safari), CSS fixed 100dvh langsung bekerja mulus tanpa scroll loncat!
      const isTouchPhone = window.matchMedia('(pointer: coarse)').matches && window.innerWidth < 900;
      if (!isTouchPhone && el.requestFullscreen) {
        try {
          await el.requestFullscreen();
        } catch {
          // Tetap pakai mode CSS fullscreen 100dvh
        }
      }
    } else {
      if (document.fullscreenElement && document.exitFullscreen) {
        try {
          await document.exitFullscreen();
        } catch {
          // abaikan
        }
      }
      setIsFullscreen(false);
    }
  };

  // Animasi ketik (typewriter) saat NPC mengajak ngobrol (atau mengingatkan urutan lokasi jika meloncat!)
  useEffect(() => {
    if (!dialogueMemory) {
      setTypedGreeting('');
      return;
    }
    const spotIdx = memories.findIndex((m) => m.id === dialogueMemory.id);
    const locked = isMemoryLocked(dialogueMemory);
    const text =
      locked && nextRequiredMemory
        ? `Eits, sabar dulu ya! Lokasi #${spotIdx + 1} (${dialogueMemory.shortLabel}) masih terkunci. Yuk kunjungi dan buka dulu secret di lokasi #${nextOrderIndex + 1} (${nextRequiredMemory.title}) terlebih dahulu!`
        : dialogueMemory.npc?.greeting || '';

    let idx = 0;
    setTypedGreeting('');
    const timer = setInterval(() => {
      idx += 1;
      setTypedGreeting(text.slice(0, idx));
      if (idx % 4 === 0) {
        audioManager.playNpcBlip();
      }
      if (idx >= text.length) {
        clearInterval(timer);
      }
    }, 22);
    return () => clearInterval(timer);
  }, [dialogueMemory, isMemoryLocked, nextRequiredMemory, nextOrderIndex]);

  // Keyboard listener
  useEffect(() => {
    const onKeyDown = (e) => {
      if (gamePausedRef.current) return;
      const key = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(key)) {
        if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
          const rect = gameFrameRef.current?.getBoundingClientRect();
          if (rect && rect.top < window.innerHeight && rect.bottom > 0) {
            e.preventDefault();
          }
        }
        keysRef.current[key] = true;
        targetPointRef.current = null;
      }

      if ((key === 'e' || key === ' ' || key === 'enter') && nearbyIdRef.current) {
        const found = memories.find((m) => m.id === nearbyIdRef.current);
        if (found) {
          e.preventDefault();
          const idx = memories.findIndex((m) => m.id === found.id);
          const lockedNow =
            !visitedSetRef.current.has(found.id) &&
            nextOrderIdxRef.current !== -1 &&
            idx > nextOrderIdxRef.current;

          if (dialogueMemoryRef.current?.id === found.id && !lockedNow) {
            setDialogueMemory(null);
            onSelectMemory(found);
          } else {
            setDialogueMemory(found);
          }
        }
      }
    };

    const onKeyUp = (e) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', onKeyDown, { passive: false });
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [onSelectMemory]);

  const handleJoystickVector = useCallback((dx, dy) => {
    if (Math.hypot(dx, dy) > 0.08) {
      targetPointRef.current = null;
    }
    joystickRef.current = { dx, dy };
  }, []);

  // Tap-to-walk pada Canvas
  const handleCanvasPointerDown = useCallback((e) => {
    if (gamePausedRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const cam = cameraRef.current;
    const worldX = Math.max(48, Math.min(WORLD_W - 48, clickX + cam.x - rect.width / 2));
    const worldY = Math.max(60, Math.min(WORLD_H - 48, clickY + cam.y - rect.height / 2));

    const clickedMemory = memories.find((m) => {
      const dist = Math.hypot(m.mapPosition.x - worldX, m.mapPosition.y - worldY);
      return dist < 74;
    });

    if (clickedMemory) {
      const distPlayer = Math.hypot(
        playerRef.current.x - clickedMemory.mapPosition.x,
        playerRef.current.y - clickedMemory.mapPosition.y
      );
      if (distPlayer <= INTERACT_RADIUS + 20) {
        dismissedSpotRef.current = null;
        setDialogueMemory(clickedMemory);
        return;
      }
    }

    targetPointRef.current = {
      x: clickedMemory ? clickedMemory.mapPosition.x - 28 : worldX,
      y: clickedMemory ? clickedMemory.mapPosition.y + 52 : worldY,
      autoTalkMemory: clickedMemory || null,
    };

    ripplesRef.current.push({
      x: worldX,
      y: worldY,
      createdAt: performance.now(),
    });
  }, []);

  // Main 60fps Canvas Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = null;
    let isVisible = true;
    let lastTime = performance.now();

    const isCompact = () =>
      window.innerWidth <= 768 ||
      Boolean(window.matchMedia?.('(pointer: coarse)').matches);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const compact = isCompact();
      enableCanvasShadowBlur = !compact;
      const dpr = Math.min(window.devicePixelRatio || 1, compact ? 1.35 : 2);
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

    const render = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const viewW = canvas.clientWidth;
      const viewH = canvas.clientHeight;
      const player = playerRef.current;

      // 1. Update Pergerakan Karakter (Joystick 360° + Keyboard + Tap-to-walk)
      let dx = joystickRef.current.dx;
      let dy = joystickRef.current.dy;
      const keys = keysRef.current;
      if (keys['w'] || keys['arrowup']) dy -= 1;
      if (keys['s'] || keys['arrowdown']) dy += 1;
      if (keys['a'] || keys['arrowleft']) dx -= 1;
      if (keys['d'] || keys['arrowright']) dx += 1;

      if (Math.hypot(dx, dy) < 0.08 && targetPointRef.current) {
        const tx = targetPointRef.current.x - player.x;
        const ty = targetPointRef.current.y - player.y;
        const dist = Math.hypot(tx, ty);
        if (dist > 10) {
          dx = tx / dist;
          dy = ty / dist;
        } else {
          const autoTalk = targetPointRef.current.autoTalkMemory;
          targetPointRef.current = null;
          if (autoTalk && !activeMemoryRef.current) {
            dismissedSpotRef.current = null;
            setDialogueMemory(autoTalk);
          }
        }
      }

      const speed = 235;
      const mag = Math.hypot(dx, dy);
      if (!gamePausedRef.current && mag > 0.08) {
        const clampedMag = Math.min(1, mag);
        const vx = (dx / mag) * speed * clampedMag * dt;
        const vy = (dy / mag) * speed * clampedMag * dt;
        player.x = Math.max(48, Math.min(WORLD_W - 48, player.x + vx));
        player.y = Math.max(68, Math.min(WORLD_H - 48, player.y + vy));
        player.isMoving = true;
        player.walkCycle += dt * (11 + clampedMag * 4);
        if (vx < -0.15) player.facing = 'left';
        if (vx > 0.15) player.facing = 'right';

        if (now - lastStepSoundRef.current > 280) {
          lastStepSoundRef.current = now;
          audioManager.playFootstep();
          footstepsRef.current.push({ x: player.x, y: player.y + 16, createdAt: now });
        }
      } else {
        player.isMoving = false;
      }

      // 2. Deteksi Lokasi Terdekat + Animasikan NPC Keluar / Masuk Pintu
      let closest = null;
      let minDist = Infinity;
      for (const mem of memories) {
        const d = Math.hypot(player.x - mem.mapPosition.x, player.y - mem.mapPosition.y);
        const npcState = npcStatesRef.current[mem.id];

        if (d < INTERACT_RADIUS + 26) {
          // NPC berjalan keluar dari pintu bangunan!
          if (npcState.progress < 1) {
            npcState.progress = Math.min(1, npcState.progress + dt * 1.45);
            npcState.walkCycle += dt * 12;
          }
        } else {
          // Saat pemain menjauh, NPC berjalan masuk kembali ke dalam bangunan
          if (npcState.progress > 0) {
            npcState.progress = Math.max(0, npcState.progress - dt * 1.15);
            npcState.walkCycle += dt * 10;
          }
        }

        if (d < INTERACT_RADIUS && d < minDist) {
          minDist = d;
          closest = mem;
        }
      }

      const nextNearId = closest ? closest.id : null;
      if (nextNearId !== nearbyIdRef.current) {
        nearbyIdRef.current = nextNearId;
        setNearbyMemory(closest);

        if (!closest) {
          // Menjauh dari lokasi: tutup dialog otomatis & reset dismissed
          dismissedSpotRef.current = null;
          setDialogueMemory(null);
        } else if (
          dismissedSpotRef.current !== closest.id &&
          !activeMemoryRef.current
        ) {
          // Baru tiba di lokasi: setelah NPC mulai melangkah keluar, ajak ngobrol otomatis!
          setDialogueMemory(closest);
        }
      }

      // 3. Kamera mengikuti karakter dengan lerp lembut
      const cam = cameraRef.current;
      const targetCamX =
        WORLD_W <= viewW ? WORLD_W / 2 : Math.max(viewW / 2, Math.min(WORLD_W - viewW / 2, player.x));
      const targetCamY =
        WORLD_H <= viewH ? WORLD_H / 2 : Math.max(viewH / 2, Math.min(WORLD_H - viewH / 2, player.y));
      cam.x += (targetCamX - cam.x) * Math.min(1, dt * 7);
      cam.y += (targetCamY - cam.y) * Math.min(1, dt * 7);

      // 4. Render Peta Paper Craft Vintage
      ctx.clearRect(0, 0, viewW, viewH);
      ctx.fillStyle = '#e4d4bc';
      ctx.fillRect(0, 0, viewW, viewH);

      ctx.save();
      ctx.translate(Math.round(viewW / 2 - cam.x), Math.round(viewH / 2 - cam.y));

      ctx.fillStyle = '#f2e6d3';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      // Titik kertas sketsa
      ctx.fillStyle = 'rgba(122, 92, 66, 0.1)';
      for (let gx = 40; gx < WORLD_W; gx += 48) {
        for (let gy = 40; gy < WORLD_H; gy += 48) {
          ctx.beginPath();
          ctx.arc(gx, gy, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const drawPatch = (px, py, rx, ry, color) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
      };
      drawPatch(215, 225, 160, 105, 'rgba(130, 152, 118, 0.22)'); // Bima
      drawPatch(475, 170, 145, 98, 'rgba(201, 138, 139, 0.16)'); // Fotobooth
      drawPatch(815, 175, 155, 102, 'rgba(185, 115, 91, 0.16)'); // Gacoan
      drawPatch(1025, 365, 145, 100, 'rgba(185, 119, 121, 0.16)'); // Bioskop
      drawPatch(205, 635, 170, 108, 'rgba(116, 158, 152, 0.22)'); // Kuningan
      drawPatch(565, 625, 165, 105, 'rgba(184, 140, 79, 0.18)'); // WMK
      drawPatch(935, 630, 165, 105, 'rgba(185, 119, 121, 0.18)'); // UMC

      // Sungai cat air berkelok organik melewati tengah peta
      ctx.save();
      ctx.strokeStyle = 'rgba(125, 168, 182, 0.58)';
      ctx.lineWidth = 42;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-25, 425);
      ctx.bezierCurveTo(240, 385, 420, 485, 665, 445);
      ctx.bezierCurveTo(855, 415, 945, 505, 1230, 475);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 250, 240, 0.72)';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([12, 22]);
      ctx.lineDashOffset = -(now * 0.018);
      ctx.beginPath();
      ctx.moveTo(-25, 425);
      ctx.bezierCurveTo(240, 385, 420, 485, 665, 445);
      ctx.bezierCurveTo(855, 415, 945, 505, 1230, 475);
      ctx.stroke();
      ctx.restore();

      // Jalan setapak organik berkelok menghubungkan ke-7 lokasi tersebar
      ctx.save();
      ctx.strokeStyle = '#c8ae8d';
      ctx.lineWidth = 17;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      // Lingkar atas: Bima -> Fotobooth -> Gacoan -> Bioskop
      ctx.moveTo(215, 225);
      ctx.quadraticCurveTo(340, 160, 475, 170);
      ctx.quadraticCurveTo(645, 145, 815, 175);
      ctx.quadraticCurveTo(955, 225, 1025, 365);
      // Turun ke bawah: Bioskop -> UMC -> WMK -> Kuningan -> Bima
      ctx.quadraticCurveTo(1005, 520, 935, 630);
      ctx.quadraticCurveTo(750, 660, 565, 625);
      ctx.quadraticCurveTo(385, 660, 205, 635);
      ctx.quadraticCurveTo(170, 435, 215, 225);
      // Jalur tengah melintasi jembatan: Fotobooth -> Persimpangan -> WMK & Gacoan
      ctx.moveTo(475, 170);
      ctx.quadraticCurveTo(540, 310, 565, 448);
      ctx.quadraticCurveTo(575, 535, 565, 625);
      ctx.moveTo(565, 340);
      ctx.quadraticCurveTo(695, 285, 815, 175);
      ctx.stroke();

      ctx.strokeStyle = '#82624a';
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 8]);
      ctx.stroke();
      ctx.restore();

      // 3 Jembatan kayu di persilangan jalan & sungai
      const drawBridge = (bx, by, rot) => {
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(rot);
        ctx.fillStyle = '#a87856';
        ctx.strokeStyle = '#faf2e2';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-24, -28, 48, 56, 6);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#6c4932';
        ctx.lineWidth = 1.5;
        for (let py = -18; py <= 18; py += 9) {
          ctx.beginPath();
          ctx.moveTo(-20, py);
          ctx.lineTo(20, py);
          ctx.stroke();
        }
        ctx.restore();
      };
      drawBridge(186, 412, 0.06);
      drawBridge(566, 452, -0.06);
      drawBridge(988, 488, 0.16);

      for (const f of WILDFLOWERS) {
        ctx.fillStyle = f.c;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#faf2e2';
        ctx.beginPath();
        ctx.arc(f.x, f.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Jejak langkah & debu kecil
      footstepsRef.current = footstepsRef.current.filter((s) => now - s.createdAt < 1800);
      for (const s of footstepsRef.current) {
        const alpha = 1 - (now - s.createdAt) / 1800;
        ctx.fillStyle = `rgba(110, 82, 62, ${alpha * 0.35})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.8 + (1 - alpha) * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ripple efek tap
      ripplesRef.current = ripplesRef.current.filter((r) => now - r.createdAt < 650);
      for (const r of ripplesRef.current) {
        const p = (now - r.createdAt) / 650;
        ctx.strokeStyle = `rgba(185, 119, 121, ${1 - p})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 6 + p * 24, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Y-sorting semua objek: Pohon, Bangunan, NPC yang keluar dari pintu, & Player
      const drawables = [];
      for (const t of DECOR_TREES) {
        drawables.push({
          y: t.y,
          draw: () => drawTree(ctx, t.x, t.y, t.scale, t.type, now),
        });
      }

      memories.forEach((mem, idx) => {
        const npcState = npcStatesRef.current[mem.id];
        const isVis = visitedSetRef.current.has(mem.id);
        const curNext = nextOrderIdxRef.current;
        const isCurrentTarget = !isVis && curNext === idx;
        const isLocked = !isVis && curNext !== -1 && idx > curNext;

        drawables.push({
          y: mem.mapPosition.y + 10,
          draw: () =>
            drawBuilding(
              ctx,
              mem,
              isVis,
              nearbyIdRef.current === mem.id,
              npcState.progress,
              now,
              idx + 1,
              isCurrentTarget,
              isLocked
            ),
        });

        // Gambar NPC saat mulai melangkah keluar dari pintu lokasi!
        if (npcState.progress > 0.04 && mem.npc) {
          const eased = 1 - Math.pow(1 - npcState.progress, 2);
          const npcX = mem.mapPosition.x + eased * 32;
          const npcY = mem.mapPosition.y + 8 + eased * 24;
          const isWalkingOut = npcState.progress > 0.05 && npcState.progress < 0.96;
          const npcFacing = player.x < npcX ? 'left' : 'right';

          drawables.push({
            y: npcY + 14,
            draw: () =>
              drawPerson(
                ctx,
                {
                  x: npcX,
                  y: npcY,
                  facing: npcFacing,
                  isMoving: isWalkingOut,
                  walkCycle: npcState.walkCycle,
                  outfitColor: mem.npc.outfitColor,
                  hairColor: mem.npc.hairColor,
                  hatColor: mem.npc.hatColor,
                  isWaving: npcState.progress >= 0.85,
                  speechTag:
                    npcState.progress >= 0.85
                      ? isLocked
                        ? `Buka #${curNext + 1} dulu!`
                        : 'Halo! 💬'
                      : null,
                  alpha: Math.min(1, npcState.progress * 2.2),
                },
                now
              ),
          });
        }
      });

      // Player
      drawables.push({
        y: player.y + 15,
        draw: () =>
          drawPerson(
            ctx,
            {
              x: player.x,
              y: player.y,
              facing: player.facing,
              isMoving: player.isMoving,
              walkCycle: player.walkCycle,
              outfitColor: siteConfig.game.characterColors.dress,
              hairColor: siteConfig.game.characterColors.hair,
              skinColor: siteConfig.game.characterColors.skin,
            },
            now
          ),
      });

      drawables.sort((a, b) => a.y - b.y);
      for (const item of drawables) {
        item.draw();
      }

      // Kupu-kupu vintage mengepakkan sayap di atas peta
      for (const bf of BUTTERFLIES) {
        const t = now * bf.speed + bf.phase;
        const bx = bf.baseX + Math.cos(t) * bf.rx;
        const by = bf.baseY + Math.sin(t * 1.4) * bf.ry;
        const wing = Math.abs(Math.sin(now * 0.018 + bf.phase)) * 5.5 + 1.5;
        ctx.save();
        ctx.translate(bx, by);
        ctx.fillStyle = bf.color;
        ctx.beginPath();
        ctx.ellipse(-3, 0, wing, 3.2, -0.3, 0, Math.PI * 2);
        ctx.ellipse(3, 0, wing, 3.2, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Partikel debu cahaya emas melayang lembut
      ctx.fillStyle = 'rgba(255, 242, 200, 0.55)';
      for (let i = 0; i < 16; i++) {
        const mx = ((i * 89 + now * 0.008) % WORLD_W);
        const my = ((i * 57 + Math.sin(now * 0.001 + i) * 35 + WORLD_H) % WORLD_H);
        ctx.beginPath();
        ctx.arc(mx, my, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Awan kertas transparan bergerak pelan
      const cloudOffset = (now * 0.011) % (WORLD_W + 260);
      ctx.save();
      ctx.fillStyle = 'rgba(255, 252, 245, 0.38)';
      const drawCloud = (cx, cy, s) => {
        ctx.beginPath();
        ctx.arc(cx, cy, 22 * s, 0, Math.PI * 2);
        ctx.arc(cx + 22 * s, cy - 6 * s, 26 * s, 0, Math.PI * 2);
        ctx.arc(cx + 48 * s, cy, 20 * s, 0, Math.PI * 2);
        ctx.fill();
      };
      drawCloud(cloudOffset - 130, 88, 1.1);
      drawCloud(((cloudOffset + 580) % (WORLD_W + 260)) - 130, 485, 0.9);
      ctx.restore();

      // Bingkai garis tangan tepi peta
      ctx.strokeStyle = 'rgba(110, 82, 62, 0.35)';
      ctx.lineWidth = 3;
      ctx.setLineDash([12, 8]);
      ctx.strokeRect(18, 18, WORLD_W - 36, WORLD_H - 36);

      // Kompas antik kecil di pojok kanan bawah peta
      ctx.save();
      ctx.translate(WORLD_W - 68, WORLD_H - 68);
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(110, 82, 62, 0.48)';
      ctx.fillStyle = 'rgba(250, 242, 226, 0.72)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#b97779';
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(5, 0);
      ctx.lineTo(-5, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#7c5d46';
      ctx.beginPath();
      ctx.moveTo(0, 18);
      ctx.lineTo(5, 0);
      ctx.lineTo(-5, 0);
      ctx.closePath();
      ctx.fill();
      ctx.font = 'bold 9px "Special Elite", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('U', 0, -29);
      ctx.restore();

      ctx.restore();

      // Nuansa Malam Berbintang + Kunang-Kunang di Peta setelah Reward Misi Terbuka!
      if (isNightMapRef.current) {
        ctx.save();
        ctx.fillStyle = 'rgba(20, 24, 52, 0.42)';
        ctx.fillRect(0, 0, viewW, viewH);

        // Bintang kelip tipis & kunang-kunang keemasan di seluruh layar peta
        for (let i = 0; i < 24; i++) {
          const fx = ((i * 97 + Math.sin(now * 0.0008 + i) * 35) % viewW + viewW) % viewW;
          const fy = ((i * 61 + Math.cos(now * 0.001 + i * 1.4) * 28) % viewH + viewH) % viewH;
          const pulse = 0.35 + 0.65 * Math.abs(Math.sin(now * 0.003 + i));
          ctx.fillStyle = `rgba(255, 228, 138, ${pulse * 0.85})`;
          ctx.beginPath();
          ctx.arc(fx, fy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (isVisible) {
        animId = requestAnimationFrame(render);
      } else {
        animId = null;
      }
    };

    const startLoop = () => {
      if (animId === null && isVisible) {
        lastTime = performance.now();
        animId = requestAnimationFrame(render);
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
      ro.disconnect();
    };
  }, []);

  const allVisited = visitedIds.length >= memories.length;

  return (
    <section
      id="memory-game-section"
      className={`relative scroll-mt-14 py-20 sm:py-28 ${isFullscreen ? 'z-[100]' : ''}`}
    >
      {/* Latar kraft & tepi sobekan kertas diletakkan di div dekorasi terpisah agar TIDAK menjebak position:fixed fullscreen di Safari/HP! */}
      <div className="kraft-texture torn-top pointer-events-none absolute inset-0 overflow-hidden">
        <LaceDoily className="absolute -left-16 top-12 h-56 w-56 opacity-55" />
        <LaceDoily className="absolute -bottom-16 -right-12 h-52 w-52 opacity-50" />
      </div>

      <div className={`relative mx-auto max-w-6xl px-4 sm:px-8 ${isFullscreen ? 'z-[100]' : 'z-10'}`}>
        {/* Header Mini-Game */}
        <div className="mx-auto max-w-2xl text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full border border-[#a88d6f] bg-[#faf2e2]/90 px-4 py-1 text-xs tracking-[0.2em] text-[#6e5544]"
            style={{ fontFamily: 'var(--font-typewriter)' }}
          >
            <Compass className="h-3.5 w-3.5 text-[#b97779]" />
            {siteConfig.game.chapterLabel}
          </span>

          <h2
            className="mt-4 text-3xl font-semibold text-[#3f2b20] sm:text-5xl"
            style={{ fontFamily: 'var(--font-serif-display)' }}
          >
            {siteConfig.game.title}
          </h2>
          <VintageFlourish className="mt-2.5 w-44" />
          <p className="mt-3 text-base leading-relaxed text-[#5c4435] sm:text-lg">
            Gerakkan karakter pakai <strong>Joystick</strong> (atau WASD / tap peta). Saat tiba di tiap tempat, penjaganya akan keluar mengajak ngobrol dan menawarkan membuka <em>secret</em>!
          </p>
        </div>

        {/* Bar Progres Stempel Kenangan */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#bfa483] bg-[#faf2e2]/95 px-4 py-3 shadow-sm">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e9dac3] text-[#4a3528]">
              <Sparkles className="h-4 w-4 text-[#b88c4f]" />
            </span>
            <div>
              <p
                className="text-[11px] uppercase tracking-widest text-[#8c6d56]"
                style={{ fontFamily: 'var(--font-typewriter)' }}
              >
                Paspor Kenangan
              </p>
              <p className="text-sm font-semibold text-[#3f2b20]">
                {visitedIds.length} / {memories.length} Secret Terbuka
                {nextRequiredMemory && (
                  <span className="ml-2 font-normal text-[#945052]">
                    • Tujuan: #{nextOrderIndex + 1} {nextRequiredMemory.shortLabel}
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {memories.map((mem, idx) => {
              const visited = visitedIds.includes(mem.id);
              const isTarget = !visited && idx === nextOrderIndex;
              const locked = !visited && nextOrderIndex !== -1 && idx > nextOrderIndex;
              return (
                <button
                  key={mem.id}
                  type="button"
                  onClick={() => {
                    if (locked && nextRequiredMemory) {
                      audioManager.playPaperRustle();
                      flashLockNotice(
                        `Lokasi #${idx + 1} masih terkunci! Selesaikan dulu #${nextOrderIndex + 1} (${nextRequiredMemory.shortLabel}).`
                      );
                      return;
                    }
                    dismissedSpotRef.current = null;
                    targetPointRef.current = {
                      x: mem.mapPosition.x - 28,
                      y: mem.mapPosition.y + 52,
                      autoTalkMemory: mem,
                    };
                  }}
                  title={
                    locked && nextRequiredMemory
                      ? `Terkunci — kunjungi #${nextOrderIndex + 1} ${nextRequiredMemory.shortLabel} dulu`
                      : `Jalan ke #${idx + 1} ${mem.title}`
                  }
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs transition ${
                    visited
                      ? 'border-[#7e9271] bg-[#7e9271]/20 font-semibold text-[#425439]'
                      : isTarget
                      ? 'border-[#b97779] bg-[#b97779]/15 font-semibold text-[#8c4446] ring-1 ring-[#b97779]/40'
                      : 'cursor-not-allowed border-[#d4bfa3] bg-[#f5ece0]/65 text-[#9c8674] opacity-75'
                  }`}
                >
                  {visited ? (
                    <Check className="h-3 w-3" />
                  ) : locked ? (
                    <Lock className="h-3 w-3 opacity-70" />
                  ) : (
                    <MapPin className="h-3 w-3 text-[#b97779]" />
                  )}
                  <span className="font-bold">#{idx + 1}</span>
                  <span className="hidden sm:inline">{mem.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* KONTAINER KANVAS PETA (MENDUKUNG FULLSCREEN PENUH DI HP & DESKTOP + MODAL DI DALAMNYA) */}
        <div
          ref={gameFrameRef}
          className={
            isFullscreen
              ? 'fixed inset-0 z-[9999] flex h-[100dvh] w-[100vw] flex-col bg-[#e4d4bc]'
              : 'paper-cutout relative mt-5 overflow-visible rounded-2xl border-4 border-[#faf2e2] bg-[#f2e6d3] ring-1 ring-[#b59777]'
          }
        >
          {!isFullscreen && (
            <>
              <div className="washi-tape washi-gold pointer-events-none absolute -top-3 left-10 z-20 h-6 w-24 -rotate-3" />
              <AntiqueStamp
                label="MAP"
                year="2D"
                sub="EXPLORE"
                className="pointer-events-none absolute -right-3 -top-6 z-20 hidden w-16 rotate-6 sm:block"
              />
            </>
          )}

          <div
            className={`relative overflow-hidden ${
              isFullscreen ? 'h-full w-full flex-1' : 'rounded-xl'
            }`}
          >
            {/* Bar Kontrol Atas di dalam Peta (aman dari notch iPhone saat Fullscreen) */}
            <div
              className={`pointer-events-none absolute inset-x-3 z-20 flex flex-wrap items-center justify-between gap-2 ${
                isFullscreen ? 'top-[max(0.85rem,env(safe-area-inset-top))]' : 'top-3'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full bg-[#faf2e2]/92 px-3 py-1 text-[11px] text-[#5c4333] shadow-xs ring-1 ring-[#c9b091]"
                  style={{ fontFamily: 'var(--font-typewriter)' }}
                >
                  Joystick / WASD / Tap peta
                </span>
                {isFullscreen && (
                  <span
                    className="rounded-full bg-[#3f2b20]/88 px-3 py-1 text-[11px] text-[#faf2e2]"
                    style={{ fontFamily: 'var(--font-typewriter)' }}
                  >
                    {nextRequiredMemory
                      ? `Target: #${nextOrderIndex + 1} ${nextRequiredMemory.shortLabel} (${visitedIds.length}/${memories.length})`
                      : `Selesai ${visitedIds.length}/${memories.length} ✨`}
                  </span>
                )}
              </div>

              <div className="pointer-events-auto flex items-center gap-1.5">
                {allVisited && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsNightMap(true);
                      setShowStarryCutscene(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#f2d39c]/60 bg-[#232747]/92 px-3 py-1.5 text-xs font-semibold text-[#fff2d2] shadow-sm transition hover:bg-[#2f355e]"
                  >
                    <Moon className="h-3.5 w-3.5 text-[#f2d39c]" />
                    <span className="hidden sm:inline">Langit Malam ✨</span>
                  </button>
                )}
                {isFullscreen && (
                  <button
                    type="button"
                    onClick={() => audioManager.toggleMute()}
                    aria-label={isMuted ? 'Nyalakan suara' : 'Bisukan suara'}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#b59777] bg-[#faf2e2]/95 text-[#3f2b20] shadow-sm transition hover:bg-white"
                  >
                    {isMuted ? <VolumeX className="h-3.5 w-3.5 text-[#8d705c]" /> : <Volume2 className="h-3.5 w-3.5" />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#b59777] bg-[#faf2e2]/95 px-3.5 py-1.5 text-xs font-semibold text-[#3f2b20] shadow-sm transition hover:bg-white"
                >
                  {isFullscreen ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5" />
                      Keluar Fullscreen
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5" />
                      Fullscreen
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Toast peringatan halus bila mencoba mengklik lokasi yang masih terkunci */}
            <AnimatePresence>
              {lockNotice && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="pointer-events-none absolute left-1/2 top-14 z-30 w-[90%] max-w-md -translate-x-1/2 rounded-full border border-[#b97779] bg-[#3f2b20]/94 px-4 py-2 text-center text-xs font-medium text-[#faf2e2] shadow-lg"
                >
                  🔒 {lockNotice}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Area Canvas */}
            <div
              className={`relative w-full touch-none select-none ${
                isFullscreen ? 'h-full' : 'h-[470px] sm:h-[560px]'
              }`}
            >
              <canvas
                ref={canvasRef}
                onPointerDown={handleCanvasPointerDown}
                className="block h-full w-full cursor-pointer"
              />
            </div>

            {/* JOYSTICK ANALOG 360° (aman dari home indicator iPhone saat fullscreen) */}
            {!activeMemory && (
              <div
                className={`absolute left-4 z-20 sm:left-5 ${
                  isFullscreen ? 'bottom-[max(1rem,env(safe-area-inset-bottom))]' : 'bottom-4 sm:bottom-5'
                } ${dialogueMemory ? 'hidden sm:block' : 'block'}`}
              >
                <AnalogJoystick onVectorChange={handleJoystickVector} />
              </div>
            )}

            {/* Tombol panggil obrolan ulang jika sedang dekat NPC tapi dialog ditutup */}
            <AnimatePresence>
              {nearbyMemory && !dialogueMemory && !activeMemory && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  className="absolute bottom-5 right-5 z-20"
                >
                  <button
                    type="button"
                    onClick={() => setDialogueMemory(nearbyMemory)}
                    className="flex items-center gap-2 rounded-full border-2 border-[#faf2e2] bg-[#b97779] px-5 py-2.5 text-sm font-semibold text-[#faf2e2] shadow-lg transition hover:scale-105"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Ngobrol dengan {nearbyMemory.npc?.name}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* KOTAK DIALOG OBROLAN NPC (MENAWARKAN MEMBUKA SECRET LOKASI!) */}
            <AnimatePresence>
              {dialogueMemory && !activeMemory && (
                <motion.div
                  initial={{ opacity: 0, y: 36, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 24, scale: 0.96 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-x-3 bottom-4 z-30 mx-auto max-w-xl sm:inset-x-auto sm:bottom-5 sm:left-40 sm:right-6"
                >
                  <div className="aged-parchment paper-cutout rounded-2xl border-2 border-[#a88864] p-4 sm:p-5">
                    <div className="flex items-start gap-3.5">
                      {/* Avatar Potret NPC */}
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#faf2e2] shadow-md"
                        style={{ backgroundColor: dialogueMemory.npc?.outfitColor || '#b97779' }}
                      >
                        <span className="text-lg font-bold text-[#faf2e2]" style={{ fontFamily: 'var(--font-serif-display)' }}>
                          {(dialogueMemory.npc?.name || 'N').charAt(0)}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="text-sm font-bold text-[#3f2b20]"
                            style={{ fontFamily: 'var(--font-serif-display)' }}
                          >
                            {dialogueMemory.npc?.name}
                          </span>
                          <span
                            className="rounded-full bg-[#e6d5bc] px-2 py-0.5 text-[10px] tracking-wider text-[#6e503c]"
                            style={{ fontFamily: 'var(--font-typewriter)' }}
                          >
                            {dialogueMemory.npc?.role}
                          </span>
                        </div>

                        <p className="mt-1.5 min-h-[44px] text-sm leading-relaxed text-[#4f3829] sm:text-base">
                          “{typedGreeting}”
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          {isMemoryLocked(dialogueMemory) && nextRequiredMemory ? (
                            <button
                              type="button"
                              onClick={() => {
                                dismissedSpotRef.current = dialogueMemory.id;
                                setDialogueMemory(null);
                                targetPointRef.current = {
                                  x: nextRequiredMemory.mapPosition.x - 28,
                                  y: nextRequiredMemory.mapPosition.y + 52,
                                  autoTalkMemory: nextRequiredMemory,
                                };
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#3f2b20] px-4 py-2 text-xs font-semibold text-[#faf2e2] shadow-sm transition hover:bg-[#573d2e]"
                            >
                              <Compass className="h-3.5 w-3.5 text-[#f2d39c]" />
                              Pergi ke Lokasi #{nextOrderIndex + 1} ({nextRequiredMemory.shortLabel})
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                const target = dialogueMemory;
                                setDialogueMemory(null);
                                onSelectMemory(target);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#b97779] px-4 py-2 text-xs font-semibold text-[#faf2e2] shadow-sm transition hover:bg-[#a26163]"
                            >
                              <LockOpen className="h-3.5 w-3.5" />
                              Ya, Buka Secret Lokasi Ini ✨
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              dismissedSpotRef.current = dialogueMemory.id;
                              setDialogueMemory(null);
                            }}
                            className="rounded-full border border-[#bfa280] bg-[#f4e8d5] px-4 py-2 text-xs font-medium text-[#5c4333] transition hover:bg-[#e8d5ba]"
                          >
                            {isMemoryLocked(dialogueMemory) ? 'Oke, Jalan Sendiri' : 'Nanti Dulu'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* KARTU MISI AWAL (Briefing Misi Menjelajah 6 Lokasi) */}
            <AnimatePresence>
              {showMissionCard && !activeMemory && !showStarryCutscene && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94, y: -12 }}
                  className="absolute inset-0 z-30 flex items-center justify-center bg-[#2c1d15]/60 p-4"
                >
                  <div className="aged-parchment vintage-stitched relative w-full max-w-md rounded-2xl border-2 border-[#b5946d] p-6 text-center shadow-2xl">
                    <div className="washi-tape washi-sage pointer-events-none absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-1" />
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#8fa382] bg-[#edf3e8] px-3 py-0.5 text-[10px] font-bold tracking-[0.2em] text-[#4b5e40]"
                      style={{ fontFamily: 'var(--font-typewriter)' }}
                    >
                      <ScrollText className="h-3 w-3" />
                      {siteConfig.game.mission.badge}
                    </span>
                    <h3
                      className="mt-3 text-2xl font-semibold text-[#3f2b20]"
                      style={{ fontFamily: 'var(--font-serif-display)' }}
                    >
                      {siteConfig.game.mission.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5c4333] sm:text-base">
                      {siteConfig.game.mission.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        audioManager.playPaperRustle();
                        setShowMissionCard(false);
                      }}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#3f2b20] px-6 py-2.5 text-sm font-semibold text-[#faf2e2] shadow-md transition hover:scale-105 hover:bg-[#573d2e]"
                    >
                      {siteConfig.game.mission.startButton}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* NOTIFIKASI MISI SELESAI (bergaya seperti kartu misi awal) + TOMBOL TERIMA HADIAH -> LANGSUNG LANGIT MALAM! */}
            <AnimatePresence>
              {showRewardBox && !showStarryCutscene && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-30 flex items-center justify-center bg-[#181b30]/82 p-4"
                >
                  <motion.div
                    initial={{ scale: 0.85, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="aged-parchment vintage-stitched relative w-full max-w-md rounded-2xl border-2 border-[#c59b5f] p-6 text-center shadow-2xl"
                  >
                    <div className="washi-tape washi-gold pointer-events-none absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-1" />
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#b88c4f] bg-[#f8eedb] px-3.5 py-0.5 text-[10px] font-bold tracking-[0.2em] text-[#8a612a]"
                      style={{ fontFamily: 'var(--font-typewriter)' }}
                    >
                      <Sparkles className="h-3 w-3" />
                      {siteConfig.game.starryEnding.rewardBadge}
                    </span>

                    <motion.div
                      animate={{ rotate: [-4, 4, -3, 3, 0], y: [0, -5, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.5 }}
                      onClick={() => {
                        audioManager.playPaperRustle();
                        setShowRewardBox(false);
                        setIsNightMap(true);
                        setShowStarryCutscene(true);
                      }}
                      className="mx-auto my-3 flex h-24 w-24 cursor-pointer items-center justify-center rounded-full bg-[#f3e1c0] shadow-inner ring-2 ring-[#c59b5f]/50"
                    >
                      <Gift className="h-12 w-12 text-[#b97779]" />
                    </motion.div>

                    <h3
                      className="text-2xl font-semibold text-[#3f2b20]"
                      style={{ fontFamily: 'var(--font-serif-display)' }}
                    >
                      {siteConfig.game.starryEnding.rewardTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5c4333]">
                      {siteConfig.game.starryEnding.rewardSubtitle}
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        audioManager.playPaperRustle();
                        setShowRewardBox(false);
                        setIsNightMap(true);
                        setShowStarryCutscene(true);
                      }}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#b97779] px-6 py-2.5 text-sm font-semibold text-[#faf2e2] shadow-md transition hover:scale-105 hover:bg-[#a26163]"
                    >
                      <Gift className="h-4 w-4" />
                      Terima Hadiah ✨
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* CUTSCENE ROMANTIS MALAM BERBINTANG (PEGANGAN TANGAN -> MERANGKUL -> BINTANG JATUH) */}
            <AnimatePresence>
              {showStarryCutscene && (
                <StarryNightCutscene
                  onClose={() => setShowStarryCutscene(false)}
                  onGoToFinale={() => {
                    setShowStarryCutscene(false);
                    if (isFullscreen) toggleFullscreen();
                    onJumpToFinale();
                  }}
                />
              )}
            </AnimatePresence>

            {/* Modal Memori dirender di dalam frame saat Fullscreen agar tetap muncul di atas Fullscreen! */}
            {activeMemory && (
              <MemoryModal
                memory={activeMemory}
                onClose={onCloseMemory}
                onGoToFinale={() => {
                  if (isFullscreen) toggleFullscreen();
                  onJumpToFinale();
                }}
              />
            )}
          </div>
        </div>

        {/* Banner Ajakan ke Grand Finale */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-xl border border-dashed border-[#a68c70] bg-[#faf2e2]/85 px-5 py-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-[#5c4435] sm:text-base">
            {allVisited
              ? 'Semua secret di peta sudah berhasil dibuka! Saatnya membaca surat & meniup lilin ulang tahunmu!'
              : 'Tip: Gunakan mode Fullscreen & Joystick analog di kiri bawah untuk jalan-jalan lebih leluasa!'}
          </p>
          <button
            type="button"
            onClick={onJumpToFinale}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm transition ${
              allVisited
                ? 'bg-[#b97779] text-[#faf2e2] hover:bg-[#a36365]'
                : 'bg-[#3f2b20] text-[#faf2e2] hover:bg-[#573d2e]'
            }`}
          >
            <Gift className="h-4 w-4" />
            {allVisited ? 'Buka Kejutan Akhir ✨' : 'Lanjut ke Surat & Kue'}
          </button>
        </div>
      </div>
    </section>
  );
}
