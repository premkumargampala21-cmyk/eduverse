export function TopicIllustration({ modelType }: { modelType: string }) {
  switch (modelType) {
    case 'cone':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <ellipse cx="60" cy="76" rx="32" ry="10" fill="#DBEAFE" />
          <path d="M60 12 L28 74 A32 10 0 0 0 92 74 Z" fill="url(#tCone)" />
          <ellipse cx="60" cy="74" rx="32" ry="10" fill="#60A5FA" fillOpacity="0.6" stroke="#2563EB" strokeWidth="1.5" />
          <line x1="60" y1="12" x2="60" y2="74" stroke="#F97316" strokeWidth="1.8" strokeDasharray="3 3" />
          <circle cx="60" cy="12" r="4" fill="#FBBF24" />
          <defs>
            <linearGradient id="tCone" x1="30" y1="12" x2="90" y2="76" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A78BFA" />
              <stop offset="1" stopColor="#6366F1" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'cylinder':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <ellipse cx="60" cy="76" rx="28" ry="9" fill="#DBEAFE" />
          <path d="M34 26 V72 A26 8.5 0 0 0 86 72 V26 Z" fill="#3B82F6" fillOpacity="0.88" />
          <ellipse cx="60" cy="72" rx="26" ry="8.5" fill="#14B8A6" />
          <ellipse cx="60" cy="26" rx="26" ry="8.5" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.4" />
          <line x1="60" y1="26" x2="86" y2="26" stroke="#FBBF24" strokeWidth="2.2" />
        </svg>
      );
    case 'sphere':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <defs>
            <radialGradient id="tSph" cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#E0E7FF" />
              <stop offset="60%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#4338CA" />
            </radialGradient>
          </defs>
          <ellipse cx="60" cy="79" rx="26" ry="6" fill="#DBEAFE" />
          <circle cx="60" cy="46" r="29" fill="url(#tSph)" />
          <ellipse cx="60" cy="46" rx="29" ry="9" fill="none" stroke="#FBBF24" strokeWidth="2" />
          <circle cx="60" cy="46" r="3" fill="#FB923C" />
        </svg>
      );
    case 'cube':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <polygon points="60,16 92,32 60,48 28,32" fill="#C4B5FD" stroke="#5B21B6" strokeWidth="1.2" />
          <polygon points="28,32 60,48 60,80 28,64" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="1.2" />
          <polygon points="92,32 60,48 60,80 92,64" fill="#6D28D9" stroke="#5B21B6" strokeWidth="1.2" />
          <circle cx="60" cy="16" r="3" fill="#FBBF24" />
          <circle cx="60" cy="48" r="3" fill="#FBBF24" />
        </svg>
      );
    case 'cuboid':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <polygon points="20,42 74,42 98,26 44,26" fill="#99F6E4" stroke="#0F766E" strokeWidth="1.2" />
          <rect x="20" y="42" width="54" height="32" fill="#14B8A6" stroke="#0F766E" strokeWidth="1.2" />
          <polygon points="74,42 98,26 98,58 74,74" fill="#0D9488" stroke="#0F766E" strokeWidth="1.2" />
        </svg>
      );
    case 'triangle':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <polygon points="60,16 26,76 94,76" fill="#FB923C" stroke="#C2410C" strokeWidth="1.8" />
          <line x1="60" y1="16" x2="60" y2="76" stroke="#0F766E" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="60" cy="16" r="3.5" fill="#FBBF24" />
          <circle cx="26" cy="76" r="3.5" fill="#2563EB" />
          <circle cx="94" cy="76" r="3.5" fill="#2563EB" />
        </svg>
      );
    case 'rectangle':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <rect x="24" y="24" width="76" height="50" rx="5" fill="#1D4ED8" fillOpacity="0.22" />
          <rect x="18" y="20" width="76" height="50" rx="5" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="1.8" />
          <line x1="18" y1="70" x2="94" y2="20" stroke="#F97316" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
      );
    case 'square':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <rect x="36" y="24" width="52" height="52" rx="5" fill="#5B21B6" fillOpacity="0.22" />
          <rect x="32" y="18" width="52" height="52" rx="5" fill="#A78BFA" stroke="#5B21B6" strokeWidth="1.8" />
          <line x1="32" y1="18" x2="84" y2="70" stroke="#FBBF24" strokeWidth="1.8" />
          <line x1="84" y1="18" x2="32" y2="70" stroke="#F97316" strokeWidth="1.8" />
        </svg>
      );
    case 'circle':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <circle cx="62" cy="50" r="30" fill="#0F766E" fillOpacity="0.18" />
          <circle cx="58" cy="46" r="29" fill="#5EEAD4" stroke="#0F766E" strokeWidth="2.2" />
          <line x1="58" y1="46" x2="87" y2="46" stroke="#D97706" strokeWidth="2.6" />
          <circle cx="58" cy="46" r="4" fill="#EA580C" />
        </svg>
      );
    case 'pyramid':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <polygon points="60,12 24,68 68,82" fill="#FBBF24" stroke="#92400E" strokeWidth="1.2" />
          <polygon points="60,12 68,82 98,64" fill="#F59E0B" stroke="#92400E" strokeWidth="1.2" />
          <circle cx="60" cy="12" r="4" fill="#7C3AED" />
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <polygon points="38,20 18,74 58,74" fill="#A78BFA" stroke="#4C1D95" strokeWidth="1.4" />
          <polygon points="38,20 82,20 102,74 58,74" fill="#7DD3FC" fillOpacity="0.88" stroke="#0369A1" strokeWidth="1.4" />
        </svg>
      );
    case 'human-heart':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <path d="M52 24 C52 14 70 14 70 28" fill="none" stroke="#DC2626" strokeWidth="8" strokeLinecap="round" />
          <rect x="40" y="16" width="8" height="22" rx="4" fill="#2563EB" />
          <circle cx="48" cy="46" r="18" fill="#3B82F6" />
          <circle cx="70" cy="46" r="19" fill="#EF4444" />
          <path d="M35 54 Q58 88 84 54 Z" fill="#E11D48" />
        </svg>
      );
    case 'human-digestive-system':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <line x1="58" y1="12" x2="58" y2="34" stroke="#FB7185" strokeWidth="7" strokeLinecap="round" />
          <path d="M56 32 Q80 34 74 52 Q66 60 52 54" fill="none" stroke="#F97316" strokeWidth="12" strokeLinecap="round" />
          <rect x="34" y="54" width="52" height="26" rx="10" fill="none" stroke="#8B5CF6" strokeWidth="7" />
          <path d="M44 64 Q60 72 76 64" fill="none" stroke="#FBBF24" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );
    case 'plant-cell':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <polygon points="60,10 96,28 96,68 60,86 24,68 24,28" fill="#BBF7D0" stroke="#15803D" strokeWidth="5" />
          <ellipse cx="48" cy="52" rx="18" ry="14" fill="#7DD3FC" stroke="#0284C7" strokeWidth="1.5" />
          <circle cx="76" cy="42" r="11" fill="#7C3AED" />
          <ellipse cx="42" cy="30" rx="8" ry="4.5" fill="#16A34A" />
          <ellipse cx="74" cy="68" rx="8" ry="4.5" fill="#16A34A" />
        </svg>
      );
    case 'animal-cell':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <circle cx="60" cy="48" r="34" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="4" />
          <circle cx="58" cy="46" r="13" fill="#7C3AED" />
          <circle cx="58" cy="46" r="5" fill="#4C1D95" />
          <ellipse cx="80" cy="58" rx="8" ry="4" transform="rotate(-25 80 58)" fill="#F97316" />
          <ellipse cx="38" cy="62" rx="7" ry="4" transform="rotate(25 38 62)" fill="#F97316" />
          <circle cx="42" cy="30" r="4" fill="#FBBF24" />
        </svg>
      );
    case 'human-respiratory-system':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <line x1="60" y1="12" x2="60" y2="38" stroke="#60A5FA" strokeWidth="8" strokeLinecap="round" />
          <ellipse cx="40" cy="56" rx="18" ry="26" fill="#FDA4AF" stroke="#E11D48" strokeWidth="1.5" />
          <ellipse cx="80" cy="56" rx="18" ry="26" fill="#FDA4AF" stroke="#E11D48" strokeWidth="1.5" />
          <path d="M26 84 Q60 72 94 84" fill="none" stroke="#7C3AED" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'solar-system':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <ellipse cx="60" cy="48" rx="46" ry="18" fill="none" stroke="#93C5FD" strokeWidth="1.5" />
          <ellipse cx="60" cy="48" rx="30" ry="11" fill="none" stroke="#C4B5FD" strokeWidth="1.5" />
          <circle cx="60" cy="48" r="14" fill="#FBBF24" />
          <circle cx="88" cy="43" r="6" fill="#3B82F6" />
          <circle cx="24" cy="54" r="5" fill="#F97316" />
          <circle cx="101" cy="56" r="7" fill="#D97706" />
          <ellipse cx="101" cy="56" rx="12" ry="3.5" fill="none" stroke="#FDE68A" strokeWidth="2" />
        </svg>
      );
    case 'atom':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <ellipse cx="60" cy="48" rx="42" ry="14" fill="none" stroke="#0FA3A3" strokeWidth="2.2" />
          <ellipse cx="60" cy="48" rx="42" ry="14" transform="rotate(60 60 48)" fill="none" stroke="#7C5CFF" strokeWidth="2.2" />
          <ellipse cx="60" cy="48" rx="42" ry="14" transform="rotate(-60 60 48)" fill="none" stroke="#2F7DF6" strokeWidth="2.2" />
          <circle cx="60" cy="48" r="9" fill="#EE6F57" />
          <circle cx="102" cy="48" r="4.5" fill="#FBBF24" />
        </svg>
      );
    case 'electric-circuit':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <rect x="24" y="24" width="72" height="50" rx="8" fill="none" stroke="#EA580C" strokeWidth="3.5" />
          <rect x="16" y="42" width="16" height="16" rx="3" fill="#2563EB" />
          <circle cx="96" cy="48" r="12" fill="#FDE047" stroke="#D97706" strokeWidth="2" />
          <circle cx="60" cy="24" r="4" fill="#0FA3A3" />
          <circle cx="60" cy="74" r="4" fill="#0FA3A3" />
        </svg>
      );
    case 'magnetism':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <path d="M26 48 C26 12, 94 12, 94 48" fill="none" stroke="#8B5CF6" strokeWidth="2.2" strokeDasharray="4 3" />
          <path d="M26 48 C26 84, 94 84, 94 48" fill="none" stroke="#8B5CF6" strokeWidth="2.2" strokeDasharray="4 3" />
          <rect x="26" y="38" width="34" height="20" rx="3" fill="#EF4444" />
          <rect x="60" y="38" width="34" height="20" rx="3" fill="#2563EB" />
          <text x="39" y="52" fontSize="11" fontWeight="700" fill="#fff">N</text>
          <text x="73" y="52" fontSize="11" fontWeight="700" fill="#fff">S</text>
        </svg>
      );
    case 'light-reflection':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <rect x="20" y="70" width="80" height="8" rx="4" fill="#64748B" />
          <line x1="60" y1="16" x2="60" y2="70" stroke="#7C3AED" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="22" y1="22" x2="60" y2="70" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="60" y1="70" x2="98" y2="22" stroke="#0D9488" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M46 70 A14 14 0 0 1 74 70" fill="none" stroke="#F59E0B" strokeWidth="2" />
        </svg>
      );
    case 'geography':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <circle cx="60" cy="46" r="29" fill="#38BDF8" />
          <ellipse cx="52" cy="38" rx="11" ry="8" fill="#4ADE80" />
          <ellipse cx="72" cy="56" rx="9" ry="12" fill="#4ADE80" />
          <path d="M32 76 Q60 88 88 76" fill="none" stroke="#CA8A04" strokeWidth="3.5" />
          <line x1="48" y1="12" x2="72" y2="80" stroke="#EA580C" strokeWidth="1.8" strokeDasharray="3 3" />
        </svg>
      );
    case 'history':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <ellipse cx="60" cy="76" rx="42" ry="8" fill="#FDE68A" />
          <polygon points="52,18 20,74 72,74" fill="#F59E0B" />
          <polygon points="82,36 60,74 102,74" fill="#D97706" />
          <rect x="18" y="34" width="6" height="40" fill="#7C3AED" />
        </svg>
      );
    case 'civics':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <path d="M36 42 A24 22 0 0 1 84 42 Z" fill="#3B82F6" />
          <rect x="28" y="42" width="64" height="8" rx="2" fill="#7C3AED" />
          <rect x="34" y="50" width="8" height="24" fill="#CBD5E1" />
          <rect x="56" y="50" width="8" height="24" fill="#CBD5E1" />
          <rect x="78" y="50" width="8" height="24" fill="#CBD5E1" />
          <rect x="22" y="72" width="76" height="8" rx="3" fill="#64748B" />
        </svg>
      );
    case 'economics':
    default:
      return (
        <svg viewBox="0 0 120 96" className="w-full h-24">
          <line x1="60" y1="24" x2="60" y2="78" stroke="#475569" strokeWidth="4" />
          <rect x="40" y="74" width="40" height="8" rx="4" fill="#94A3B8" />
          <line x1="22" y1="30" x2="98" y2="30" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="30" cy="54" r="10" fill="#FBBF24" />
          <rect x="80" y="44" width="20" height="20" rx="4" fill="#7C3AED" />
        </svg>
      );
  }
}
