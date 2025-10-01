import { useState } from "react";

// Custom SVG Icons for family messaging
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

const HeartIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className}>
    {/* Heart shape */}
    <path d="M32 20 Q28 12 20 12 Q12 12 12 20 Q12 28 32 48 Q52 28 52 20 Q52 12 44 12 Q36 12 32 20" fill="currentColor"/>
    <circle cx="32" cy="28" r="3" fill="white"/>
  </svg>
);

const CareIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className}>
    {/* Caring hands */}
    <path 
      d="M16 32 Q16 24 24 24 Q32 24 32 32 L32 44 Q32 48 28 48 L20 48 Q16 48 16 44 Z" 
      fill="currentColor"
    />
    <path 
      d="M48 32 Q48 24 40 24 Q32 24 32 32 L32 44 Q32 48 36 48 L44 48 Q48 48 48 44 Z" 
      fill="currentColor"
    />
    {/* Heart in center */}
    <path d="M32 28 Q30 24 26 24 Q22 24 22 28 Q22 32 32 40 Q42 32 42 28 Q42 24 38 24 Q34 24 32 28" fill="white"/>
  </svg>
);

const ChatIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className}>
    {/* Speech bubble */}
    <path 
      d="M12 16 Q12 12 16 12 L48 12 Q52 12 52 16 L52 32 Q52 36 48 36 L24 36 L16 44 L16 36 Q12 36 12 32 Z" 
      fill="currentColor"
    />
    {/* Friendly face */}
    <circle cx="24" cy="24" r="2" fill="white"/>
    <circle cx="40" cy="24" r="2" fill="white"/>
    <path d="M28 30 Q32 34 36 30" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none"/>
  </svg>
);

interface SupportMessageScreenProps {
  onNavigate: (screen: string) => void;
}

export function SupportMessageScreen({ onNavigate }: SupportMessageScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [customMessage, setCustomMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const messageCategories = [
    {
      id: 'love',
      title: 'ส่งใจ',
      icon: HeartIcon,
      color: '#ff6b9d',
      messages: [
        'คิดถึงพ่อแม่มากเลย ❤️',
        'รักพ่อแม่นะครับ',
        'พ่อแม่คือทุกสิ่งทุกอย่างของลูก',
        'ขอบคุณที่เป็นพ่อแม่ที่ดีที่สุด',
        'รักและคิดถึงตลอดเวลา 💕'
      ]
    },
    {
      id: 'care',
      title: 'ห่วงใย',
      icon: CareIcon,
      color: '#81c784',
      messages: [
        'อย่าลืมทานยาตามเวลานะครับ 💊',
        'ดูแลสุขภาพด้วยนะครับ',
        'พักผ่อนให้เพียงพอ',
        'ออกกำลังกายเบาๆ บ้างนะครับ',
        'หากไม่สบายแจ้งลูกทันที'
      ]
    },
    {
      id: 'greet',
      title: 'ทักทาย',
      icon: ChatIcon,
      color: '#4a90e2',
      messages: [
        'สวัสดีครับพ่อแม่ วันนี้เป็นอย่างไร',
        'อาหารวันนี้อร่อยมั้ยครับ',
        'วันนี้มีอะไรพิเศษมั้ยครับ',
        'เมื่อไหร่จะไปเยี่ยมพ่อแม่',
        'ราตรีสวัสดิ์ครับ นอนหลับฝันดี'
      ]
    }
  ];

  const handleSendMessage = (message: string) => {
    // แสดงข้อความสำเร็จ
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 2000);
  };

  const handleSendCustomMessage = () => {
    if (customMessage.trim()) {
      handleSendMessage(customMessage);
      setCustomMessage('');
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
          <h1 className="text-3xl font-semibold text-[#333]">ส่งกำลังใจ</h1>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="bg-[#81c784] text-white rounded-2xl p-4 mb-6 flex items-center gap-3">
            <HeartIcon className="w-6 h-6" />
            <span className="text-lg">ส่งข้อความเรียบร้อยแล้ว ❤️</span>
          </div>
        )}

        {/* Welcome Message */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-[#ff6b9d] rounded-full flex items-center justify-center mx-auto mb-4">
              <HeartIcon className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-semibold text-[#333] mb-3">
              ส่งข้อความให้พ่อแม่
            </h2>
            <p className="text-lg text-[#666] leading-relaxed">
              เลือกประเภทข้อความที่ต้องการส่ง หรือเขียนข้อความเอง
            </p>
          </div>
        </div>

        {/* Category Selection */}
        <div className="grid grid-cols-1 gap-4 mb-6">
          {messageCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-6 rounded-2xl border-2 transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'border-[#4a90e2] bg-[#4a90e2]/10'
                    : 'border-[#e0e0e0] bg-white'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: category.color }}
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="text-2xl font-semibold text-[#333] mb-1">
                      {category.title}
                    </h3>
                    <p className="text-lg text-[#666]">
                      ข้อความ{category.title}สำหรับพ่อแม่
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Messages */}
        {selectedCategory && (
          <div className="space-y-3 mb-6">
            <h3 className="text-2xl font-semibold text-[#333] mb-4">
              ข้อความ{messageCategories.find(cat => cat.id === selectedCategory)?.title}
            </h3>
            {messageCategories
              .find(cat => cat.id === selectedCategory)
              ?.messages.map((message, index) => (
                <button
                  key={index}
                  onClick={() => handleSendMessage(message)}
                  className="w-full bg-white rounded-2xl p-6 text-left border-2 border-[#e0e0e0] hover:border-[#4a90e2] transition-all duration-200 active:scale-95"
                >
                  <p className="text-xl text-[#333]">{message}</p>
                </button>
              ))}
          </div>
        )}

        {/* Custom Message */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-2xl font-semibold text-[#333] mb-4">เขียนข้อความเอง</h3>
          <div className="flex gap-3">
            <input
              type="text"
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="พิมพ์ข้อความที่ต้องการส่ง..."
              className="flex-1 px-4 py-3 border border-[#e0e0e0] rounded-xl text-lg focus:outline-none focus:border-[#4a90e2] prevent-zoom"
              onKeyPress={(e) => e.key === 'Enter' && handleSendCustomMessage()}
            />
            <button
              onClick={handleSendCustomMessage}
              disabled={!customMessage.trim()}
              className="w-12 h-12 bg-[#4a90e2] rounded-xl flex items-center justify-center disabled:bg-gray-300 transition-colors"
            >
              <HeartIcon className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}