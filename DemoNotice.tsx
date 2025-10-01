interface DemoNoticeProps {
  onClose: () => void;
}

export function DemoNotice({ onClose }: DemoNoticeProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center">
            <svg viewBox="0 0 64 64" className="w-8 h-8 text-white">
              <circle cx="32" cy="20" r="6" fill="currentColor"/>
              <path d="M20 40 Q32 28 44 40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none"/>
              <circle cx="20" cy="40" r="4" fill="currentColor"/>
              <circle cx="32" cy="32" r="4" fill="currentColor"/>
              <circle cx="44" cy="40" r="4" fill="currentColor"/>
            </svg>
          </div>
          
          <h2 className="text-xl font-semibold text-[#333] mb-3">Family Care Demo</h2>
          
          <div className="text-left space-y-2 mb-6">
            <p className="text-sm text-[#666]">🔹 <strong>รหัส OTP:</strong> ใส่ 6 หลักใดๆ</p>
            <p className="text-sm text-[#666]">🔹 <strong>ข้อมูล:</strong> บันทึกใน localStorage</p>
            <p className="text-sm text-[#666]">🔹 <strong>Real-time:</strong> จำลองการทำงาน</p>
            <p className="text-sm text-[#666]">🔹 <strong>ครอบครัว:</strong> สามารถทดสอบทั้ง 2 โหมด</p>
          </div>
          
          <button
            onClick={onClose}
            className="w-full bg-[#4a90e2] text-white py-3 rounded-xl font-medium"
          >
            เข้าใจแล้ว เริ่มใช้งาน
          </button>
        </div>
      </div>
    </div>
  );
}