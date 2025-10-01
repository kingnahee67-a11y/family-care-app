interface ManualScreenProps {
  onNavigate: (screen: string) => void;
  mode: 'elderly' | 'family';
  onShowManualDetail?: (type: string) => void;
}

export function ManualScreen({ onNavigate, mode, onShowManualDetail }: ManualScreenProps) {
  const isElderly = mode === 'elderly';

  const manuals = [
    {
      id: 'getting-started',
      title: 'เริ่มต้นใช้งาน',
      icon: '🚀',
      description: 'วิธีการใช้แอปครั้งแรก',
      color: '#4a90e2'
    },
    {
      id: 'exercise',
      title: 'การออกกำลังกาย',
      icon: '🧘‍♂️',
      description: 'วิธีการออกกำลังกายอย่างถูกต้อง',
      color: '#81c784'
    },
    {
      id: 'health-tracking',
      title: 'บันทึกสุขภาพ',
      icon: '📊',
      description: 'การบันทึกข้อมูลสุขภาพ',
      color: '#ff9800'
    },
    {
      id: 'family-connect',
      title: 'เชื่อมต่อครอบครัว',
      icon: '👨‍👩‍👧‍👦',
      description: 'วิธีใช้งานแชทและวิดีโอคอล',
      color: '#f44336'
    }
  ];

  const handleManualClick = (manualId: string) => {
    if (onShowManualDetail) {
      onShowManualDetail(manualId);
    } else {
      onNavigate('manual-detail');
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('help')}
            className={`bg-gray-100 rounded-full flex items-center justify-center active:scale-95 transition-transform ${
              isElderly ? 'w-14 h-14' : 'w-12 h-12'
            }`}
          >
            <svg viewBox="0 0 24 24" className={isElderly ? 'w-7 h-7' : 'w-6 h-6'} fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
          <div className="flex-1">
            <h1 className={`font-semibold text-[#333] ${isElderly ? 'text-3xl' : 'text-2xl'}`}>
              คู่มือการใช้งาน
            </h1>
            <p className={`text-[#666] ${isElderly ? 'text-xl' : 'text-base'}`}>
              เรียนรู้วิธีใช้งานแอป
            </p>
          </div>

          <div className={`bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center ${
            isElderly ? 'w-14 h-14 text-3xl' : 'w-12 h-12 text-2xl'
          }`}>
            📚
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {/* Introduction Card */}
        <div className="bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-3xl p-6 sm:p-8 mb-6 shadow-lg">
          <div className="text-center text-white">
            <div className={`mx-auto mb-4 ${isElderly ? 'text-6xl' : 'text-5xl'}`}>
              📖
            </div>
            <h2 className={`font-bold mb-3 ${isElderly ? 'text-3xl' : 'text-2xl'}`}>
              ยินดีต้อนรับสู่คู่มือ
            </h2>
            <p className={`opacity-90 leading-relaxed ${isElderly ? 'text-xl' : 'text-lg'}`}>
              เลือกหัวข้อที่ต้องการเรียนรู้<br/>
              พร้อมคำแนะนำทีละขั้นตอน
            </p>
          </div>
        </div>

        {/* Manual Categories */}
        <div className="space-y-4">
          {manuals.map((manual) => (
            <button
              key={manual.id}
              onClick={() => handleManualClick(manual.id)}
              className="w-full bg-white rounded-3xl shadow-lg hover:shadow-xl active:scale-98 transition-all overflow-hidden"
            >
              <div className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6">
                <div 
                  className={`rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md ${
                    isElderly ? 'w-20 h-20 text-4xl' : 'w-16 h-16 text-3xl'
                  }`}
                  style={{ backgroundColor: manual.color + '20' }}
                >
                  {manual.icon}
                </div>
                
                <div className="flex-1 text-left min-w-0">
                  <h3 className={`font-semibold text-[#333] mb-2 ${isElderly ? 'text-2xl' : 'text-xl'}`}>
                    {manual.title}
                  </h3>
                  <p className={`text-[#666] leading-relaxed ${isElderly ? 'text-lg' : 'text-base'}`}>
                    {manual.description}
                  </p>
                </div>

                <div 
                  className={`rounded-full flex items-center justify-center flex-shrink-0 ${
                    isElderly ? 'w-14 h-14' : 'w-12 h-12'
                  }`}
                  style={{ backgroundColor: manual.color }}
                >
                  <svg viewBox="0 0 24 24" className={isElderly ? 'w-7 h-7' : 'w-6 h-6'} fill="none" stroke="white" strokeWidth="2">
                    <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Video Tutorials Section */}
        <div className="mt-8 bg-white rounded-3xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#f44336] rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="white">
                <path d="M5 3l14 9-14 9V3z"/>
              </svg>
            </div>
            <h2 className={`font-semibold text-[#333] ${isElderly ? 'text-2xl' : 'text-xl'}`}>
              วิดีโอสอนใช้งาน
            </h2>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-4 bg-[#f8f9fa] rounded-2xl">
              <div className="w-16 h-16 bg-gradient-to-br from-[#f44336] to-[#ff9800] rounded-xl flex items-center justify-center flex-shrink-0 text-2xl">
                ▶️
              </div>
              <div className="flex-1">
                <p className={`font-medium text-[#333] ${isElderly ? 'text-lg' : 'text-base'}`}>
                  การใช้งานเบื้องต้น
                </p>
                <p className={`text-[#666] ${isElderly ? 'text-base' : 'text-sm'}`}>
                  5 นาที
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-4 bg-[#f8f9fa] rounded-2xl">
              <div className="w-16 h-16 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-xl flex items-center justify-center flex-shrink-0 text-2xl">
                ▶️
              </div>
              <div className="flex-1">
                <p className={`font-medium text-[#333] ${isElderly ? 'text-lg' : 'text-base'}`}>
                  การแชทและวิดีโอคอล
                </p>
                <p className={`text-[#666] ${isElderly ? 'text-base' : 'text-sm'}`}>
                  7 นาที
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Support */}
        <div className="mt-6 bg-[#fff3e0] rounded-3xl p-6 border-2 border-[#ffb74d]">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#ff9800] rounded-full flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="white" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div className="flex-1">
              <h3 className={`font-semibold text-[#e65100] mb-2 ${isElderly ? 'text-xl' : 'text-lg'}`}>
                ต้องการความช่วยเหลือ?
              </h3>
              <p className={`text-[#e65100] leading-relaxed mb-4 ${isElderly ? 'text-base' : 'text-sm'}`}>
                ติดต่อทีมงานของเราได้ตลอด 24 ชั่วโมง
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className={`w-full bg-[#ff9800] text-white rounded-2xl font-semibold shadow-lg active:scale-95 transition-transform ${
                  isElderly ? 'py-4 text-xl' : 'py-3 text-lg'
                }`}
              >
                ติดต่อเรา
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Padding */}
        <div className="h-6"></div>
      </div>
    </div>
  );
}
