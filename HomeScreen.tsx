import { BottomNavigation } from "./BottomNavigation";

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
}

// Custom friendly icons
const ExerciseIcon = () => (
  <svg viewBox="0 0 64 64" className="w-14 h-14 text-white">
    {/* Simple person walking/exercising */}
    <circle cx="32" cy="16" r="6" fill="currentColor"/>
    {/* Body */}
    <path 
      d="M32 24 L32 42" 
      stroke="currentColor" 
      strokeWidth="5" 
      strokeLinecap="round"
    />
    {/* Arms in motion */}
    <path 
      d="M25 30 L32 26 L39 30" 
      stroke="currentColor" 
      strokeWidth="4" 
      strokeLinecap="round"
      fill="none"
    />
    {/* Legs in walking position */}
    <path 
      d="M32 42 L26 52 M32 42 L38 48" 
      stroke="currentColor" 
      strokeWidth="5" 
      strokeLinecap="round"
    />
    {/* Motion lines */}
    <path 
      d="M20 32 L22 30 M18 36 L20 34 M46 28 L48 26 M44 32 L46 30" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round"
      opacity="0.7"
    />
  </svg>
);

const HealthIcon = () => (
  <svg viewBox="0 0 64 64" className="w-14 h-14 text-white">
    {/* Calendar main body with detailed borders */}
    <rect x="10" y="14" width="44" height="42" rx="6" fill="currentColor" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
    <rect x="12" y="18" width="40" height="36" fill="white" rx="4" stroke="rgba(0,0,0,0.1)" strokeWidth="1"/>
    
    {/* Calendar spiral bindings - more realistic */}
    <rect x="17" y="6" width="6" height="16" rx="3" fill="currentColor" stroke="rgba(255,255,255,0.4)" strokeWidth="1"/>
    <rect x="41" y="6" width="6" height="16" rx="3" fill="currentColor" stroke="rgba(255,255,255,0.4)" strokeWidth="1"/>
    
    {/* Binding holes for spiral */}
    <circle cx="20" cy="10" r="1.5" fill="rgba(255,255,255,0.6)"/>
    <circle cx="20" cy="15" r="1.5" fill="rgba(255,255,255,0.6)"/>
    <circle cx="44" cy="10" r="1.5" fill="rgba(255,255,255,0.6)"/>
    <circle cx="44" cy="15" r="1.5" fill="rgba(255,255,255,0.6)"/>
    
    {/* Month header bar */}
    <rect x="12" y="18" width="40" height="10" fill="currentColor" rx="4 4 0 0" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
    
    {/* Week day labels */}
    <text x="17" y="26" textAnchor="middle" fontSize="4" fill="white" fontWeight="bold">อ</text>
    <text x="22" y="26" textAnchor="middle" fontSize="4" fill="white" fontWeight="bold">จ</text>
    <text x="27" y="26" textAnchor="middle" fontSize="4" fill="white" fontWeight="bold">อ</text>
    <text x="32" y="26" textAnchor="middle" fontSize="4" fill="white" fontWeight="bold">พ</text>
    <text x="37" y="26" textAnchor="middle" fontSize="4" fill="white" fontWeight="bold">พฤ</text>
    <text x="42" y="26" textAnchor="middle" fontSize="4" fill="white" fontWeight="bold">ศ</text>
    <text x="47" y="26" textAnchor="middle" fontSize="4" fill="white" fontWeight="bold">ส</text>
    
    {/* Calendar grid lines */}
    <line x1="12" y1="30" x2="52" y2="30" stroke="rgba(0,0,0,0.1)" strokeWidth="1"/>
    <line x1="12" y1="36" x2="52" y2="36" stroke="rgba(0,0,0,0.1)" strokeWidth="1"/>
    <line x1="12" y1="42" x2="52" y2="42" stroke="rgba(0,0,0,0.1)" strokeWidth="1"/>
    <line x1="12" y1="48" x2="52" y2="48" stroke="rgba(0,0,0,0.1)" strokeWidth="1"/>
    
    {/* Vertical grid lines */}
    <line x1="17" y1="28" x2="17" y2="54" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5"/>
    <line x1="22" y1="28" x2="22" y2="54" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5"/>
    <line x1="27" y1="28" x2="27" y2="54" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5"/>
    <line x1="32" y1="28" x2="32" y2="54" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5"/>
    <line x1="37" y1="28" x2="37" y2="54" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5"/>
    <line x1="42" y1="28" x2="42" y2="54" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5"/>
    <line x1="47" y1="28" x2="47" y2="54" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5"/>
    
    {/* Date numbers */}
    <text x="17" y="35" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">1</text>
    <text x="22" y="35" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">2</text>
    <text x="27" y="35" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">3</text>
    <text x="32" y="35" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">4</text>
    <text x="37" y="35" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">5</text>
    <text x="42" y="35" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">6</text>
    <text x="47" y="35" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">7</text>
    
    <text x="17" y="41" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">8</text>
    <text x="22" y="41" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">9</text>
    <text x="27" y="41" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">10</text>
    <text x="32" y="41" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">11</text>
    <text x="37" y="41" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">12</text>
    <text x="42" y="41" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">13</text>
    <text x="47" y="41" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">14</text>
    
    {/* Today's highlighted date - more prominent */}
    <circle cx="32" cy="46" r="4.5" fill="#ff6b9d" stroke="white" strokeWidth="2"/>
    <text x="32" y="48.5" textAnchor="middle" fontSize="4" fill="white" fontWeight="bold">15</text>
    
    <text x="37" y="47" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">16</text>
    <text x="42" y="47" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">17</text>
    <text x="47" y="47" textAnchor="middle" fontSize="3.5" fill="#666" fontWeight="600">18</text>
    
    {/* Health cross symbol on header */}
    <g transform="translate(32, 23)">
      <circle cx="0" cy="0" r="2.5" fill="white" opacity="0.9"/>
      <path d="M-1.5 0 L1.5 0 M0 -1.5 L0 1.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
    </g>
  </svg>
);

