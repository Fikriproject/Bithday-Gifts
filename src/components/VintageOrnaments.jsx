/**
 * Kumpulan Ornamen SVG Scrapbook Vintage Bergaya Paper Craft & Ephemera Antik:
 * - LaceDoily (kertas renda bulat khas vintage scrapbook)
 * - PressedRose (bunga mawar kering)
 * - PressedBotanical (ranting daun pakis & lavender kering)
 * - AntiqueStamp (prangko tua bergerigi)
 * - CoffeeRingStain (noda lingkaran cangkir kopi tipis)
 * - TornBookScrap (sobekan halaman buku / koran antik)
 * - VintageTicket (tiket bioskop/kereta jadul)
 * - BrassPaperclip (klip kertas kuningan antik)
 * - PhotoCorners (4 sudut bingkai album foto klasik)
 * - VintageFlourish (garis pembatas ornamen klasik)
 */

export function LaceDoily({ className = 'h-48 w-48' }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg viewBox="0 0 200 200" className={`pointer-events-none select-none ${className}`}>
      <g fill="none" stroke="#fdf7eb" strokeOpacity="0.9">
        {petals.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 100 100)`}>
            <circle cx="100" cy="18" r="14" fill="#fbf4e6" fillOpacity="0.72" stroke="#dcc9ad" strokeWidth="1.2" />
            <circle cx="100" cy="18" r="5" fill="#e8dac3" fillOpacity="0.55" />
            <path d="M93 36 Q100 50 107 36" stroke="#d5bea0" strokeWidth="1.2" />
          </g>
        ))}
        <circle cx="100" cy="100" r="74" fill="#fbf4e6" fillOpacity="0.78" stroke="#d8c3a5" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="56" stroke="#c9b192" strokeWidth="1.2" strokeDasharray="2 4" />
        <circle cx="100" cy="100" r="38" stroke="#d8c3a5" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

export function PressedRose({ className = 'h-32 w-32' }) {
  return (
    <svg viewBox="0 0 160 180" className={`paper-sticker pointer-events-none select-none ${className}`}>
      {/* Batang & daun kering */}
      <path d="M80 168 Q74 125 84 74" fill="none" stroke="#6d7c5f" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M78 130 Q48 118 42 96 Q68 100 78 124 Z" fill="#7d8f6d" stroke="#faf4e8" strokeWidth="1.5" />
      <path d="M80 112 Q112 104 120 82 Q92 86 80 106 Z" fill="#8fa382" stroke="#faf4e8" strokeWidth="1.5" />
      <path d="M77 146 Q56 144 48 132 Q66 132 77 142 Z" fill="#6f8061" />
      {/* Kelopak mawar kering berlapis */}
      <g transform="translate(84, 56)">
        <circle cx="-14" cy="4" r="18" fill="#b36d6f" stroke="#faf4e8" strokeWidth="1.5" />
        <circle cx="15" cy="4" r="17" fill="#ba7577" stroke="#faf4e8" strokeWidth="1.5" />
        <circle cx="0" cy="-12" r="18" fill="#c48082" stroke="#faf4e8" strokeWidth="1.5" />
        <circle cx="-8" cy="12" r="15" fill="#c98a8b" />
        <circle cx="10" cy="11" r="15" fill="#c98a8b" />
        <circle cx="0" cy="2" r="13" fill="#d8a2a3" />
        <path
          d="M-5 2 C-5 -5 6 -6 7 1 C8 8 -6 10 -8 2 C-10 -8 9 -10 11 0"
          fill="none"
          stroke="#975254"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function PressedBotanical({ className = 'h-36 w-28' }) {
  return (
    <svg viewBox="0 0 120 180" className={`paper-sticker pointer-events-none select-none ${className}`}>
      <path d="M58 172 Q52 108 66 20" fill="none" stroke="#6c7b5d" strokeWidth="2.8" strokeLinecap="round" />
      {[
        { y: 140, side: -1, r: 16 },
        { y: 132, side: 1, r: 15 },
        { y: 112, side: -1, r: 18 },
        { y: 104, side: 1, r: 17 },
        { y: 84, side: -1, r: 16 },
        { y: 76, side: 1, r: 15 },
        { y: 58, side: -1, r: 13 },
        { y: 50, side: 1, r: 12 },
      ].map((leaf, i) => (
        <ellipse
          key={i}
          cx={58 + leaf.side * 16}
          cy={leaf.y}
          rx={leaf.r}
          ry={6.5}
          transform={`rotate(${leaf.side * -28} ${58 + leaf.side * 16} ${leaf.y})`}
          fill={i % 2 === 0 ? '#849876' : '#96a888'}
          stroke="#f8f0e2"
          strokeWidth="1.2"
        />
      ))}
      {/* Kuncup bunga kecil di pucuk */}
      <circle cx="66" cy="24" r="6" fill="#d5a676" />
      <circle cx="59" cy="34" r="5" fill="#c98a8b" />
      <circle cx="72" cy="36" r="5" fill="#c98a8b" />
    </svg>
  );
}

export function CoffeeRingStain({ className = 'h-44 w-44' }) {
  return (
    <svg viewBox="0 0 200 200" className={`pointer-events-none select-none ${className}`}>
      <circle
        cx="100"
        cy="100"
        r="74"
        fill="none"
        stroke="#8d623b"
        strokeOpacity="0.16"
        strokeWidth="7"
      />
      <circle
        cx="103"
        cy="98"
        r="72"
        fill="none"
        stroke="#704a2a"
        strokeOpacity="0.12"
        strokeWidth="2.5"
        strokeDasharray="110 18 70 12"
      />
      <circle cx="152" cy="148" r="5" fill="#8d623b" fillOpacity="0.14" />
      <circle cx="164" cy="136" r="2.5" fill="#8d623b" fillOpacity="0.16" />
    </svg>
  );
}

export function AntiqueStamp({
  label = 'MEMORIES',
  year = '1926',
  sub = 'POSTAGE',
  color = '#b57274',
  className = 'w-24',
}) {
  return (
    <div
      className={`paper-cutout relative inline-block select-none rounded-[2px] bg-[#faf2e2] p-1.5 ${className}`}
      style={{
        backgroundImage:
          'radial-gradient(circle at 4px 0, transparent 2.5px, #faf2e2 3px)',
      }}
    >
      <div
        className="flex flex-col items-center justify-center border-2 border-dashed px-2 py-2.5 text-center"
        style={{ borderColor: color, backgroundColor: `${color}15` }}
      >
        <span
          className="text-[8px] tracking-[0.22em] text-[#6e5240]"
          style={{ fontFamily: 'var(--font-typewriter)' }}
        >
          {sub}
        </span>
        <span
          className="my-1 text-base font-bold leading-none"
          style={{ color, fontFamily: 'var(--font-serif-display)' }}
        >
          {year}
        </span>
        <span
          className="text-[8px] font-bold tracking-widest text-[#4a3528]"
          style={{ fontFamily: 'var(--font-typewriter)' }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

export function TornBookScrap({
  heading = 'Chapter of Us',
  excerpt = 'In the quiet pages of time, the smallest moments become our most treasured heirlooms...',
  className = '',
}) {
  return (
    <div
      className={`aged-parchment torn-bottom relative max-w-[230px] px-4 pb-6 pt-3.5 text-left ${className}`}
    >
      <div className="washi-tape washi-kraft pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2" />
      <p
        className="border-b border-[#b99d7d]/60 pb-1 text-[10px] uppercase tracking-[0.2em] text-[#7a5d46]"
        style={{ fontFamily: 'var(--font-typewriter)' }}
      >
        {heading}
      </p>
      <p className="mt-1.5 text-xs italic leading-relaxed text-[#5c4333] opacity-85">
        {excerpt}
      </p>
    </div>
  );
}

export function VintageTicket({
  title = 'ADMIT TWO',
  code = 'NO. 0428',
  note = 'SPECIAL BIRTHDAY',
  className = '',
}) {
  return (
    <div
      className={`paper-cutout relative inline-flex items-center gap-3 rounded-sm border border-[#ad8d6b] bg-[#f4e4c7] px-4 py-2 text-[#4a3528] ${className}`}
    >
      {/* Lekukan tiket kiri & kanan */}
      <span className="absolute -left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-[#efe4d2] ring-1 ring-[#ad8d6b]" />
      <span className="absolute -right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-[#efe4d2] ring-1 ring-[#ad8d6b]" />
      <div className="border-r border-dashed border-[#a68666] pr-3 text-center">
        <p
          className="text-[9px] tracking-widest text-[#8c684c]"
          style={{ fontFamily: 'var(--font-typewriter)' }}
        >
          {code}
        </p>
        <p
          className="text-xs font-bold tracking-wider text-[#b56d6f]"
          style={{ fontFamily: 'var(--font-typewriter)' }}
        >
          {title}
        </p>
      </div>
      <div className="text-left">
        <p
          className="text-[10px] font-semibold tracking-[0.16em] text-[#5c4333]"
          style={{ fontFamily: 'var(--font-typewriter)' }}
        >
          {note}
        </p>
        <p className="text-sm text-[#7c5d47]" style={{ fontFamily: 'var(--font-handwriting)' }}>
          Kenangan abadi ♥
        </p>
      </div>
    </div>
  );
}

export function BrassPaperclip({ className = 'h-12 w-7' }) {
  return (
    <svg viewBox="0 0 36 64" className={`paper-sticker pointer-events-none select-none ${className}`}>
      <path
        d="M12 18 L12 46 C12 53 24 53 24 46 L24 12 C24 4 8 4 8 13 L8 47 C8 58 28 58 28 47 L28 22"
        fill="none"
        stroke="#a78047"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M12 18 L12 46 C12 53 24 53 24 46 L24 12"
        fill="none"
        stroke="#e5c894"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function PhotoCorners({ color = '#4a3528' }) {
  return (
    <>
      <span
        className="pointer-events-none absolute left-1.5 top-1.5 z-20 h-4 w-4"
        style={{
          background: `linear-gradient(135deg, ${color} 50%, transparent 50%)`,
          opacity: 0.78,
        }}
      />
      <span
        className="pointer-events-none absolute right-1.5 top-1.5 z-20 h-4 w-4"
        style={{
          background: `linear-gradient(-135deg, ${color} 50%, transparent 50%)`,
          opacity: 0.78,
        }}
      />
      <span
        className="pointer-events-none absolute bottom-1.5 left-1.5 z-20 h-4 w-4"
        style={{
          background: `linear-gradient(45deg, ${color} 50%, transparent 50%)`,
          opacity: 0.78,
        }}
      />
      <span
        className="pointer-events-none absolute bottom-1.5 right-1.5 z-20 h-4 w-4"
        style={{
          background: `linear-gradient(-45deg, ${color} 50%, transparent 50%)`,
          opacity: 0.78,
        }}
      />
    </>
  );
}

export function VintageFlourish({ className = 'w-48' }) {
  return (
    <svg viewBox="0 0 220 24" className={`mx-auto ${className}`}>
      <path
        d="M8 12 Q45 12 72 12 M148 12 Q175 12 212 12"
        stroke="#9f8164"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M78 12 Q92 3 110 12 Q128 21 142 12"
        fill="none"
        stroke="#b57274"
        strokeWidth="1.5"
      />
      <path
        d="M78 12 Q92 21 110 12 Q128 3 142 12"
        fill="none"
        stroke="#8fa382"
        strokeWidth="1.2"
      />
      <circle cx="110" cy="12" r="3.5" fill="#b88c4f" />
      <circle cx="64" cy="12" r="2" fill="#9f8164" />
      <circle cx="156" cy="12" r="2" fill="#9f8164" />
    </svg>
  );
}
