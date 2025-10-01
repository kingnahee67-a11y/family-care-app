import { ArrowLeft, Send, Users, CheckCircle } from "lucide-react";
import { useState } from "react";

interface GroupMessageScreenProps {
  onNavigate: (screen: string) => void;
  message: string;
}

export function GroupMessageScreen({ onNavigate, message }: GroupMessageScreenProps) {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const familyMembers = [
    { id: 'anita', name: 'อนิตา', relationship: 'ลูกสาว', avatar: '👩', online: true },
    { id: 'somchai', name: 'สมชาย', relationship: 'ลูกชาย', avatar: '👨', online: true },
    { id: 'nongpui', name: 'น้องปุ๋ย', relationship: 'หลาน', avatar: '👧', online: false }
  ];

  const handleSendToAll = () => {
    setIsSending(true);
    
    // Simulate sending delay
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      
      // Auto redirect after showing success
      setTimeout(() => {
        onNavigate('family');
      }, 2000);
    }, 1500);
  };

  if (isSent) {
    return (
      <div className="min-h-screen bg-[#f0f8ff] flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-8 shadow-lg text-center max-w-sm w-full">
          <div className="w-20 h-20 mx-auto mb-6 bg-[#81c784] rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-2xl font-semibold text-[#333] mb-3">ส่งสำเร็จแล้ว!</h2>
          <p className="text-lg text-[#666] mb-6">
            ข้อความ "{message}" <br/>
            ส่งให้ครอบครัวทุกคนแล้ว
          </p>
          <button
            onClick={() => onNavigate('family')}
            className="w-full bg-[#4a90e2] text-white py-4 rounded-2xl font-semibold text-lg active:scale-95 transition-transform"
          >
            กลับหน้าแชท
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm border-b border-gray-100">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('family')}
            className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-6 h-6 text-[#333]" />
          </button>
          <div>
            <h1 className="text-2xl font-semibold text-[#333]">ส่งข้อความกลุ่ม</h1>
            <p className="text-base text-[#666]">ส่งให้ครอบครัวทุกคน</p>
          </div>
        </div>
      </div>

      <div className="flex-1 p-6">
        {/* Message Preview */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
          <h2 className="text-xl font-semibold text-[#333] mb-4">ข้อความที่จะส่ง</h2>
          <div className="bg-[#4a90e2] text-white p-4 rounded-2xl rounded-br-md">
            <p className="text-lg leading-relaxed">{message}</p>
            <p className="text-sm text-blue-100 mt-2">
              {new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>

        {/* Recipients */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-6 h-6 text-[#4a90e2]" />
            <h2 className="text-xl font-semibold text-[#333]">ส่งถึง</h2>
          </div>
          
          <div className="space-y-3">
            {familyMembers.map((member) => (
              <div key={member.id} className="flex items-center gap-4 p-3 bg-[#f8f9fa] rounded-2xl">
                <div className="relative">
                  <div className="w-14 h-14 bg-[#4a90e2] rounded-full flex items-center justify-center text-xl">
                    {member.avatar}
                  </div>
                  {member.online && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#81c784] rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-lg font-semibold text-[#333]">{member.name}</p>
                  <p className="text-base text-[#666]">
                    {member.relationship} • {member.online ? 'ออนไลน์' : 'ออฟไลน์'}
                  </p>
                </div>
                <div className="w-6 h-6 bg-[#81c784] rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Send Button */}
        <div className="space-y-4">
          <button
            onClick={handleSendToAll}
            disabled={isSending}
            className="w-full bg-[#81c784] text-white py-5 rounded-3xl font-semibold text-xl flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-transform disabled:opacity-50"
          >
            {isSending ? (
              <>
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                กำลังส่ง...
              </>
            ) : (
              <>
                <Send className="w-6 h-6" />
                ส่งข้อความให้ทุกคน
              </>
            )}
          </button>
          
          <button
            onClick={() => onNavigate('family')}
            className="w-full bg-white text-[#333] border-2 border-[#e0e0e0] py-4 rounded-3xl font-semibold text-lg active:scale-95 transition-transform flex items-center justify-center"
          >
            ยกเลิก
          </button>
        </div>

        {/* Info */}
        <div className="mt-6 bg-[#fff3e0] border border-[#ffb74d] rounded-2xl p-4">
          <p className="text-base text-[#333] text-center">
            💡 ข้อความจะถูกส่งไปยังแอปของลูกหลานทุกคน<br/>
            และจะแสดงเป็นการแจ้งเตือนเช่นกัน
          </p>
        </div>
      </div>
    </div>
  );
}