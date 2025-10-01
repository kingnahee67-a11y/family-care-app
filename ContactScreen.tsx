interface ContactScreenProps {
  onNavigate: (screen: string) => void;
  mode: 'elderly' | 'family';
}

export function ContactScreen({ onNavigate, mode }: ContactScreenProps) {
  const isElderly = mode === 'elderly';

  const contactMethods = [
    {
      id: 'phone',
      title: 'โทรศัพท์',
      subtitle: '24 ชั่วโมง ทุกวัน',
      value: '02-123-4567',
      iconType: 'phone',
      color: '#4a90e2',
      action: 'โทรเลย'
    },
    {
      id: 'line',
      title: 'Line Official',
      subtitle: 'แชทสด 8:00-20:00',
      value: '@chuenjai',
      iconType: 'message',
      color: '#00C300',
      action: 'เปิด Line'
    },
    {
      id: 'email',
      title: 'อีเมล',
      subtitle: 'ตอบกลับภายใน 24 ชม.',
      value: 'support@chuenjai.com',
      iconType: 'mail',
      color: '#ff9800',
      action: 'ส่งอีเมล'
    }
  ];

  const officeInfo = {
    address: '123 ถนนสุขภาพดี แขวงสุขใจ เขตดูแลใจ กรุงเทพฯ 10110',
    hours: 'จันทร์-ศุกร์ 8:00-17:00\nเสาร์ 9:00-15:00',
    emergency: 'ฉุกเฉิน 24 ชั่วโมง: 1669'
  };

  const getIcon = (iconType: string, className: string, color?: string) => {
    const strokeColor = color || 'currentColor';
    
    switch (iconType) {
      case 'phone':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke={strokeColor} strokeWidth="2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case 'message':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke={strokeColor} strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case 'mail':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke={strokeColor} strokeWidth="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M22 6l-10 7L2 6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case 'map-pin':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke={strokeColor} strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="12" cy="10" r="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case 'clock':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke={strokeColor} strokeWidth="2">
            <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case 'arrow-left':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke={strokeColor} strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case 'heart':
        return (
          <svg viewBox="0 0 24 24" className={className} fill="none" stroke={strokeColor} strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f8ff] p-4 sm:p-6 flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6 sm:mb-8 pt-8">
        <button
          onClick={() => onNavigate('help')}
          className={`bg-white rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform ${
            isElderly ? 'w-14 h-14' : 'w-12 h-12'
          }`}
        >
          {getIcon('arrow-left', isElderly ? 'w-7 h-7' : 'w-6 h-6', '#333')}
        </button>
        
        <div className="flex-1">
          <h1 className={`font-semibold text-[#333] ${isElderly ? 'text-3xl' : 'text-2xl'}`}>
            ติดต่อเรา
          </h1>
          <p className={`text-[#666] ${isElderly ? 'text-xl' : 'text-base'}`}>
            พร้อมช่วยเหลือคุณตลอด 24 ชั่วโมง
          </p>
        </div>

        <div className={`bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center ${
          isElderly ? 'w-14 h-14' : 'w-12 h-12'
        }`}>
          {getIcon('heart', isElderly ? 'w-7 h-7' : 'w-6 h-6', 'white')}
        </div>
      </div>

      {/* Contact Methods */}
      <div className="flex-1 space-y-4 sm:space-y-6">
        <h2 className={`font-semibold text-[#333] flex items-center gap-2 ${
          isElderly ? 'text-2xl' : 'text-xl'
        }`}>
          <span>📞</span> ช่องทางติดต่อ
        </h2>
        
        {contactMethods.map((contact) => (
          <div key={contact.id} className="bg-white rounded-3xl p-6 shadow-lg">
            <div className="flex items-center gap-4 sm:gap-6 mb-4">
              <div 
                className={`rounded-2xl flex items-center justify-center flex-shrink-0 ${
                  isElderly ? 'w-16 h-16' : 'w-14 h-14'
                }`}
                style={{ backgroundColor: contact.color + '20' }}
              >
                {getIcon(contact.iconType, isElderly ? 'w-8 h-8' : 'w-7 h-7', contact.color)}
              </div>
              <div className="flex-1">
                <h3 className={`font-semibold text-[#333] mb-1 ${isElderly ? 'text-2xl' : 'text-xl'}`}>
                  {contact.title}
                </h3>
                <p className={`text-[#666] mb-2 ${isElderly ? 'text-lg' : 'text-base'}`}>
                  {contact.subtitle}
                </p>
                <p className={`text-[#333] font-medium ${isElderly ? 'text-lg' : 'text-base'}`}>
                  {contact.value}
                </p>
              </div>
            </div>
            
            <button 
              className={`w-full rounded-2xl font-semibold shadow-lg active:scale-95 transition-transform text-white min-touch-target text-center flex items-center justify-center ${
                isElderly ? 'py-4 text-xl' : 'py-3 text-lg'
              }`}
              style={{ backgroundColor: contact.color }}
            >
              {contact.action}
            </button>
          </div>
        ))}
      </div>

      {/* Office Information */}
      <div className="bg-white rounded-3xl p-6 shadow-lg">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-[#ff9800] rounded-full flex items-center justify-center">
            {getIcon('map-pin', 'w-6 h-6', 'white')}
          </div>
          <h2 className={`font-semibold text-[#333] ${isElderly ? 'text-2xl' : 'text-xl'}`}>
            ข้อมูลสำนักงาน
          </h2>
        </div>
        
        <div className="space-y-4">
          <div className="p-4 bg-[#f8f9fa] rounded-2xl">
            <div className="flex items-start gap-3 mb-3">
              {getIcon('map-pin', 'w-5 h-5 mt-1 flex-shrink-0', '#666')}
              <div>
                <h4 className={`font-semibold text-[#333] mb-2 ${isElderly ? 'text-lg' : 'text-base'}`}>
                  ที่อยู่
                </h4>
                <p className={`text-[#666] leading-relaxed ${isElderly ? 'text-base' : 'text-sm'}`}>
                  {officeInfo.address}
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-[#f8f9fa] rounded-2xl">
            <div className="flex items-start gap-3">
              {getIcon('clock', 'w-5 h-5 mt-1 flex-shrink-0', '#666')}
              <div>
                <h4 className={`font-semibold text-[#333] mb-2 ${isElderly ? 'text-lg' : 'text-base'}`}>
                  เวลาทำการ
                </h4>
                <p className={`text-[#666] leading-relaxed whitespace-pre-line ${isElderly ? 'text-base' : 'text-sm'}`}>
                  {officeInfo.hours}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="mt-6 mb-6 bg-[#ffebee] rounded-3xl p-6 border-2 border-[#ef5350]">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[#ef5350] rounded-full flex items-center justify-center flex-shrink-0">
            {getIcon('phone', 'w-6 h-6', 'white')}
          </div>
          <div className="flex-1">
            <h3 className={`font-semibold text-[#c62828] mb-2 ${isElderly ? 'text-xl' : 'text-lg'}`}>
              🚨 เหตุฉุกเฉิน
            </h3>
            <p className={`text-[#c62828] font-medium ${isElderly ? 'text-lg' : 'text-base'}`}>
              {officeInfo.emergency}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
