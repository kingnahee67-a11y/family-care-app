import { X, Clock } from "lucide-react";

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStart: () => void;
  onRemindLater: () => void;
  mode: 'elderly' | 'family';
  type?: 'exercise' | 'checkup';
}

const NotificationIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'exercise':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#81c784]">
          <circle cx="32" cy="18" r="6" fill="currentColor"/>
          <path 
            d="M32 26 L32 45 M26 32 L38 32 M28 45 L28 52 M36 45 L36 52" 
            stroke="currentColor" 
            strokeWidth="4" 
            strokeLinecap="round"
          />
          <circle cx="20" cy="30" r="3" fill="currentColor"/>
          <circle cx="44" cy="30" r="3" fill="currentColor"/>
          <path 
            d="M17 30 L23 30 M41 30 L47 30" 
            stroke="currentColor" 
            strokeWidth="3" 
            strokeLinecap="round"
          />
        </svg>
      );
    case 'phone':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#ff9800]">
          <rect x="20" y="8" width="24" height="48" rx="8" fill="currentColor"/>
          <rect x="22" y="12" width="20" height="32" fill="white" rx="2"/>
          <circle cx="32" cy="50" r="3" fill="white"/>
          <path d="M26 16 L38 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      );
    default:
      return <Clock className="w-12 h-12 text-[#81c784]" />;
  }
};

export function NotificationModal({ isOpen, onClose, onStart, onRemindLater, mode, type = 'exercise' }: NotificationModalProps) {
  if (!isOpen) return null;

  const isElderly = mode === 'elderly';
  
  const notifications = {
    elderly: {
      exercise: {
        title: 'ถึงเวลาออกกำลังกาย',
        message: '5 นาทีครับคุณลุง\nพร้อมที่จะดูแลสุขภาพกันแล้วหรือยัง?',
        icon: 'exercise',
        subtitle: 'การออกกำลังกายง่ายๆ บนเก้าอี้',
        startText: 'เริ่มเลย',
        laterText: 'เลื่อนออกไป 15 นาที'
      }
    },
    family: {
      exercise: {
        title: 'แจ้งเตือนการดูแลสุขภาพ',
        message: 'คุณพ่อ/คุณแม่ไม่ได้ออกกำลังกาย 3 วันแล้ว\nควรให้กำลังใจและติดตามท่าน',
        icon: 'phone',
        subtitle: 'โทรหาหรือส่งข้อความให้กำลังใจ',
        startText: 'รับทราบแล้ว',
        laterText: 'เตือนฉันทีหลัง'
      }
    }
  };

  const notif = notifications[mode][type as keyof typeof notifications[typeof mode]];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 sm:p-6 z-50">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm sm:max-w-md w-full mx-4 shadow-2xl animate-in slide-in-from-bottom-4 duration-300 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#81c784] rounded-full flex items-center justify-center flex-shrink-0">
            <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
          </div>
          <button
            onClick={onClose}
            className="min-touch-target w-10 h-10 sm:w-8 sm:h-8 bg-[#e0e0e0] rounded-full flex items-center justify-center flex-shrink-0"
          >
            <X className="w-5 h-5 sm:w-4 sm:h-4 text-[#666]" />
          </button>
        </div>

        {/* Message */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className={`font-semibold text-[#333] mb-3 sm:mb-4 leading-tight ${isElderly ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
            {notif.title}
          </h2>
          <p className={`text-[#666] leading-relaxed whitespace-pre-line ${isElderly ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'}`}>
            {notif.message}
          </p>
        </div>

        {/* Illustration */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex justify-center mb-3 sm:mb-4">
            <NotificationIcon type={notif.icon} />
          </div>
          <p className={`text-[#666] leading-snug ${isElderly ? 'text-base sm:text-lg' : 'text-sm sm:text-base'}`}>
            {notif.subtitle}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 sm:space-y-4">
          <button
            onClick={onStart}
            className={`w-full bg-[#81c784] text-white rounded-3xl font-semibold shadow-lg active:scale-95 transition-transform min-touch-target text-center ${
              isElderly ? 'py-5 sm:py-6 text-xl sm:text-2xl' : 'py-4 text-lg'
            }`}
          >
            {notif.startText}
          </button>
          
          <button
            onClick={onRemindLater}
            className={`w-full bg-white text-[#333] border-2 border-[#e0e0e0] rounded-3xl font-semibold shadow-lg active:scale-95 transition-transform min-touch-target text-center ${
              isElderly ? 'py-5 sm:py-6 text-xl sm:text-2xl' : 'py-4 text-lg'
            }`}
          >
            {notif.laterText}
          </button>
          
          <button
            onClick={onClose}
            className={`w-full bg-gray-100 text-[#666] rounded-3xl font-semibold shadow-lg active:scale-95 transition-transform min-touch-target text-center ${
              isElderly ? 'py-4 sm:py-5 text-lg sm:text-xl' : 'py-3 text-base'
            }`}
          >
            ปิดการแจ้งเตือน
          </button>
        </div>

        {/* Encouragement */}
        <div className="mt-4 sm:mt-6 text-center">
          <p className={`text-[#666] ${isElderly ? 'text-base sm:text-lg' : 'text-sm sm:text-base'}`}>
            {isElderly ? '💪 ทำได้แน่นอน!' : '❤️ ช่วยดูแลสุขภาพพ่อแม่ด้วยกัน'}
          </p>
        </div>
      </div>
    </div>
  );
}