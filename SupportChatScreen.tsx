import { useState } from "react";

// Custom SVG Icons for support chat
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

const SendIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className}>
    {/* Paper plane */}
    <path 
      d="M8 32 L56 16 L32 48 L24 32 L8 32 Z" 
      fill="currentColor"
    />
    <path 
      d="M24 32 L56 16" 
      stroke="white" 
      strokeWidth="2" 
      strokeLinecap="round"
    />
  </svg>
);

const SupportIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className}>
    {/* Support person with headset */}
    <circle cx="32" cy="20" r="8" fill="currentColor"/>
    {/* Body */}
    <path 
      d="M20 36 Q20 32 24 32 L40 32 Q44 32 44 36 L44 48 L20 48 Z" 
      fill="currentColor"
    />
    {/* Headset */}
    <path 
      d="M24 16 Q24 12 28 12 L36 12 Q40 12 40 16 L40 20" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round"
      fill="none"
    />
    {/* Microphone */}
    <rect x="42" y="18" width="4" height="6" rx="2" fill="currentColor"/>
  </svg>
);

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'support';
  timestamp: string;
}

interface SupportChatScreenProps {
  onNavigate: (screen: string) => void;
}

export function SupportChatScreen({ onNavigate }: SupportChatScreenProps) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'สวัสดีครับ ยินดีต้อนรับสู่ฝ่ายสนับสนุน Family Care มีอะไรให้ช่วยเหลือไหมครับ',
      sender: 'support',
      timestamp: '14:30'
    }
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: message.trim(),
        sender: 'user',
        timestamp: new Date().toLocaleTimeString('th-TH', { 
          hour: '2-digit', 
          minute: '2-digit' 
        })
      };
      
      setMessages(prev => [...prev, newMessage]);
      setMessage('');
      
      // Simulate support response after 2 seconds
      setTimeout(() => {
        const supportResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: 'ขอบคุณสำหรับข้อความครับ ทีมงานจะติดต่อกลับไปในเร็วๆ นี้',
          sender: 'support',
          timestamp: new Date().toLocaleTimeString('th-TH', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })
        };
        setMessages(prev => [...prev, supportResponse]);
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-[#e0e0e0] p-4 shadow-sm">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('help')}
            className="w-12 h-12 bg-[#f0f0f0] rounded-full flex items-center justify-center"
          >
            <ArrowLeftIcon className="w-6 h-6 text-[#333]" />
          </button>
          <div className="flex items-center gap-3 flex-1">
            <div className="w-12 h-12 bg-[#4a90e2] rounded-full flex items-center justify-center">
              <SupportIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-[#333]">ติดต่อฝ่ายสนับสนุน</h1>
              <p className="text-sm text-[#666]">ทีมช่วยเหลือ ออนไลน์</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl p-4 ${
                msg.sender === 'user'
                  ? 'bg-[#4a90e2] text-white'
                  : 'bg-white text-[#333] border border-[#e0e0e0]'
              }`}
            >
              <p className="text-lg leading-relaxed">{msg.text}</p>
              <p className={`text-sm mt-2 ${
                msg.sender === 'user' ? 'text-blue-100' : 'text-[#666]'
              }`}>
                {msg.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-[#e0e0e0] p-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="พิมพ์ข้อความของคุณ..."
            className="flex-1 px-4 py-3 border border-[#e0e0e0] rounded-2xl text-lg focus:outline-none focus:border-[#4a90e2] prevent-zoom"
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          <button
            onClick={handleSendMessage}
            disabled={!message.trim()}
            className="w-12 h-12 bg-[#4a90e2] rounded-2xl flex items-center justify-center disabled:bg-gray-300 transition-colors"
          >
            <SendIcon className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}