// Custom SVG Icons to replace lucide-react

interface BottomNavigationProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
  mode: 'elderly' | 'family';
}

// Lucide-react replacement icons
const HomeIconLucide = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" fill="currentColor"/>
    <polyline points="9,22 9,12 15,12 15,22" stroke="white" strokeWidth="2" fill="none"/>
  </svg>
);

const SettingsIconLucide = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <circle cx="12" cy="12" r="3" fill="white"/>
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" fill="currentColor"/>
  </svg>
);

const HelpCircleIconLucide = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <circle cx="12" cy="12" r="10" fill="currentColor"/>
    <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <circle cx="12" cy="17" r="1" fill="white"/>
  </svg>
);

// Custom friendly icons for elderly mode
const HomeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className}>
    {/* Simple house */}
    <path 
      d="M32 12 L12 28 L12 52 L24 52 L24 36 L40 36 L40 52 L52 52 L52 28 L32 12 Z" 
      fill="currentColor"
    />
    {/* Door */}
    <rect x="28" y="42" width="8" height="10" fill="white" rx="2"/>
    {/* Window */}
    <rect x="20" y="32" width="6" height="6" fill="white" rx="1"/>
    <rect x="38" y="32" width="6" height="6" fill="white" rx="1"/>
    {/* Roof detail */}
    <path d="M32 12 L28 16 L36 16 Z" fill="white" opacity="0.7"/>
  </svg>
);

const SettingsIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className}>
    {/* Gear wheel */}
    <circle cx="32" cy="32" r="12" fill="currentColor"/>
    <circle cx="32" cy="32" r="6" fill="white"/>
    
    {/* Gear teeth */}
    <rect x="30" y="8" width="4" height="8" fill="currentColor" rx="2"/>
    <rect x="30" y="48" width="4" height="8" fill="currentColor" rx="2"/>
    <rect x="8" y="30" width="8" height="4" fill="currentColor" rx="2"/>
    <rect x="48" y="30" width="8" height="4" fill="currentColor" rx="2"/>
    
    <rect x="20.5" y="15.5" width="4" height="8" fill="currentColor" rx="2" transform="rotate(45 22.5 19.5)"/>
    <rect x="39.5" y="15.5" width="4" height="8" fill="currentColor" rx="2" transform="rotate(-45 41.5 19.5)"/>
    <rect x="20.5" y="40.5" width="4" height="8" fill="currentColor" rx="2" transform="rotate(-45 22.5 44.5)"/>
    <rect x="39.5" y="40.5" width="4" height="8" fill="currentColor" rx="2" transform="rotate(45 41.5 44.5)"/>
  </svg>
);

const HelpIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className}>
    {/* Question mark in circle */}
    <circle cx="32" cy="32" r="26" fill="currentColor"/>
    
    {/* Question mark */}
    <path 
      d="M24 24 Q24 16 32 16 Q40 16 40 24 Q40 28 36 30 L32 32 L32 36" 
      stroke="white" 
      strokeWidth="4" 
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="32" cy="44" r="3" fill="white"/>
    
    {/* Helper dots */}
    <circle cx="48" cy="20" r="2" fill="white" opacity="0.6"/>
    <circle cx="16" cy="20" r="2" fill="white" opacity="0.6"/>
    <circle cx="48" cy="44" r="2" fill="white" opacity="0.6"/>
  </svg>
);

export function BottomNavigation({ currentScreen, onNavigate, mode }: BottomNavigationProps) {
  const isElderly = mode === 'elderly';
  
  const buttonSize = isElderly ? 'w-16 h-16' : 'w-12 h-12';
  const iconSize = isElderly ? 'w-8 h-8' : 'w-6 h-6';
  const textSize = isElderly ? 'text-xl' : 'text-base';
  const padding = isElderly ? 'p-6' : 'p-4';
  const emojiSize = isElderly ? 'text-2xl' : 'text-lg';

  return (
    <div className={`fixed bottom-0 left-0 right-0 bg-white border-t-2 border-[#e0e0e0] shadow-lg z-50 ${padding}`}>
      <div className="max-w-md mx-auto flex justify-around">
        <button 
          onClick={() => onNavigate('home')}
          className="flex flex-col items-center gap-2"
        >
          <div className={`${buttonSize} rounded-full flex items-center justify-center transition-colors ${
            currentScreen === 'home' 
              ? 'bg-[#4a90e2] text-white' 
              : 'bg-[#f0f0f0] text-[#666]'
          }`}>
            {isElderly ? (
              <HomeIcon className={iconSize} />
            ) : (
              <HomeIconLucide className={iconSize} />
            )}
          </div>
          <span className={`${textSize} font-semibold ${
            currentScreen === 'home' ? 'text-[#4a90e2]' : 'text-[#666]'
          }`}>
            หน้าหลัก
          </span>
        </button>

        <button 
          onClick={() => onNavigate('settings')}
          className="flex flex-col items-center gap-2"
        >
          <div className={`${buttonSize} rounded-full flex items-center justify-center transition-colors ${
            currentScreen === 'settings' 
              ? 'bg-[#4a90e2] text-white' 
              : 'bg-[#f0f0f0] text-[#666]'
          }`}>
            {isElderly ? (
              <SettingsIcon className={iconSize} />
            ) : (
              <SettingsIconLucide className={iconSize} />
            )}
          </div>
          <span className={`${textSize} font-semibold ${
            currentScreen === 'settings' ? 'text-[#4a90e2]' : 'text-[#666]'
          }`}>
            ตั้งค่า
          </span>
        </button>

        <button 
          onClick={() => onNavigate('help')}
          className="flex flex-col items-center gap-2"
        >
          <div className={`${buttonSize} rounded-full flex items-center justify-center transition-colors ${
            currentScreen === 'help' 
              ? 'bg-[#4a90e2] text-white' 
              : 'bg-[#f0f0f0] text-[#666]'
          }`}>
            {isElderly ? (
              <HelpIcon className={iconSize} />
            ) : (
              <HelpCircleIconLucide className={iconSize} />
            )}
          </div>
          <span className={`${textSize} font-semibold ${
            currentScreen === 'help' ? 'text-[#4a90e2]' : 'text-[#666]'
          }`}>
            ช่วยเหลือ
          </span>
        </button>
      </div>
    </div>
  );
}