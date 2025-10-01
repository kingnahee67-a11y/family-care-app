import { BottomNavigation } from "./BottomNavigation";

// Custom friendly icons for elderly mode
const ArrowLeftIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className}>
    {/* Simple back arrow */}
    <path 
      d="M40 16 L24 32 L40 48" 
      stroke="currentColor" 
      strokeWidth="6" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      fill="none"
    />
    {/* Arrow body */}
    <path 
      d="M24 32 L50 32" 
      stroke="currentColor" 
      strokeWidth="4" 
      strokeLinecap="round"
    />
  </svg>
);

const PhoneIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path d="M22 16.92V19a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h2.09a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9a16 16 0 006 6l.36-.36a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" fill="currentColor"/>
  </svg>
);

const MessageCircleIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className}>
    {/* Speech bubble */}
    <path 
      d="M12 16 Q12 12 16 12 L48 12 Q52 12 52 16 L52 32 Q52 36 48 36 L24 36 L16 44 L16 36 Q12 36 12 32 Z" 
      fill="currentColor"
    />
    {/* Chat lines */}
    <rect x="20" y="20" width="16" height="3" rx="1.5" fill="white"/>
    <rect x="20" y="26" width="24" height="3" rx="1.5" fill="white"/>
    {/* Message indicators */}
    <circle cx="44" cy="22" r="2" fill="white"/>
    <circle cx="44" cy="28" r="2" fill="white"/>
  </svg>
);

const BookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className}>
    {/* Book cover */}
    <rect x="16" y="12" width="32" height="40" rx="2" fill="currentColor"/>
    {/* Pages */}
    <rect x="18" y="14" width="28" height="36" fill="white" rx="1"/>
    {/* Page lines */}
    <rect x="22" y="20" width="20" height="2" rx="1" fill="currentColor"/>
    <rect x="22" y="26" width="16" height="2" rx="1" fill="currentColor"/>
    <rect x="22" y="32" width="18" height="2" rx="1" fill="currentColor"/>
    <rect x="22" y="38" width="14" height="2" rx="1" fill="currentColor"/>
    {/* Book spine */}
    <rect x="16" y="12" width="4" height="40" fill="currentColor" opacity="0.8"/>
    {/* Bookmark */}
    <rect x="36" y="12" width="3" height="20" fill="#ff9800"/>
    <path d="M37.5 32 L36 30 L39 30 Z" fill="#ff9800"/>
  </svg>
);

interface HelpScreenProps {
  onNavigate: (screen: string) => void;
  mode: 'elderly' | 'family';
}

export function HelpScreen({ onNavigate, mode }: HelpScreenProps) {
  const isElderly = mode === 'elderly';
  
  const helpOptions = [
    {
      title: 'คู่มือการใช้งาน',
      subtitle: isElderly ? 'วิธีใช้แอปง่ายๆ แบบทีละขั้นตอน' : 'คู่มือการดูแลผู้สูงอายุ',
      icon: BookIcon,
      color: '#81c784',
      action: 'manual'
    },
    {
      title: isElderly ? 'ติดต่อฝ่ายสนับสนุน' : 'แชทกับทีมสนับสนุน',
      subtitle: isElderly ? 'ติดต่อทีมช่วยเหลือ 24 ชั่วโมง' : 'แชทแบบเรียลไทม์กับผู้เชี่ยวชาญ',
      icon: MessageCircleIcon,
      color: '#ff9800',
      action: 'support-chat'
    }
  ];

  const handleOptionClick = (action?: string) => {
    if (action) {
      onNavigate(action);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      <div className="flex-1 p-6 pb-32">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 pt-8">
          <button
            onClick={() => onNavigate('home')}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
          >
            <ArrowLeftIcon className="w-6 h-6 text-[#333]" />
          </button>
          <h1 className={`font-semibold text-[#333] ${isElderly ? 'text-4xl' : 'text-3xl'}`}>
            ช่วยเหลือ
          </h1>
        </div>

        {/* Welcome Message */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-[#4a90e2] rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🤝</span>
            </div>
            <h2 className={`font-semibold text-[#333] mb-3 ${isElderly ? 'text-3xl' : 'text-2xl'}`}>
              {isElderly ? 'เราพร้อมช่วยเหลือคุณ' : 'ศูนย์ช่วยเหลือ'}
            </h2>
            <p className={`text-[#666] leading-relaxed ${isElderly ? 'text-xl' : 'text-lg'}`}>
              {isElderly 
                ? 'หากมีปัญหาการใช้งาน ติดต่อเราได้ตลอดเวลา'
                : 'คำแนะนำและการสนับสนุนสำหรับการดูแลผู้สูงอายุ'
              }
            </p>
          </div>
        </div>

        {/* Help Options */}
        <div className="space-y-4">
          {helpOptions.map((option, index) => {
            const IconComponent = option.icon;
            return (
              <button
                key={index}
                onClick={() => handleOptionClick(option.action)}
                className="w-full bg-white rounded-3xl p-6 shadow-lg border-2 border-[#e0e0e0] hover:border-[#4a90e2] transition-all duration-200 active:scale-95"
              >
                <div className="flex items-center gap-6">
                  <div 
                    className="rounded-full flex items-center justify-center"
                    style={{ 
                      backgroundColor: option.color, 
                      width: isElderly ? '64px' : '48px',
                      height: isElderly ? '64px' : '48px'
                    }}
                  >
                    <IconComponent 
                      className={`text-white ${isElderly ? 'w-8 h-8' : 'w-6 h-6'}`}
                    />
                  </div>
                  <div className="text-left flex-1">
                    <h3 className={`font-semibold text-[#333] mb-1 ${isElderly ? 'text-2xl' : 'text-xl'}`}>
                      {option.title}
                    </h3>
                    <p className={`text-[#666] leading-relaxed ${isElderly ? 'text-lg' : 'text-base'}`}>
                      {option.subtitle}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Emergency Call - Green Color (copied from FamilyConnectScreen) */}
        <div className="mt-6 bg-[#e8f5e8] border-2 border-[#81c784] rounded-3xl p-6">
          <button className="w-full flex items-center justify-center gap-4 py-4 active:scale-95 transition-transform">
            <div className="w-12 h-12 bg-[#81c784] rounded-full flex items-center justify-center">
              <PhoneIcon className="w-6 h-6 text-white" />
            </div>
            <div className="text-center">
              <p className={`font-semibold text-[#81c784] ${isElderly ? 'text-2xl' : 'text-xl'}`}>โทรฉุกเฉิน</p>
              <p className={`text-[#666] ${isElderly ? 'text-lg' : 'text-base'}`}>1669</p>
            </div>
          </button>
        </div>

        {/* FAQ Section */}
        {!isElderly && (
          <div className="mt-6 bg-white rounded-3xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-[#333] mb-4">คำถามที่พบบ่อย</h3>
            <div className="space-y-3">
              <div className="p-4 bg-[#f8f9fa] rounded-2xl">
                <p className="font-semibold text-[#333] mb-2">พ่อแม่ลืมรหัสผ่านแอป</p>
                <p className="text-[#666]">ไปที่หน้าตั้งค่า → รีเซ็ตรหัสผ่าน หรือติดต่อฝ่ายสนับสนุน</p>
              </div>
              <div className="p-4 bg-[#f8f9fa] rounded-2xl">
                <p className="font-semibold text-[#333] mb-2">ข้อมูลสุขภาพไม่อัพเดต</p>
                <p className="text-[#666]">ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต และลองปิดเปิดแอปใหม่</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <BottomNavigation currentScreen="help" onNavigate={onNavigate} mode={mode} />
    </div>
  );
}