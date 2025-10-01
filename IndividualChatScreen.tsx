import { ArrowLeft, Phone, Video, Send, Smile, Mic, MoreHorizontal } from "lucide-react";
import { useState, useEffect } from "react";

interface Message {
  id: string;
  type: 'sent' | 'received';
  text: string;
  time: string;
  sender?: string;
}

interface FamilyMember {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
  relationship: string;
}

interface IndividualChatScreenProps {
  onNavigate: (screen: string) => void;
  contactId: string;
}

export function IndividualChatScreen({ onNavigate, contactId }: IndividualChatScreenProps) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);

  // Family members data (รองรับทั้งโหมดผู้สูงอายุและลูกหลาน)
  const familyMembers: Record<string, FamilyMember> = {
    anita: {
      id: 'anita',
      name: 'อนิตา',
      avatar: '👩',
      online: true,
      relationship: 'ลูกสาว'
    },
    somchai: {
      id: 'somchai', 
      name: 'สมชาย',
      avatar: '👨',
      online: true,
      relationship: 'ลูกชาย'
    },
    nongpui: {
      id: 'nongpui',
      name: 'น้องปุ๋ย',
      avatar: '👧',
      online: false,
      relationship: 'หลาน'
    },
    nephew: {
      id: 'nephew',
      name: 'น้องบิ๊ก',
      avatar: '👦',
      online: false,
      relationship: 'หลาน'
    },
    parent1: {
      id: 'parent1',
      name: 'คุณพ่อ',
      avatar: '👨‍🦲',
      online: true,
      relationship: 'คุณพ่อ'
    },
    parent2: {
      id: 'parent2',
      name: 'คุณแม่',
      avatar: '👩‍🦳',
      online: true,
      relationship: 'คุณแม่'
    }
  };

  // Initial messages for each contact (รองรับทั้งโหมดผู้สูงอายุและลูกหลาน)
  const initialMessages: Record<string, Message[]> = {
    anita: [
      { id: '1', type: 'received', text: 'สวัสดีค่ะแม่ วันนี้สบายดีมั้ยคะ', time: '08:30', sender: 'อนิตา' },
      { id: '2', type: 'sent', text: 'สบายดีลูก แม่พึ่งตื่นเอง', time: '08:45' },
      { id: '3', type: 'received', text: 'แม่สบายดีมั้ยคะ วันนี้อากาศร้อน อย่าลืมดื่มน้ำเยอะๆ นะคะ', time: '09:30', sender: 'อนิตา' },
      { id: '4', type: 'sent', text: 'ขอบใจลูกนะ แม่จะระวัง', time: '09:32' },
    ],
    somchai: [
      { id: '1', type: 'received', text: 'สวัสดีครับแม่ วันนี้อยากอะไรไหมครับ', time: '10:30', sender: 'สมชาย' },
      { id: '2', type: 'sent', text: 'สบายดีลูก อยากให้มาเยี่ยมแม่บ้าง', time: '10:32' },
      { id: '3', type: 'received', text: 'ได้ครับแม่ วันเสาร์ผมจะไปหาแม่นะครับ จะซื้อของอร่อยไปให้', time: '10:35', sender: 'สมชาย' },
      { id: '4', type: 'sent', text: 'ดีใจมาก รอลูกนะ', time: '10:37' },
    ],
    nongpui: [
      { id: '1', type: 'received', text: 'สวัสดีค่ะย่า คิดถึงย่ามากเลยค่ะ', time: 'เมื่อวาน', sender: 'น้องปุ๋ย' },
      { id: '2', type: 'sent', text: 'ย่าก็คิดถึงหลานเหมือนกัน', time: 'เมื่อวาน' },
      { id: '3', type: 'received', text: 'คิดถึงย่านะคะ ❤️ วันหยุดจะไปหาย่า', time: 'เมื่อวาน', sender: 'น้องปุ๋ย' },
    ],
    nephew: [
      { id: '1', type: 'received', text: 'สวัสดีครับย่า ผมคิดถึงย่ามากเลยครับ', time: 'เมื่อวาน', sender: 'น้องบิ๊ก' },
      { id: '2', type: 'sent', text: 'ย่าก็คิดถึงหลานเหมือนกัน', time: 'เมื่อวาน' },
      { id: '3', type: 'received', text: 'วันหยุดผมจะไปเยี่ยมย่านะครับ', time: 'เมื่อวาน', sender: 'น้องบิ๊ก' },
    ],
    parent1: [
      { id: '1', type: 'sent', text: 'สวัสดีครับพ่อ วันนี้สบายดีมั้ยครับ', time: '09:00' },
      { id: '2', type: 'received', text: 'สบายดีลูก พ่อพึ่งตื่นเหมือนกัน', time: '09:15', sender: 'คุณพ่อ' },
      { id: '3', type: 'sent', text: 'วันนี้อากาศร้อนนะครับ พ่อดูแลสุขภาพด้วยนะครับ', time: '09:30' },
      { id: '4', type: 'received', text: 'ขอบใจลูก พ่อจะระวัง', time: '09:32', sender: 'คุณพ่อ' },
    ],
    parent2: [
      { id: '1', type: 'sent', text: 'สวัสดีค่ะแม่ วันนี้อย่าลืมทานยานะคะ', time: '08:00' },
      { id: '2', type: 'received', text: 'ขอบใจลูก แม่ทานแล้วค่ะ', time: '08:30', sender: 'คุณแม่' },
      { id: '3', type: 'sent', text: 'ดีใจที่ได้ยินค่ะ หิวไข้มีอะไรบอกนะคะ', time: '08:45' },
      { id: '4', type: 'received', text: 'รู้แล้วลูก รักลูกนะ', time: '09:00', sender: 'คุณแม่' },
    ]
  };

  const currentContact = familyMembers[contactId];

  useEffect(() => {
    if (initialMessages[contactId]) {
      setMessages([...initialMessages[contactId]]);
    }
  }, [contactId]);

  const quickMessages = {
    anita: ['สบายดีมั้ยลูก', 'คิดถึงนะ', 'รักลูก', 'ขอบใจลูก'],
    somchai: ['สบายดีมั้ยลูก', 'มาเยี่ยมแม่บ้าง', 'คิดถึงนะ', 'รักลูก'],
    nongpui: ['คิดถึงหลานนะ', 'เรียนหนังสือดีๆ', 'รักหลาน', 'สบายดีมั้ยหลาน'],
    nephew: ['คิดถึงหลานนะ', 'เรียนหนังสือดีๆ', 'รักหลาน', 'สบายดีมั้ยหลาน'],
    parent1: ['สบายดีมั้ยครับพ่อ', 'ดูแลสุขภาพด้วยนะครับ', 'คิดถึงพ่อ', 'รักพ่อนะครับ'],
    parent2: ['สบายดีมั้ยคะแม่', 'อย่าลืมทานยานะคะ', 'คิดถึงแม่', 'รักแม่นะคะ']
  };

  const handleSendMessage = (text: string) => {
    if (text.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        type: 'sent',
        text: text.trim(),
        time: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, newMessage]);
      setMessage('');

      // Simulate response after a short delay based on contact
      setTimeout(() => {
        const responses: Record<string, string[]> = {
          anita: [
            'ได้รับค่ะแม่ ขอบคุณนะคะ',
            'รู้แล้วค่ะ แม่ดูแลสุขภาพด้วยนะคะ',
            'อนิตาเข้าใจแล้วค่ะ',
            'โอเคค่ะแม่ รักแม่นะคะ',
            'ขอบคุณที่บอกนะคะ'
          ],
          somchai: [
            'ได้รับครับแม่',
            'ขอบคุณครับ ผมจะจำไว้',
            'รู้แล้วครับแม่ จะดูแลแม่',
            'โอเคครับ แม่พักผ่อนเยอะๆ นะครับ',
            'เข้าใจแล้วครับแม่'
          ],
          nongpui: [
            'รู้แล้วค่ะย่า ❤️',
            'ขอบคุณย่านะคะ',
            'โอเคค่ะ คิดถึงย่ามากเลย',
            'ได้เลยค่ะ รักย่านะคะ',
            'เข้าใจแล้วค่ะย่า'
          ],
          nephew: [
            'รู้แล้วครับย่า ❤️',
            'ขอบคุณย่านะครับ',
            'โอเคครับ คิดถึงย่ามากเลย',
            'ได้เลยครับ รักย่านะครับ',
            'เข้าใจแล้วครับย่า'
          ],
          parent1: [
            'ได้รับครับลูก ขอบคุณนะ',
            'รู้แล้วครับ พ่อจะดูแลสุขภาพ',
            'โอเคครับลูก พ่อเข้าใจแล้ว',
            'ขอบคุณที่เป็นห่วงนะลูก',
            'รักลูกนะครับ'
          ],
          parent2: [
            'ได้รับค่ะลูก ขอบคุณนะ',
            'รู้แล้วค่ะ แม่จะดูแลสุขภาพ',
            'โอเคค่ะลูก แม่เข้าใจแล้ว',
            'ขอบคุณที่เป็นห่วงนะลูก',
            'รักลูกนะคะ'
          ]
        };
        
        const contactResponses = responses[contactId] || responses.anita;
        const randomResponse = contactResponses[Math.floor(Math.random() * contactResponses.length)];
        
        const responseMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: 'received',
          text: randomResponse,
          time: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }),
          sender: currentContact?.name
        };
        setMessages(prev => [...prev, responseMessage]);
      }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5 seconds
    }
  };

  if (!currentContact) {
    return (
      <div className="min-h-screen bg-[#f0f8ff] flex items-center justify-center">
        <p className="text-xl text-[#666]">ไม่พบข้อมูลผู้ติดต่อ</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      {/* Header */}
      <div className="bg-white p-4 shadow-lg sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('family')}
            className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-6 h-6 text-[#333]" />
          </button>
          
          <div className="flex items-center gap-3 flex-1">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center text-2xl shadow-lg">
                {currentContact.avatar}
              </div>
              {currentContact.online && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#81c784] rounded-full border-3 border-white"></div>
              )}
            </div>
            <div>
              <h1 className="text-xl font-semibold text-[#333]">{currentContact.name}</h1>
              <p className="text-base text-[#666]">
                {currentContact.online ? '🟢 ออนไลน์' : '🔘 ออฟไลน์'} • {currentContact.relationship}
              </p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={() => onNavigate('call')}
              className="w-12 h-12 bg-[#81c784] rounded-full flex items-center justify-center active:scale-95 transition-transform shadow-lg"
            >
              <Phone className="w-6 h-6 text-white" />
            </button>
            <button 
              onClick={() => onNavigate('videocall')}
              className="w-12 h-12 bg-[#4a90e2] rounded-full flex items-center justify-center active:scale-95 transition-transform shadow-lg"
            >
              <Video className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto" style={{ height: 'calc(100vh - 240px)' }}>
        <div className="space-y-4 pb-4">
          {messages.map((msg, index) => (
            <div key={msg.id} className={`flex ${msg.type === 'sent' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-5 py-3 rounded-2xl shadow-sm ${
                msg.type === 'sent' 
                  ? 'bg-[#4a90e2] text-white rounded-br-sm' 
                  : 'bg-white text-[#333] rounded-bl-sm border border-gray-100'
              }`}>
                {msg.type === 'received' && msg.sender && (
                  <p className="text-sm font-semibold mb-1 text-[#4a90e2]">{msg.sender}</p>
                )}
                <p className="text-lg leading-relaxed">{msg.text}</p>
                <p className={`text-sm mt-2 ${msg.type === 'sent' ? 'text-blue-100' : 'text-[#999]'}`}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Messages */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="mb-4">
          <p className="text-base font-semibold text-[#333] mb-3">ข้อความด่วน</p>
          <div className="grid grid-cols-2 gap-2">
            {quickMessages[contactId as keyof typeof quickMessages]?.map((quickMsg, index) => (
              <button
                key={index}
                onClick={() => handleSendMessage(quickMsg)}
                className="bg-[#f0f8ff] hover:bg-[#e1f5fe] border border-[#e0e0e0] rounded-xl p-3 text-base text-[#333] transition-all active:scale-95 font-medium"
              >
                {quickMsg}
              </button>
            ))}
          </div>
        </div>

        {/* Message Input */}
        <div className="bg-[#f8f9fa] rounded-2xl p-3 border border-gray-200">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="พิมพ์ข้อความ..."
              className="flex-1 px-4 py-3 text-lg bg-white rounded-xl border border-gray-200 focus:border-[#4a90e2] outline-none transition-colors"
              onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage(message)}
            />
            
            <button 
              onClick={() => handleSendMessage(message)}
              disabled={!message.trim()}
              className="w-14 h-14 bg-[#4a90e2] rounded-full flex items-center justify-center active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              <Send className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}