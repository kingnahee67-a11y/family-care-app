interface UserSelectionScreenProps {
  onSelectMode: (mode: 'elderly' | 'family') => void;
}

export function UserSelectionScreen({ onSelectMode }: UserSelectionScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f8ff] via-[#e8f5e8] to-[#fff3e0] p-4 sm:p-6 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="text-center mb-8 sm:mb-12 pt-8 sm:pt-12">
        <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 bg-white rounded-full flex items-center justify-center shadow-lg">
          <div className="text-4xl sm:text-5xl">❤️</div>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#333] mb-2 sm:mb-3">
          ยินดีต้อนรับ
        </h1>
        <p className="text-lg sm:text-xl text-[#666] max-w-md mx-auto px-4">
          เลือกโหมดการใช้งานที่เหมาะกับคุณ
        </p>
      </div>

      {/* Mode Selection Cards */}
      <div className="flex-1 flex flex-col gap-4 sm:gap-6 max-w-lg mx-auto w-full px-2">
        {/* Elderly Mode */}
        <button
          onClick={() => onSelectMode('elderly')}
          className="group relative bg-white rounded-3xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transform hover:scale-105 active:scale-95 transition-all duration-300 border-3 border-transparent hover:border-[#4a90e2]"
        >
          <div className="flex items-start gap-4 sm:gap-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:shadow-lg transition-shadow">
              <div className="text-3xl sm:text-4xl">👴</div>
            </div>
            
            <div className="flex-1 text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#333] mb-2 sm:mb-3">
                โหมดผู้สูงอายุ
              </h2>
              <p className="text-base sm:text-lg text-[#666] leading-relaxed mb-3 sm:mb-4">
                ใช้งานง่าย ตัวอักษรใหญ่ เหมาะสำหรับผู้สูงอายุ
              </p>
              
              {/* Features List */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm sm:text-base text-[#666]">
                  <div className="w-5 h-5 bg-[#81c784] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 16 16" className="w-3 h-3 text-white">
                      <path d="M3 8 L6 11 L13 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span>ออกกำลังกายและบันทึกสุขภาพ</span>
                </div>
                <div className="flex items-center gap-2 text-sm sm:text-base text-[#666]">
                  <div className="w-5 h-5 bg-[#81c784] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 16 16" className="w-3 h-3 text-white">
                      <path d="M3 8 L6 11 L13 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span>แชทและโทรคุยกับครอบครัว</span>
                </div>
                <div className="flex items-center gap-2 text-sm sm:text-base text-[#666]">
                  <div className="w-5 h-5 bg-[#81c784] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 16 16" className="w-3 h-3 text-white">
                      <path d="M3 8 L6 11 L13 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span>รับการแจ้งเตือนและคำแนะนำ</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
            <span className="text-base sm:text-lg font-semibold text-[#4a90e2]">
              เลือกโหมดนี้
            </span>
            <div className="w-10 h-10 bg-[#4a90e2] rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </button>

        {/* Family Mode */}
        <button
          onClick={() => onSelectMode('family')}
          className="group relative bg-white rounded-3xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transform hover:scale-105 active:scale-95 transition-all duration-300 border-3 border-transparent hover:border-[#ff9800]"
        >
          <div className="flex items-start gap-4 sm:gap-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#ff9800] to-[#f44336] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:shadow-lg transition-shadow">
              <div className="text-3xl sm:text-4xl">👨‍👩‍👧‍👦</div>
            </div>
            
            <div className="flex-1 text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#333] mb-2 sm:mb-3">
                โหมดครอบครัว
              </h2>
              <p className="text-base sm:text-lg text-[#666] leading-relaxed mb-3 sm:mb-4">
                ติดตามดูแลและเชื่อมต่อกับผู้สูงอายุในครอบครัว
              </p>
              
              {/* Features List */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm sm:text-base text-[#666]">
                  <div className="w-5 h-5 bg-[#ff9800] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 16 16" className="w-3 h-3 text-white">
                      <path d="M3 8 L6 11 L13 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span>ติดตามข้อมูลสุขภาพแบบเรียลไทม์</span>
                </div>
                <div className="flex items-center gap-2 text-sm sm:text-base text-[#666]">
                  <div className="w-5 h-5 bg-[#ff9800] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 16 16" className="w-3 h-3 text-white">
                      <path d="M3 8 L6 11 L13 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span>แชทและวิดีโอคอลกับพ่อแม่</span>
                </div>
                <div className="flex items-center gap-2 text-sm sm:text-base text-[#666]">
                  <div className="w-5 h-5 bg-[#ff9800] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 16 16" className="w-3 h-3 text-white">
                      <path d="M3 8 L6 11 L13 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span>รับแจ้งเตือนเมื่อมีเหตุฉุกเฉิน</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
            <span className="text-base sm:text-lg font-semibold text-[#ff9800]">
              เลือกโหมดนี้
            </span>
            <div className="w-10 h-10 bg-[#ff9800] rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </button>
      </div>

      {/* Footer Note */}
      <div className="mt-8 sm:mt-12 text-center px-4 pb-6">
        <p className="text-sm sm:text-base text-[#999]">
          คุณสามารถเปลี่ยนโหมดได้ภายหลังในการตั้งค่า
        </p>
      </div>
    </div>
  );
}
