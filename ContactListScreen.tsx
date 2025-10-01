import { ArrowLeft, MessageCircle, Phone, Video, Heart, Clock, Users } from "lucide-react";

interface Contact {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  status: 'online' | 'offline' | 'busy';
  lastSeen?: string;
  relationship: string;
  unreadCount?: number;
}

interface ContactListScreenProps {
  onNavigate: (screen: string, contactId?: string) => void;
  onSelectContact: (contact: Contact) => void;
  mode: 'elderly' | 'family';
}

export function ContactListScreen({ onNavigate, onSelectContact, mode }: ContactListScreenProps) {
  const isElderly = mode === 'elderly';

  // ใช้ข้อมูลเดียวกันกับโหมดผู้สูงอายุ แต่ปรับมุมมองให้เหมาะสมกับลูกหลาน
  const contacts: Contact[] = isElderly ? [
    {
      id: 'anita',
      name: 'ลูกสาว (อนิตา)',
      avatar: '👩‍💼',
      phone: '089-123-4567',
      status: 'online',
      relationship: 'ลูกสาว',
      unreadCount: 2
    },
    {
      id: 'somchai',
      name: 'ลูกชาย (สมชาย)',
      avatar: '👨‍💻',
      phone: '081-987-6543',
      status: 'online',
      relationship: 'ลูกชาย'
    },
    {
      id: 'nongpui',
      name: 'หลานสาว (น้องปุ๋ย)',
      avatar: '👧',
      phone: '062-555-7890',
      status: 'offline',
      lastSeen: '2 ชั่วโมงที่แล้ว',
      relationship: 'หลานสาว'
    },
    {
      id: 'nephew',
      name: 'หลานชาย (น้องบิ๊ก)',
      avatar: '👦',
      phone: '063-999-1111',
      status: 'offline',
      lastSeen: '1 วันที่แล้ว',
      relationship: 'หลานชาย'
    }
  ] : [
    // โหมดลูกหลาน: ดูจากมุมมองลูกที่แชทกับครอบครัว (ใช้ ID เดียวกันกับโหมดผู้สูงอายุ)
    {
      id: 'parent1',
      name: 'คุณพ่อ',
      avatar: '👨‍🦲',
      phone: '089-123-4567',
      status: 'online',
      relationship: 'คุณพ่อ',
      unreadCount: 1
    },
    {
      id: 'parent2',
      name: 'คุณแม่',
      avatar: '👩‍🦳',
      phone: '081-987-6543',
      status: 'online',
      relationship: 'คุณแม่',
      unreadCount: 3
    },
    {
      id: 'anita',
      name: 'อนิตา',
      avatar: '👩',
      phone: '062-555-7890',
      status: 'offline',
      lastSeen: '30 นาทีที่แล้ว',
      relationship: 'น้องสาว'
    },
    {
      id: 'somchai',
      name: 'สมชาย',
      avatar: '👨',
      phone: '094-777-8888',
      status: 'online',
      relationship: 'พี่ชาย'
    },
    {
      id: 'nongpui',
      name: 'น้องปุ๋ย',
      avatar: '👧',
      phone: '063-999-1111',
      status: 'busy',
      relationship: 'ลูกสาว'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-[#81c784]';
      case 'busy': return 'bg-[#ffb74d]';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getStatusText = (contact: Contact) => {
    if (contact.status === 'online') return 'ออนไลน์';
    if (contact.status === 'busy') return 'ไม่ว่าง';
    if (contact.lastSeen) return `ออนไลน์ล่าสุด ${contact.lastSeen}`;
    return 'ออฟไลน์';
  };

  const handleContactSelect = (contact: Contact) => {
    onSelectContact(contact);
    // ไปหน้าแชทแยกของแต่ละคน (ใช้ระบบเดียวกันกับโหมดผู้สูงอายุ)
    onNavigate('individual-chat', contact.id);
  };

  const handleContactCall = (contact: Contact, e: React.MouseEvent) => {
    e.stopPropagation();
    onSelectContact(contact);
    onNavigate('call');
  };

  const handleContactVideoCall = (contact: Contact, e: React.MouseEvent) => {
    e.stopPropagation();
    onSelectContact(contact);
    onNavigate('videocall');
  };

  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      {/* Header */}
      <div className="bg-white p-4 shadow-lg sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate(isElderly ? 'family' : 'home')}
            className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-6 h-6 text-[#333]" />
          </button>
          
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-[#333]">
              {isElderly ? 'เลือกคุยกับใคร' : 'รายชื่อครอบครัว'}
            </h1>
            <p className="text-base text-[#666]">
              {contacts.filter(c => c.status === 'online').length} คน ออนไลน์
            </p>
          </div>

          <button
            onClick={() => onNavigate('add-friend')}
            className="w-12 h-12 bg-[#81c784] rounded-full flex items-center justify-center active:scale-95 transition-transform shadow-lg"
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <line x1="19" y1="8" x2="19" y2="14"/>
              <line x1="22" y1="11" x2="16" y2="11"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Favorites Section */}
      <div className="p-4 bg-white border-b border-gray-100">
        <h2 className="text-xl font-semibold text-[#333] mb-4">ติดต่อด่วน</h2>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {contacts.slice(0, 4).map((contact) => (
            <button
              key={`fav-${contact.id}`}
              onClick={() => handleContactSelect(contact)}
              className="flex-shrink-0 flex flex-col items-center gap-3 p-4 bg-[#f0f8ff] rounded-2xl min-w-[90px] active:scale-95 transition-transform border border-gray-100"
            >
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center text-2xl shadow-lg">
                  {contact.avatar}
                </div>
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 ${getStatusColor(contact.status)} rounded-full border-3 border-white`}></div>
                {contact.unreadCount && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#ff6b6b] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">{contact.unreadCount}</span>
                  </div>
                )}
              </div>
              <p className="text-base text-[#333] text-center font-semibold">
                {contact.name.includes('(') ? contact.name.split('(')[0].trim() : contact.name.split(' ')[0]}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* All Contacts List */}
      <div className="flex-1 bg-white">
        <div className="p-4">
          <h2 className="text-xl font-semibold text-[#333] mb-4">ครอบครัวทั้งหมด</h2>
        </div>
        
        <div className="space-y-2 px-4 pb-4">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              className="w-full p-4 bg-white hover:bg-[#f0f8ff] transition-colors rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4"
            >
              {/* Avatar with Status */}
              <button
                onClick={() => handleContactSelect(contact)}
                className="relative flex-shrink-0 active:scale-95 transition-transform"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center text-2xl shadow-lg">
                  {contact.avatar}
                </div>
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 ${getStatusColor(contact.status)} rounded-full border-3 border-white`}></div>
                {contact.unreadCount && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#ff6b6b] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">{contact.unreadCount}</span>
                  </div>
                )}
              </button>

              {/* Contact Info */}
              <button
                onClick={() => handleContactSelect(contact)}
                className="flex-1 text-left active:scale-98 transition-transform"
              >
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xl font-semibold text-[#333]">{contact.name}</h3>
                  {contact.unreadCount && (
                    <Heart className="w-5 h-5 text-[#ff6b6b]" />
                  )}
                </div>
                <p className="text-base text-[#666] mb-1">{contact.relationship}</p>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 ${getStatusColor(contact.status)} rounded-full`}></div>
                  <p className="text-base text-[#666]">{getStatusText(contact)}</p>
                </div>
              </button>

              {/* Action Buttons */}
              <div className="flex gap-2 flex-shrink-0">
                <button 
                  onClick={(e) => handleContactCall(contact, e)}
                  className="w-12 h-12 bg-[#81c784] rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                >
                  <Phone className="w-6 h-6 text-white" />
                </button>
                <button 
                  onClick={(e) => handleContactVideoCall(contact, e)}
                  className="w-12 h-12 bg-[#4a90e2] rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                >
                  <Video className="w-6 h-6 text-white" />
                </button>
                <button 
                  onClick={() => handleContactSelect(contact)}
                  className="w-12 h-12 bg-[#ff9800] rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                >
                  <MessageCircle className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Action */}
      <div className="p-4 bg-white border-t border-gray-100">
        <button 
          onClick={() => onNavigate('chat')}
          className="w-full bg-[#ff9800] text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 active:scale-95 transition-transform text-lg shadow-lg"
        >
          <Users className="w-6 h-6" />
          แชทกลุ่มครอบครัว
        </button>
      </div>
    </div>
  );
}