const FamilyIcon = () => (
  <svg viewBox="0 0 64 64" className="w-14 h-14 text-white">
    {/* Classic phone body with detailed borders */}
    <rect x="18" y="10" width="28" height="44" rx="6" fill="currentColor" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
    <rect x="20" y="14" width="24" height="36" fill="white" rx="4" stroke="rgba(0,0,0,0.1)" strokeWidth="1"/>
    
    {/* Phone speaker grill */}
    <rect x="26" y="16" width="12" height="2" rx="1" fill="#ddd"/>
    <rect x="26" y="19" width="12" height="1" rx="0.5" fill="#eee"/>
    
    {/* Phone screen with contact list */}
    <rect x="22" y="22" width="20" height="24" fill="#f8f9fa" rx="2" stroke="rgba(0,0,0,0.05)" strokeWidth="1"/>
    
    {/* Contact entries with detailed design */}
    {/* Contact 1 - พ่อ */}
    <g transform="translate(24, 25)">
      <rect x="0" y="0" width="16" height="5" fill="white" rx="2" stroke="rgba(0,0,0,0.08)" strokeWidth="0.5"/>
      <circle cx="2.5" cy="2.5" r="1.5" fill="#4a90e2"/>
      <text x="2.5" y="3" textAnchor="middle" fontSize="1.5" fill="white" fontWeight="bold">พ</text>
      <text x="5" y="1.8" fontSize="1.5" fill="#333" fontWeight="600">พ่อ</text>
      <text x="5" y="3.2" fontSize="1" fill="#666">ออนไลน์</text>
      <circle cx="14" cy="2.5" r="0.8" fill="#4CAF50"/>
    </g>
    
    {/* Contact 2 - แม่ */}
    <g transform="translate(24, 31)">
      <rect x="0" y="0" width="16" height="5" fill="white" rx="2" stroke="rgba(0,0,0,0.08)" strokeWidth="0.5"/>
      <circle cx="2.5" cy="2.5" r="1.5" fill="#ff6b9d"/>
      <text x="2.5" y="3" textAnchor="middle" fontSize="1.5" fill="white" fontWeight="bold">แ</text>
      <text x="5" y="1.8" fontSize="1.5" fill="#333" fontWeight="600">แม่</text>
      <text x="5" y="3.2" fontSize="1" fill="#666">ออนไลน์</text>
      <circle cx="14" cy="2.5" r="0.8" fill="#4CAF50"/>
    </g>
    
    {/* Contact 3 - ลูก */}
    <g transform="translate(24, 37)">
      <rect x="0" y="0" width="16" height="5" fill="white" rx="2" stroke="rgba(0,0,0,0.08)" strokeWidth="0.5"/>
      <circle cx="2.5" cy="2.5" r="1.5" fill="#81c784"/>
      <text x="2.5" y="3" textAnchor="middle" fontSize="1.5" fill="white" fontWeight="bold">ล</text>
      <text x="5" y="1.8" fontSize="1.5" fill="#333" fontWeight="600">ลูก</text>
      <text x="5" y="3.2" fontSize="1" fill="#666">2 นาทีที่แล้ว</text>
      <circle cx="13" cy="1.5" r="1" fill="#ff5722"/>
      <text x="13" y="2" textAnchor="middle" fontSize="1" fill="white" fontWeight="bold">3</text>
    </g>
    
    {/* Phone bottom section */}
    <rect x="22" y="46" width="20" height="3" fill="#f0f0f0" rx="1.5" stroke="rgba(0,0,0,0.05)" strokeWidth="0.5"/>
    
    {/* Action buttons */}
    <circle cx="26" cy="47.5" r="1.2" fill="#4CAF50" stroke="white" strokeWidth="0.5"/>
    <path d="M25.2 47.2 L25.6 47.6 L26.8 46.4" stroke="white" strokeWidth="0.4" strokeLinecap="round" fill="none"/>
    
    <circle cx="32" cy="47.5" r="1.2" fill="#2196F3" stroke="white" strokeWidth="0.5"/>
    <rect x="31.4" y="47.1" width="1.2" height="0.8" fill="white" rx="0.2"/>
    
    <circle cx="38" cy="47.5" r="1.2" fill="#FF9800" stroke="white" strokeWidth="0.5"/>
    <path d="M37.4 47.1 L38.6 47.9 M37.4 47.9 L38.6 47.1" stroke="white" strokeWidth="0.4" strokeLinecap="round"/>
    
    {/* Phone edges and details */}
    <rect x="18" y="10" width="2" height="44" rx="1" fill="rgba(255,255,255,0.1)"/>
    <rect x="44" y="10" width="2" height="44" rx="1" fill="rgba(0,0,0,0.1)"/>
    
    {/* Home button */}
    <circle cx="32" cy="52" r="1.5" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5"/>
    
    {/* Signal/connection indicators */}
    <g transform="translate(38, 12)">
      <rect x="0" y="3" width="1" height="1" fill="rgba(255,255,255,0.8)"/>
      <rect x="1.5" y="2" width="1" height="2" fill="rgba(255,255,255,0.8)"/>
      <rect x="3" y="1" width="1" height="3" fill="rgba(255,255,255,0.8)"/>
      <rect x="4.5" y="0" width="1" height="4" fill="rgba(255,255,255,0.8)"/>
    </g>
  </svg>
);

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      <div className="flex-1 p-6 pb-32">
      {/* Header */}
      <div className="text-center mb-8 pt-8">
        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center shadow-lg">
          <svg viewBox="0 0 64 64" className="w-10 h-10 text-white">
            <path d="M32 20 Q28 12 20 12 Q12 12 12 20 Q12 28 32 48 Q52 28 52 20 Q52 12 44 12 Q36 12 32 20" fill="currentColor"/>
            <circle cx="32" cy="28" r="3" fill="white"/>
          </svg>
        </div>
        <h1 className="text-4xl font-semibold text-[#333] mb-2">Family Care</h1>
        <p className="text-xl text-[#666]">แอปสุขภาพสำหรับผู้สูงอายุ</p>
      </div>

      {/* Main Buttons */}
      <div className="flex-1 flex flex-col gap-6 max-w-md mx-auto w-full">
        <button
          onClick={() => onNavigate('exercise')}
          className="bg-white rounded-3xl p-8 shadow-lg border-2 border-[#e0e0e0] hover:border-[#4a90e2] transition-all duration-200 active:scale-95"
        >
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-[#81c784] to-[#66bb6a] rounded-full flex items-center justify-center shadow-lg">
              <ExerciseIcon />
            </div>
            <div className="text-left">
              <h2 className="text-3xl font-semibold text-[#333]">ออกกำลังกาย</h2>
              <p className="text-xl text-[#666] mt-1">เริ่มต้นวันใหม่<br/>ด้วยการออกกำลังกาย</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('health')}
          className="bg-white rounded-3xl p-8 shadow-lg border-2 border-[#e0e0e0] hover:border-[#4a90e2] transition-all duration-200 active:scale-95"
        >
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-[#4a90e2] to-[#3f7bd9] rounded-full flex items-center justify-center shadow-lg">
              <HealthIcon />
            </div>
            <div className="text-left">
              <h2 className="text-3xl font-semibold text-[#333]">บันทึกสุขภาพ</h2>
              <p className="text-xl text-[#666] mt-1">ตรวจสอบสุขภาพและบันทึกข้อมูล</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('family')}
          className="bg-white rounded-3xl p-8 shadow-lg border-2 border-[#e0e0e0] hover:border-[#4a90e2] transition-all duration-200 active:scale-95"
        >
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-[#ff9800] to-[#f57c00] rounded-full flex items-center justify-center shadow-lg">
              <FamilyIcon />
            </div>
            <div className="text-left">
              <h2 className="text-3xl font-semibold text-[#333]">ติดต่อครอบครัว</h2>
              <p className="text-xl text-[#666] mt-1">ส่งข้อความหาลูกหลาน</p>
            </div>
          </div>
        </button>
      </div>
      </div>
      
      <BottomNavigation currentScreen="home" onNavigate={onNavigate} mode="elderly" />
    </div>
  );
}