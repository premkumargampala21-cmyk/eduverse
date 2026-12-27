import type { Class10IllustrationKind } from '../data/class10Gallery';

interface Class10IllustrationProps {
  kind: Class10IllustrationKind | 'civics-democracy' | 'economics-market' | string;
  alt: string;
  className?: string;
}

/**
 * Static, museum-diorama / textbook-style 3D-shaded SVG illustrations
 * (zero animations, crisp gradients, high-contrast academic clarity).
 */
export function Class10Illustration({ kind, alt, className = '' }: Class10IllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 300"
      className={`w-full h-full block ${className}`}
      role="img"
      aria-label={alt}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`bg-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8f1ff" />
          <stop offset="55%" stopColor="#ede9fe" />
          <stop offset="100%" stopColor="#dbeafe" />
        </linearGradient>
        <linearGradient id="sandstone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5c093" />
          <stop offset="100%" stopColor="#c97a49" />
        </linearGradient>
        <linearGradient id="sandstoneDark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b96338" />
          <stop offset="100%" stopColor="#8c4322" />
        </linearGradient>
        <linearGradient id="marble" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="copperGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fdba74" />
          <stop offset="50%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#9a3412" />
        </linearGradient>
        <linearGradient id="plinthTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="plinthSide" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff7ed" />
          <stop offset="40%" stopColor="#facc15" />
          <stop offset="80%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="nucleusGlow" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="60%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#9a3412" />
        </radialGradient>
        <filter id="softShadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#312e81" floodOpacity="0.18" />
        </filter>
      </defs>

      <rect width="400" height="300" fill={`url(#bg-${kind})`} />

      {kind === 'ancient-indian-dynasties' && (
        <g filter="url(#softShadow)">
          <polygon points="40,235 200,190 360,235 200,278" fill="url(#plinthTop)" />
          <polygon points="40,235 200,278 200,290 40,248" fill="#cbd5e1" />
          <polygon points="360,235 200,278 200,290 360,248" fill="url(#plinthSide)" />
          {/* Temple tower (Shikhara) */}
          <polygon points="105,220 120,115 150,85 180,115 195,220" fill="url(#sandstone)" />
          <polygon points="150,85 180,115 195,220 150,220" fill="url(#sandstoneDark)" opacity="0.45" />
          <line x1="115" y1="145" x2="185" y2="145" stroke="#fff1e6" strokeWidth="3" />
          <line x1="110" y1="175" x2="190" y2="175" stroke="#fff1e6" strokeWidth="3" />
          <rect x="135" y="185" width="30" height="35" rx="3" fill="#6b2f17" />
          <ellipse cx="150" cy="82" rx="16" ry="6" fill="url(#goldGrad)" />
          <polygon points="150,62 156,78 144,78" fill="url(#goldGrad)" />
          {/* Stupa dome */}
          <path d="M210,225 A58,56 0 0 1 326,225 Z" fill="#e7d3b7" stroke="#a6815c" strokeWidth="2" />
          <path d="M268,169 A58,56 0 0 1 326,225 L268,225 Z" fill="#c7ab88" opacity="0.55" />
          <rect x="256" y="156" width="24" height="14" rx="2" fill="#b48d61" />
          <line x1="268" y1="138" x2="268" y2="156" stroke="#7c5b37" strokeWidth="3" />
          <ellipse cx="268" cy="140" rx="11" ry="3.5" fill="url(#goldGrad)" />
          {/* Iron Pillar */}
          <rect x="200" y="150" width="9" height="84" rx="2" fill="#475569" />
          <ellipse cx="204.5" cy="150" rx="7" ry="4" fill="#64748b" />
          <circle cx="204.5" cy="144" r="3" fill="#94a3b8" />
        </g>
      )}

      {kind === 'mughal-empire-akbar' && (
        <g filter="url(#softShadow)">
          <rect x="0" y="218" width="400" height="82" fill="#d9c6b0" />
          {/* Reflecting pool */}
          <polygon points="155,228 245,228 275,295 125,295" fill="#7dd3fc" stroke="#f8fafc" strokeWidth="3" />
          {/* Main palace base */}
          <rect x="62" y="160" width="276" height="68" rx="4" fill="url(#sandstone)" />
          <rect x="140" y="128" width="120" height="100" fill="url(#sandstone)" />
          <rect x="140" y="128" width="120" height="10" fill="#fff7ed" />
          {/* Arches */}
          <path d="M168,228 L168,185 Q200,148 232,185 L232,228 Z" fill="#5c2114" />
          <path d="M84,228 L84,192 Q105,172 126,192 L126,228 Z" fill="#6e2919" />
          <path d="M274,228 L274,192 Q295,172 316,192 L316,228 Z" fill="#6e2919" />
          {/* Central marble dome */}
          <path d="M150,128 C150,76 184,64 200,52 C216,64 250,76 250,128 Z" fill="url(#marble)" />
          <line x1="200" y1="36" x2="200" y2="54" stroke="#b45309" strokeWidth="3" />
          <circle cx="200" cy="40" r="4" fill="url(#goldGrad)" />
          {/* Side Chhatris */}
          <rect x="86" y="138" width="38" height="22" fill="#e2e8f0" />
          <path d="M82,138 Q105,104 128,138 Z" fill="url(#marble)" />
          <rect x="276" y="138" width="38" height="22" fill="#e2e8f0" />
          <path d="M272,138 Q295,104 318,138 Z" fill="url(#marble)" />
          {/* Minarets */}
          <rect x="44" y="110" width="16" height="122" fill="#f1f5f9" />
          <path d="M40,110 Q52,88 64,110 Z" fill="url(#marble)" />
          <rect x="340" y="110" width="16" height="122" fill="#f1f5f9" />
          <path d="M336,110 Q348,88 360,110 Z" fill="url(#marble)" />
        </g>
      )}

      {kind === 'world-war-1' && (
        <g filter="url(#softShadow)">
          <rect x="0" y="0" width="400" height="300" fill="#dbe5ec" />
          {/* Ground diorama slab */}
          <polygon points="36,225 200,175 364,225 200,275" fill="#9c8b73" />
          <polygon points="36,225 200,275 200,288 36,238" fill="#7c6c56" />
          <polygon points="364,225 200,275 200,288 364,238" fill="#5e5140" />
          {/* Sandbag trench wall */}
          <path d="M60,218 Q160,190 325,212" fill="none" stroke="#c8b698" strokeWidth="18" strokeLinecap="round" />
          <path d="M60,206 Q160,178 325,200" fill="none" stroke="#b39f81" strokeWidth="12" strokeLinecap="round" strokeDasharray="24 6" />
          {/* Historic Mark-style tank model */}
          <polygon points="122,190 155,148 258,148 282,190 264,212 140,212" fill="#64748b" />
          <polygon points="155,148 258,148 242,132 172,132" fill="#7c8ea3" />
          <rect x="195" y="122" width="46" height="16" rx="3" fill="#475569" />
          <rect x="236" y="126" width="52" height="7" rx="2" fill="#334155" />
          <circle cx="158" cy="192" r="14" fill="#334155" />
          <circle cx="195" cy="192" r="14" fill="#334155" />
          <circle cx="232" cy="192" r="14" fill="#334155" />
          <circle cx="262" cy="192" r="11" fill="#334155" />
          {/* Historic timeline plaque */}
          <rect x="148" y="42" width="104" height="44" rx="10" fill="#ffffff" opacity="0.92" />
          <text x="200" y="64" textAnchor="middle" fill="#1e293b" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="14">
            1914 – 1918
          </text>
          <text x="200" y="79" textAnchor="middle" fill="#64748b" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.5" fontWeight="600">
            GLOBAL CONFLICT
          </text>
        </g>
      )}

      {kind === 'world-war-2' && (
        <g filter="url(#softShadow)">
          <circle cx="200" cy="148" r="88" fill="#38bdf8" />
          <path d="M148,108 Q182,82 214,98 Q228,125 204,142 Q178,136 168,162 Q144,158 148,108 Z" fill="#4ade80" />
          <path d="M222,135 Q255,126 270,152 Q265,192 232,198 Q220,170 222,135 Z" fill="#22c55e" />
          <path d="M150,188 Q174,182 184,212 Q165,228 148,212 Z" fill="#16a34a" />
          {/* Meridian & latitude lines */}
          <ellipse cx="200" cy="148" rx="88" ry="32" fill="none" stroke="#e0f2fe" strokeWidth="1.5" opacity="0.7" />
          <ellipse cx="200" cy="148" rx="44" ry="88" fill="none" stroke="#e0f2fe" strokeWidth="1.5" opacity="0.7" />
          <line x1="200" y1="60" x2="200" y2="236" stroke="#e0f2fe" strokeWidth="1.5" opacity="0.7" />
          {/* Olive wreath framing peace & UN */}
          <path d="M98,176 C84,132 104,84 140,66" fill="none" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
          <path d="M302,176 C316,132 296,84 260,66" fill="none" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
          {/* Globe stand */}
          <path d="M150,242 L250,242 L236,264 L164,264 Z" fill="url(#goldGrad)" />
          <rect x="190" y="226" width="20" height="20" fill="#b45309" />
          <rect x="138" y="264" width="124" height="14" rx="4" fill="#334155" />
          <text x="200" y="274" textAnchor="middle" fill="#f8fafc" fontFamily="Outfit, sans-serif" fontSize="8.5" fontWeight="700" letterSpacing="1.2">
            1939 – 1945 · UN FOUNDED
          </text>
        </g>
      )}

      {kind === 'french-revolution' && (
        <g filter="url(#softShadow)">
          {/* Plinth */}
          <polygon points="44,238 356,238 338,274 62,274" fill="#cbd5e1" />
          {/* Bastille fortress tower */}
          <rect x="86" y="102" width="104" height="136" rx="4" fill="#b6bec9" />
          <rect x="86" y="102" width="26" height="136" fill="#94a3b8" />
          <rect x="80" y="88" width="116" height="18" rx="2" fill="#64748b" />
          {/* Battlements */}
          <rect x="80" y="76" width="18" height="14" fill="#64748b" />
          <rect x="108" y="76" width="18" height="14" fill="#64748b" />
          <rect x="136" y="76" width="18" height="14" fill="#64748b" />
          <rect x="164" y="76" width="18" height="14" fill="#64748b" />
          <path d="M124,238 L124,186 Q138,168 152,186 L152,238 Z" fill="#334155" />
          {/* French Tricolor Flag */}
          <rect x="218" y="54" width="5" height="186" fill="#475569" />
          <rect x="223" y="60" width="38" height="72" fill="#2563eb" />
          <rect x="261" y="60" width="38" height="72" fill="#ffffff" />
          <rect x="299" y="60" width="38" height="72" fill="#dc2626" />
          {/* Declaration scroll */}
          <rect x="234" y="156" width="96" height="72" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <line x1="250" y1="176" x2="314" y2="176" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
          <line x1="250" y1="191" x2="310" y2="191" stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="250" y1="205" x2="300" y2="205" stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" />
          <text x="200" y="261" textAnchor="middle" fill="#1e293b" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="11.5" letterSpacing="0.8">
            LIBERTY · EQUALITY · FRATERNITY
          </text>
        </g>
      )}

      {kind === 'world-history-civilizations' && (
        <g filter="url(#softShadow)">
          <polygon points="34,234 200,192 366,234 200,278" fill="url(#plinthTop)" />
          <polygon points="34,234 200,278 200,288 34,244" fill="#cbd5e1" />
          <polygon points="366,234 200,278 200,288 366,244" fill="url(#plinthSide)" />
          {/* Egyptian Pyramid */}
          <polygon points="56,226 124,108 168,226" fill="#f5c97a" />
          <polygon points="124,108 168,226 196,216" fill="#d0933b" />
          {/* Mesopotamian Ziggurat */}
          <rect x="190" y="198" width="94" height="28" fill="#c97a49" />
          <rect x="202" y="172" width="70" height="26" fill="#de9560" />
          <rect x="216" y="148" width="42" height="24" fill="#f0b681" />
          <rect x="228" y="128" width="18" height="20" fill="#a55b2f" />
          {/* Greek Classical Column Pavilion */}
          <polygon points="274,142 320,114 366,142" fill="#e2e8f0" />
          <rect x="278" y="142" width="84" height="10" fill="#f8fafc" />
          <rect x="286" y="152" width="11" height="72" fill="#ffffff" />
          <rect x="314" y="152" width="11" height="72" fill="#f1f5f9" />
          <rect x="342" y="152" width="11" height="72" fill="#e2e8f0" />
          <rect x="276" y="222" width="88" height="10" fill="#cbd5e1" />
        </g>
      )}

      {kind === 'human-body-systems' && (
        <g filter="url(#softShadow)">
          {/* Anatomical silhouette torso */}
          <path d="M168,44 C168,22 232,22 232,44 L232,76 C268,84 294,108 294,146 L282,256 C280,270 268,278 254,278 L146,278 C132,278 120,270 118,256 L106,146 C106,108 132,84 168,76 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="3" />
          {/* Lungs */}
          <path d="M188,108 C154,104 134,132 138,176 C140,192 172,190 188,174 Z" fill="#fda4af" stroke="#e11d48" strokeWidth="2" />
          <path d="M212,108 C246,104 266,132 262,176 C260,192 228,190 212,174 Z" fill="#fb7185" stroke="#e11d48" strokeWidth="2" />
          {/* Trachea */}
          <rect x="194" y="72" width="12" height="44" rx="4" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
          {/* Heart */}
          <path d="M202,148 C194,136 178,142 182,158 C186,170 202,182 202,182 C202,182 220,170 222,156 C224,140 208,136 202,148 Z" fill="#dc2626" />
          {/* Digestive coils */}
          <rect x="166" y="198" width="68" height="48" rx="22" fill="#fdba74" stroke="#c2410c" strokeWidth="2.5" />
          <path d="M178,214 C194,204 206,226 222,216" fill="none" stroke="#ea580c" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M178,232 C196,222 208,242 222,232" fill="none" stroke="#ea580c" strokeWidth="3.5" strokeLinecap="round" />
          {/* Kidneys */}
          <ellipse cx="152" cy="212" rx="11" ry="18" fill="#7c2d12" />
          <ellipse cx="248" cy="212" rx="11" ry="18" fill="#7c2d12" />
          {/* Blood vessel accents */}
          <line x1="200" y1="74" x2="200" y2="262" stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="4 4" opacity="0.65" />
        </g>
      )}

      {kind === 'atoms-and-molecules' && (
        <g filter="url(#softShadow)">
          {/* Concentric 3D electron orbitals */}
          <ellipse cx="200" cy="150" rx="132" ry="48" fill="none" stroke="#4f46e5" strokeWidth="3" transform="rotate(-24 200 150)" />
          <ellipse cx="200" cy="150" rx="132" ry="48" fill="none" stroke="#0284c7" strokeWidth="3" transform="rotate(24 200 150)" />
          <ellipse cx="200" cy="150" rx="132" ry="48" fill="none" stroke="#7c3aed" strokeWidth="3" transform="rotate(90 200 150)" />
          {/* Glowing nucleus cluster */}
          <circle cx="200" cy="150" r="38" fill="url(#nucleusGlow)" opacity="0.3" />
          <circle cx="192" cy="144" r="13" fill="#ef4444" />
          <circle cx="209" cy="144" r="13" fill="#3b82f6" />
          <circle cx="200" cy="158" r="13" fill="#ef4444" />
          <circle cx="190" cy="160" r="11" fill="#3b82f6" />
          <circle cx="212" cy="160" r="11" fill="#f97316" />
          {/* Electrons */}
          <circle cx="94" cy="196" r="10" fill="#0ea5e9" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="308" cy="105" r="10" fill="#0ea5e9" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="110" cy="102" r="10" fill="#6366f1" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="292" cy="198" r="10" fill="#6366f1" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="200" cy="20" r="9" fill="#8b5cf6" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="200" cy="280" r="9" fill="#8b5cf6" stroke="#ffffff" strokeWidth="2.5" />
        </g>
      )}

      {kind === 'solar-system-gallery' && (
        <g>
          <rect width="400" height="300" fill="#1e294b" />
          {/* Subtle static starfield */}
          <circle cx="48" cy="44" r="1.8" fill="#e0f2fe" />
          <circle cx="118" cy="28" r="1.2" fill="#e0f2fe" />
          <circle cx="315" cy="36" r="1.6" fill="#fef3c7" />
          <circle cx="364" cy="78" r="1.2" fill="#e0f2fe" />
          <circle cx="348" cy="245" r="1.8" fill="#e0f2fe" />
          <circle cx="52" cy="252" r="1.4" fill="#fef3c7" />
          {/* Elliptical orbits */}
          <ellipse cx="200" cy="154" rx="58" ry="20" fill="none" stroke="#64748b" strokeWidth="1" opacity="0.6" />
          <ellipse cx="200" cy="154" rx="95" ry="34" fill="none" stroke="#64748b" strokeWidth="1" opacity="0.6" />
          <ellipse cx="200" cy="154" rx="132" ry="48" fill="none" stroke="#64748b" strokeWidth="1" opacity="0.6" />
          <ellipse cx="200" cy="154" rx="170" ry="64" fill="none" stroke="#64748b" strokeWidth="1" opacity="0.55" />
          {/* Sun */}
          <circle cx="200" cy="154" r="46" fill="url(#sunGlow)" />
          <circle cx="200" cy="154" r="28" fill="#facc15" />
          {/* Mercury, Venus, Earth, Mars */}
          <circle cx="144" cy="160" r="6" fill="#cbd5e1" />
          <circle cx="282" cy="138" r="8" fill="#fdba74" />
          <circle cx="105" cy="150" r="10.5" fill="#2563eb" />
          <circle cx="102" cy="148" r="4.5" fill="#22c55e" />
          <circle cx="318" cy="176" r="8.5" fill="#dc2626" />
          {/* Jupiter */}
          <circle cx="52" cy="186" r="20" fill="#d97706" />
          <rect x="33" y="182" width="38" height="4" rx="2" fill="#fde68a" opacity="0.7" />
          {/* Saturn with rings */}
          <ellipse cx="348" cy="112" rx="34" ry="9" fill="none" stroke="#fde68a" strokeWidth="4" transform="rotate(-18 348 112)" />
          <circle cx="348" cy="112" r="16" fill="#eab308" />
          <path d="M316,120 Q348,132 380,104" fill="none" stroke="#fde68a" strokeWidth="3.5" />
          {/* Uranus / Neptune */}
          <circle cx="136" cy="94" r="11" fill="#67e8f9" />
          <circle cx="272" cy="212" r="11" fill="#3b82f6" />
        </g>
      )}

      {kind === 'electric-circuits-gallery' && (
        <g filter="url(#softShadow)">
          {/* Wooden lab board */}
          <rect x="34" y="42" width="332" height="218" rx="18" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="4" />
          {/* Circuit wire loop */}
          <rect x="78" y="84" width="244" height="132" rx="16" fill="none" stroke="#2563eb" strokeWidth="6" />
          {/* Battery */}
          <rect x="52" y="122" width="52" height="58" rx="6" fill="#1e293b" />
          <rect x="66" y="112" width="24" height="12" rx="2" fill="#f59e0b" />
          <text x="78" y="148" textAnchor="middle" fill="#fde047" fontSize="14" fontWeight="700">+</text>
          <text x="78" y="170" textAnchor="middle" fill="#94a3b8" fontSize="14" fontWeight="700">−</text>
          {/* Glowing bulb */}
          <circle cx="200" cy="84" r="32" fill="#fef08a" opacity="0.65" />
          <circle cx="200" cy="82" r="22" fill="#fef9c3" stroke="#d97706" strokeWidth="2.5" />
          <rect x="190" y="102" width="20" height="14" rx="2" fill="#64748b" />
          {/* Resistor */}
          <path d="M294,126 L336,126 L336,174 L294,174 Z" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />
          <line x1="305" y1="126" x2="305" y2="174" stroke="#ef4444" strokeWidth="4" />
          <line x1="316" y1="126" x2="316" y2="174" stroke="#1d4ed8" strokeWidth="4" />
          <line x1="327" y1="126" x2="327" y2="174" stroke="#f59e0b" strokeWidth="4" />
          {/* Switch */}
          <circle cx="176" cy="216" r="6" fill="#1e293b" />
          <circle cx="224" cy="216" r="6" fill="#1e293b" />
          <line x1="176" y1="216" x2="220" y2="196" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
          <text x="200" y="244" textAnchor="middle" fill="#334155" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fontSize="12">
            V = I × R
          </text>
        </g>
      )}

      {kind === 'plant-animal-cells' && (
        <g filter="url(#softShadow)">
          {/* Plant Cell (left, rectangular green wall) */}
          <rect x="30" y="54" width="160" height="192" rx="20" fill="#16a34a" />
          <rect x="40" y="64" width="140" height="172" rx="14" fill="#dcfce7" />
          {/* Large central vacuole */}
          <rect x="58" y="128" width="104" height="90" rx="28" fill="#7dd3fc" stroke="#0284c7" strokeWidth="2" />
          {/* Nucleus */}
          <circle cx="96" cy="96" r="22" fill="#7c3aed" />
          <circle cx="96" cy="96" r="8" fill="#ddd6fe" />
          {/* Chloroplasts */}
          <ellipse cx="146" cy="88" rx="14" ry="8" fill="#15803d" />
          <ellipse cx="152" cy="112" rx="12" ry="7" fill="#15803d" />
          <ellipse cx="62" cy="108" rx="11" ry="6" fill="#15803d" />
          {/* Plant label */}
          <text x="110" y="272" textAnchor="middle" fill="#14532d" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="13">
            Plant Cell
          </text>

          {/* Animal Cell (right, rounded pink/lavender) */}
          <ellipse cx="294" cy="150" rx="78" ry="86" fill="#ec4899" />
          <ellipse cx="294" cy="150" rx="70" ry="78" fill="#fce7f3" />
          {/* Central nucleus */}
          <circle cx="294" cy="144" r="24" fill="#6366f1" />
          <circle cx="294" cy="144" r="9" fill="#c7d2fe" />
          {/* Mitochondria */}
          <ellipse cx="258" cy="192" rx="16" ry="8" fill="#f97316" transform="rotate(-24 258 192)" />
          <ellipse cx="328" cy="184" rx="16" ry="8" fill="#f97316" transform="rotate(28 328 184)" />
          <ellipse cx="326" cy="106" rx="14" ry="7" fill="#f97316" transform="rotate(-18 326 106)" />
          {/* Small vacuoles */}
          <circle cx="254" cy="116" r="9" fill="#7dd3fc" stroke="#0284c7" strokeWidth="1.5" />
          <circle cx="300" cy="204" r="7" fill="#7dd3fc" stroke="#0284c7" strokeWidth="1.5" />
          <text x="294" y="272" textAnchor="middle" fill="#831843" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="13">
            Animal Cell
          </text>
        </g>
      )}

      {kind === 'light-and-optics' && (
        <g filter="url(#softShadow)">
          <rect width="400" height="300" fill="#1e294b" />
          {/* Incoming white beam */}
          <polygon points="10,168 152,148 156,162 10,180" fill="#ffffff" />
          {/* Disperse rainbow fan */}
          <polygon points="242,142 396,86 396,104 244,148" fill="#ef4444" />
          <polygon points="244,148 396,104 396,122 246,154" fill="#f97316" />
          <polygon points="246,154 396,122 396,140 248,160" fill="#facc15" />
          <polygon points="248,160 396,140 396,158 250,166" fill="#22c55e" />
          <polygon points="250,166 396,158 396,176 252,172" fill="#3b82f6" />
          <polygon points="252,172 396,176 396,196 254,178" fill="#6366f1" />
          <polygon points="254,178 396,196 396,216 256,184" fill="#9333ea" />
          {/* Glass Prism */}
          <polygon points="200,56 124,228 276,228" fill="#e0f2fe" fillOpacity="0.62" stroke="#ffffff" strokeWidth="3" />
          <polygon points="200,56 276,228 232,228" fill="#bae6fd" fillOpacity="0.4" />
          <text x="200" y="264" textAnchor="middle" fill="#e0f2fe" fontFamily="Outfit, sans-serif" fontSize="13" fontWeight="700" letterSpacing="1">
            DISPERSION · VIBGYOR
          </text>
        </g>
      )}

      {kind === 'magnetic-effects-current' && (
        <g filter="url(#softShadow)">
          {/* Magnetic field loops */}
          <ellipse cx="200" cy="148" rx="146" ry="96" fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="8 6" />
          <ellipse cx="200" cy="148" rx="126" ry="74" fill="none" stroke="#2563eb" strokeWidth="2.5" />
          {/* Iron core */}
          <rect x="86" y="132" width="228" height="32" rx="6" fill="#64748b" />
          <rect x="86" y="132" width="44" height="32" rx="6" fill="#ef4444" />
          <rect x="270" y="132" width="44" height="32" rx="6" fill="#2563eb" />
          <text x="108" y="153" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="15">
            N
          </text>
          <text x="292" y="153" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="15">
            S
          </text>
          {/* Copper Solenoid Coils */}
          {[142, 160, 178, 196, 214, 232, 250].map((x) => (
            <ellipse
              key={x}
              cx={x}
              cy="148"
              rx="8"
              ry="28"
              fill="none"
              stroke="url(#copperGrad)"
              strokeWidth="6"
            />
          ))}
          {/* Compass indicator */}
          <circle cx="200" cy="244" r="24" fill="#ffffff" stroke="#334155" strokeWidth="3" />
          <polygon points="184,244 200,236 200,252" fill="#ef4444" />
          <polygon points="216,244 200,236 200,252" fill="#2563eb" />
          <circle cx="200" cy="244" r="4" fill="#1e293b" />
        </g>
      )}

      {kind === 'civics-democracy' && (
        <g filter="url(#softShadow)">
          <polygon points="44,234 356,234 342,272 58,272" fill="#cbd5e1" />
          {/* Stepped marble podium */}
          <rect x="76" y="218" width="248" height="18" rx="3" fill="#e2e8f0" />
          <rect x="92" y="204" width="216" height="16" rx="3" fill="#f1f5f9" />
          {/* Classical columns */}
          {[112, 148, 184, 220, 256, 276].map((x) => (
            <rect key={x} x={x} y="126" width="12" height="78" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          ))}
          {/* Pediment & Dome */}
          <polygon points="88,126 200,72 312,126" fill="url(#marble)" />
          <path d="M150,96 C150,52 250,52 250,96 Z" fill="#6366f1" opacity="0.88" />
          <line x1="200" y1="40" x2="200" y2="62" stroke="#f59e0b" strokeWidth="3.5" />
          <circle cx="200" cy="39" r="5" fill="#fbbf24" />
          <text x="200" y="257" textAnchor="middle" fill="#1e293b" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="11.5" letterSpacing="0.8">
            CONSTITUTION · RIGHTS · DEMOCRACY
          </text>
        </g>
      )}

      {kind === 'economics-market' && (
        <g filter="url(#softShadow)">
          <polygon points="56,240 344,240 326,274 74,274" fill="#cbd5e1" />
          {/* Central golden balance pillar */}
          <rect x="192" y="88" width="16" height="148" rx="6" fill="url(#goldGrad)" />
          <rect x="150" y="226" width="100" height="16" rx="6" fill="#b45309" />
          <circle cx="200" cy="86" r="14" fill="url(#goldGrad)" />
          {/* Balance beam */}
          <rect x="88" y="80" width="224" height="10" rx="5" fill="#f59e0b" />
          {/* Left pan: coins (Supply / Value) */}
          <line x1="108" y1="90" x2="86" y2="164" stroke="#92400e" strokeWidth="2.5" />
          <line x1="108" y1="90" x2="132" y2="164" stroke="#92400e" strokeWidth="2.5" />
          <ellipse cx="109" cy="170" rx="40" ry="11" fill="url(#goldGrad)" />
          <circle cx="102" cy="156" r="10" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
          <circle cx="120" cy="154" r="10" fill="#fde047" stroke="#d97706" strokeWidth="2" />
          <circle cx="110" cy="142" r="10" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
          {/* Right pan: goods cube (Demand) */}
          <line x1="292" y1="90" x2="268" y2="164" stroke="#92400e" strokeWidth="2.5" />
          <line x1="292" y1="90" x2="314" y2="164" stroke="#92400e" strokeWidth="2.5" />
          <ellipse cx="291" cy="170" rx="40" ry="11" fill="url(#goldGrad)" />
          <rect x="272" y="132" width="38" height="32" rx="5" fill="#0d9488" />
          <rect x="282" y="132" width="18" height="32" fill="#5eead4" opacity="0.55" />
          <text x="200" y="261" textAnchor="middle" fill="#1e293b" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="11.5" letterSpacing="0.8">
            SUPPLY · DEMAND · EQUILIBRIUM
          </text>
        </g>
      )}

      {kind === 'heat-thermal' && (
        <g filter="url(#softShadow)">
          <rect x="40" y="42" width="320" height="218" rx="20" fill="#fff7ed" stroke="#fdba74" strokeWidth="3" />
          {/* Beaker on burner */}
          <rect x="116" y="136" width="104" height="84" rx="10" fill="#bae6fd" fillOpacity="0.85" stroke="#0284c7" strokeWidth="3" />
          <path d="M118,170 Q144,160 168,170 T218,170 L218,216 L118,216 Z" fill="#38bdf8" fillOpacity="0.85" />
          {/* Flames */}
          <path d="M142,240 Q150,218 158,240 Z" fill="#f97316" />
          <path d="M160,242 Q168,214 176,242 Z" fill="#ef4444" />
          <path d="M178,240 Q186,218 194,240 Z" fill="#f97316" />
          {/* Rising steam / convection arrows */}
          <path d="M146,124 Q138,108 148,94" fill="none" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
          <path d="M168,122 Q160,104 170,88" fill="none" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
          <path d="M190,124 Q182,108 192,94" fill="none" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
          {/* Thermometer */}
          <rect x="266" y="74" width="22" height="122" rx="11" fill="#ffffff" stroke="#475569" strokeWidth="3" />
          <rect x="273" y="114" width="8" height="82" rx="4" fill="#ef4444" />
          <circle cx="277" cy="204" r="18" fill="#ef4444" stroke="#ffffff" strokeWidth="3" />
          <text x="168" y="72" textAnchor="middle" fill="#9a3412" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fontSize="14">
            Q = m · c · ΔT
          </text>
          <text x="277" y="242" textAnchor="middle" fill="#7c2d12" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="11">
            TEMP (K)
          </text>
        </g>
      )}

      {kind === 'refraction-plane' && (
        <g filter="url(#softShadow)">
          <rect width="400" height="300" fill="#e0f2fe" />
          {/* Glass slab */}
          <rect x="66" y="112" width="268" height="82" rx="6" fill="#7dd3fc" fillOpacity="0.62" stroke="#0284c7" strokeWidth="3" />
          {/* Normal dashed line */}
          <line x1="176" y1="42" x2="176" y2="256" stroke="#334155" strokeWidth="2" strokeDasharray="6 5" />
          <line x1="224" y1="42" x2="224" y2="256" stroke="#334155" strokeWidth="2" strokeDasharray="6 5" />
          {/* Incident, refracted, emergent rays */}
          <line x1="78" y1="46" x2="176" y2="112" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="176" y1="112" x2="224" y2="194" stroke="#7c3aed" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="224" y1="194" x2="322" y2="260" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
          {/* Angle arcs */}
          <text x="150" y="92" fill="#991b1b" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="13">i</text>
          <text x="190" y="138" fill="#5b21b6" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="13">r</text>
          <text x="200" y="274" textAnchor="middle" fill="#0c4a6e" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fontSize="13">
            n₁ sin i = n₂ sin r
          </text>
          <text x="98" y="158" textAnchor="middle" fill="#0369a1" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="11">
            GLASS
          </text>
        </g>
      )}

      {kind === 'chemical-bonding' && (
        <g filter="url(#softShadow)">
          <rect x="28" y="42" width="160" height="214" rx="20" fill="#eff6ff" stroke="#93c5fd" strokeWidth="2.5" />
          <rect x="212" y="42" width="160" height="214" rx="20" fill="#f5f3ff" stroke="#c4b5fd" strokeWidth="2.5" />
          {/* Ionic Na+ Cl- */}
          <circle cx="80" cy="146" r="24" fill="#3b82f6" />
          <text x="80" y="151" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="13">Na⁺</text>
          <circle cx="138" cy="146" r="28" fill="#14b8a6" />
          <text x="138" y="151" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="13">Cl⁻</text>
          <path d="M88,112 Q110,92 128,110" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="4 3" />
          <circle cx="110" cy="98" r="5" fill="#f59e0b" />
          <text x="108" y="232" textAnchor="middle" fill="#1e3a8a" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="12">IONIC BOND</text>
          {/* Covalent shared pair */}
          <circle cx="268" cy="146" r="28" fill="none" stroke="#7c3aed" strokeWidth="3" />
          <circle cx="316" cy="146" r="28" fill="none" stroke="#ec4899" strokeWidth="3" />
          <circle cx="292" cy="138" r="5" fill="#4f46e5" />
          <circle cx="292" cy="154" r="5" fill="#db2777" />
          <text x="256" y="150" textAnchor="middle" fill="#4c1d95" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="13">H</text>
          <text x="328" y="150" textAnchor="middle" fill="#831843" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="13">H</text>
          <text x="292" y="232" textAnchor="middle" fill="#4c1d95" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="12">COVALENT BOND</text>
        </g>
      )}

      {kind === 'metallurgy-furnace' && (
        <g filter="url(#softShadow)">
          <rect width="400" height="300" fill="#fef3c7" />
          {/* Furnace silhouette */}
          <path d="M128,248 L142,102 L166,64 L234,64 L258,102 L272,248 Z" fill="#475569" stroke="#1e293b" strokeWidth="3" />
          <rect x="164" y="142" width="72" height="92" rx="12" fill="#ea580c" />
          <rect x="176" y="182" width="48" height="46" rx="8" fill="#facc15" />
          {/* Ore input conveyor */}
          <rect x="44" y="88" width="98" height="14" rx="4" fill="#64748b" />
          <circle cx="72" cy="78" r="9" fill="#78350f" />
          <circle cx="96" cy="76" r="10" fill="#92400e" />
          {/* Molten metal stream */}
          <path d="M236,214 L334,214 L334,238 L236,238 Z" fill="#fb923c" />
          <rect x="294" y="198" width="66" height="50" rx="8" fill="#334155" />
          <ellipse cx="327" cy="202" rx="28" ry="8" fill="#fde047" />
          <text x="200" y="276" textAnchor="middle" fill="#78350f" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="12" letterSpacing="0.8">
            ORE → SMELTING → PURE METAL
          </text>
        </g>
      )}

      {kind === 'natural-resources' && (
        <g filter="url(#softShadow)">
          <rect width="400" height="300" fill="#dcfce7" />
          <ellipse cx="200" cy="222" rx="158" ry="38" fill="#86efac" />
          {/* Wind turbine */}
          <rect x="108" y="86" width="8" height="128" rx="3" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
          <circle cx="112" cy="86" r="7" fill="#334155" />
          <polygon points="112,86 108,38 118,46" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
          <polygon points="112,86 154,108 144,116" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
          <polygon points="112,86 72,110 80,100" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
          {/* Solar panel */}
          <polygon points="168,184 252,184 272,226 148,226" fill="#1d4ed8" stroke="#e0f2fe" strokeWidth="3" />
          <line x1="210" y1="184" x2="210" y2="226" stroke="#93c5fd" strokeWidth="2" />
          <line x1="158" y1="205" x2="262" y2="205" stroke="#93c5fd" strokeWidth="2" />
          {/* Forest tree */}
          <rect x="308" y="168" width="14" height="46" rx="3" fill="#78350f" />
          <circle cx="315" cy="144" r="32" fill="#15803d" />
          <circle cx="295" cy="156" r="22" fill="#16a34a" />
          <circle cx="334" cy="156" r="22" fill="#22c55e" />
          {/* Sun */}
          <circle cx="212" cy="70" r="28" fill="#facc15" />
          <text x="200" y="274" textAnchor="middle" fill="#14532d" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="11.5" letterSpacing="0.8">
            SOLAR · WIND · FOREST · WATER
          </text>
        </g>
      )}

      {kind === 'special-industries' && (
        <g filter="url(#softShadow)">
          <polygon points="36,226 200,180 364,226 200,270" fill="#e2e8f0" />
          {/* Factory hall */}
          <rect x="68" y="140" width="136" height="82" rx="6" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
          <polygon points="68,140 102,114 102,140" fill="#94a3b8" />
          <polygon points="102,140 136,114 136,140" fill="#94a3b8" />
          <polygon points="136,140 170,114 170,140" fill="#94a3b8" />
          <rect x="86" y="162" width="22" height="22" rx="3" fill="#38bdf8" />
          <rect x="122" y="162" width="22" height="22" rx="3" fill="#38bdf8" />
          <rect x="158" y="162" width="22" height="22" rx="3" fill="#38bdf8" />
          {/* Smokestacks */}
          <rect x="216" y="88" width="22" height="134" rx="4" fill="#64748b" />
          <rect x="248" y="108" width="22" height="114" rx="4" fill="#475569" />
          {/* Modern tech hub tower */}
          <rect x="284" y="96" width="54" height="126" rx="8" fill="#6366f1" />
          <rect x="296" y="114" width="30" height="16" rx="3" fill="#e0e7ff" />
          <rect x="296" y="140" width="30" height="16" rx="3" fill="#e0e7ff" />
          <rect x="296" y="166" width="30" height="16" rx="3" fill="#e0e7ff" />
          <text x="200" y="256" textAnchor="middle" fill="#1e293b" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="11">
            AGRO · MINERAL · HIGH-TECH
          </text>
        </g>
      )}

      {kind === 'transport-network' && (
        <g filter="url(#softShadow)">
          <rect width="400" height="300" fill="#e0f2fe" />
          {/* Sky airplane */}
          <polygon points="150,72 250,72 282,84 250,92 150,92" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
          <polygon points="190,72 214,44 226,72" fill="#38bdf8" />
          {/* Railway bridge */}
          <rect x="28" y="146" width="344" height="16" rx="4" fill="#475569" />
          <rect x="64" y="130" width="128" height="20" rx="8" fill="#ef4444" />
          <rect x="204" y="130" width="128" height="20" rx="8" fill="#f59e0b" />
          {/* Sea cargo ship */}
          <rect x="0" y="206" width="400" height="94" fill="#38bdf8" />
          <polygon points="116,222 286,222 268,252 134,252" fill="#1e293b" />
          <rect x="148" y="198" width="36" height="24" rx="2" fill="#ef4444" />
          <rect x="188" y="198" width="36" height="24" rx="2" fill="#22c55e" />
          <rect x="228" y="198" width="28" height="24" rx="2" fill="#f59e0b" />
          <text x="200" y="280" textAnchor="middle" fill="#0c4a6e" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="11.5" letterSpacing="0.8">
            ROAD · RAIL · WATER · AIR
          </text>
        </g>
      )}

      {kind === 'india-resources-map' && (
        <g filter="url(#softShadow)">
          <rect width="400" height="300" fill="#e0f2fe" />
          {/* Stylized India peninsula */}
          <path d="M180,38 L224,42 L238,76 L278,94 L276,126 L246,138 L228,198 L200,248 L174,196 L154,142 L126,118 L142,84 L166,62 Z" fill="#86efac" stroke="#15803d" strokeWidth="3" />
          {/* Resource nodes */}
          <circle cx="192" cy="96" r="10" fill="#0284c7" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="232" cy="126" r="10" fill="#334155" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="174" cy="138" r="10" fill="#f59e0b" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="212" cy="168" r="10" fill="#ef4444" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="198" cy="212" r="10" fill="#16a34a" stroke="#ffffff" strokeWidth="2.5" />
          {/* Legend badge */}
          <rect x="26" y="246" width="348" height="36" rx="10" fill="#ffffff" fillOpacity="0.92" />
          <text x="200" y="268" textAnchor="middle" fill="#1e293b" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="11">
            WATER · COAL · SOLAR · IRON · FORESTS
          </text>
        </g>
      )}

      {kind === 'federal-system' && (
        <g filter="url(#softShadow)">
          {/* Three-tier pyramid / columns */}
          <rect x="110" y="54" width="180" height="54" rx="14" fill="#4f46e5" />
          <text x="200" y="86" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="14">UNION GOVT</text>
          <rect x="46" y="136" width="140" height="52" rx="14" fill="#0d9488" />
          <text x="116" y="167" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="13">STATE GOVT</text>
          <rect x="214" y="136" width="140" height="52" rx="14" fill="#0284c7" />
          <text x="284" y="167" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="13">LOCAL BODIES</text>
          <line x1="200" y1="108" x2="116" y2="136" stroke="#64748b" strokeWidth="3.5" />
          <line x1="200" y1="108" x2="284" y2="136" stroke="#64748b" strokeWidth="3.5" />
          <rect x="58" y="218" width="284" height="44" rx="12" fill="#f59e0b" />
          <text x="200" y="245" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="13">
            INDEPENDENT JUDICIARY
          </text>
        </g>
      )}

      {kind === 'consumer-awareness' && (
        <g filter="url(#softShadow)">
          {/* Shield of Consumer Rights */}
          <path d="M200,40 L282,72 L274,162 Q200,224 126,162 L118,72 Z" fill="#0d9488" stroke="#ffffff" strokeWidth="5" />
          <path d="M168,128 L192,152 L238,100" fill="none" stroke="#fef08a" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          {/* Quality badges */}
          <rect x="44" y="220" width="94" height="40" rx="10" fill="#2563eb" />
          <text x="91" y="245" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="13">ISI</text>
          <rect x="153" y="220" width="94" height="40" rx="10" fill="#16a34a" />
          <text x="200" y="245" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="12">AGMARK</text>
          <rect x="262" y="220" width="94" height="40" rx="10" fill="#d97706" />
          <text x="309" y="245" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="11">HALLMARK</text>
        </g>
      )}

      {kind === 'service-sector' && (
        <g filter="url(#softShadow)">
          <rect x="44" y="88" width="92" height="140" rx="14" fill="#3b82f6" />
          <text x="90" y="164" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="13">BANKING</text>
          <rect x="154" y="54" width="92" height="174" rx="14" fill="#7c3aed" />
          <text x="200" y="148" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="13">IT &</text>
          <text x="200" y="166" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="13">TELECOM</text>
          <rect x="264" y="106" width="92" height="122" rx="14" fill="#0d9488" />
          <text x="310" y="172" textAnchor="middle" fill="#ffffff" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="12">HEALTH</text>
          <text x="200" y="264" textAnchor="middle" fill="#1e293b" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="11.5" letterSpacing="0.8">
            TERTIARY SERVICE ECONOMY
          </text>
        </g>
      )}

      {kind === 'social-challenges' && (
        <g filter="url(#softShadow)">
          <rect x="38" y="42" width="324" height="218" rx="20" fill="#ffffff" fillOpacity="0.92" stroke="#cbd5e1" strokeWidth="2.5" />
          {/* Ascending bar chart + positive solution pillars */}
          <rect x="68" y="174" width="44" height="52" rx="8" fill="#60a5fa" />
          <rect x="128" y="140" width="44" height="86" rx="8" fill="#818cf8" />
          <rect x="188" y="108" width="44" height="118" rx="8" fill="#2dd4bf" />
          <rect x="248" y="76" width="44" height="150" rx="8" fill="#34d399" />
          <circle cx="318" cy="112" r="24" fill="#fbbf24" />
          <text x="200" y="248" textAnchor="middle" fill="#334155" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="11">
            EDUCATION · SKILLS · UNITY · PEACE
          </text>
        </g>
      )}
    </svg>
  );
}
