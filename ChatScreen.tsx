import { ArrowLeft, Phone, Video, MessageCircle, Heart, Users } from "lucide-react";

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

interface ChatScreenProps {
  onNavigate: (screen: string) => void;
  mode: 'elderly' | 'family';
  showUrgentMessage?: boolean;
  onDismissUrgentMessage?: () => void;
  selectedContact?: Contact | null;
}

export function ChatScreen({ onNavigate, mode }: ChatScreenProps) {
  const isElderly = mode === 'elderly';
  
  // Family contacts for elderly mode (show all family members)
  const familyContacts: Contact[] = isElderly ? [
    {
      id: 'anita',
      name: 'อนิตา',
      avatar: '👩',
      phone: '089-123-4567',
      status: 'online',
      relationship: 'ลูกสาว',
      unreadCount: 2
    },
    {
      id: 'somchai',
      name: 'สมชาย',
      avatar: '👨',
      phone: '081-987-6543',
      status: 'online',
      relationship: 'ลูกชาย',
      unreadCount: 1
    },
    {
      id: 'nongpui',
      name: 'น้องปุ๋ย',
      avatar: '👧',
      phone: '062-555-7890',
      status: 'offline',
      lastSeen: '2 ชั่วโมงท��่แล้ว',
      relationship: 'หลาน'
    },
    {
      id: 'nephew',
      name: 'น้องบิ๊ก',
      avatar: '👦',
      phone: '094-777-8888',
      status: 'busy',
      relationship: 'หลาน'
    }
  ] : [{
    id: '1',
    name: 'คุณพ่อ (สมชาย)',
    avatar: '👨‍🦲',
    phone: '089-123-4567',
    status: 'online',
    relationship: 'คุณพ่อ',
    unreadCount: 1
  }];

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
    if (isElderly) {
      onNavigate('individual-chat', contact.id);
    } else {
      alert(`ส่งข้อความให้ ${contact.name}`);
    }
  };

  const handleContactCall = (contact: Contact) => {
    onNavigate('call');
  };

  if (!isElderly) {
    // Family mode: Single contact interface (keep original design)
    const mainFamilyContact = familyContacts[0];
    return (
      <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
        {/* Header */}
        <div className="bg-white p-4 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('home')}
              className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center min-touch-target"
            >
              <ArrowLeft className="w-6 h-6 text-[#333]" />
            </button>
            
            <div className="flex-1">
              <h1 className="text-2xl font-semibold text-[#333]">แชทกับครอบครัว</h1>
              <p className="text-base text-[#666]">
                {mainFamilyContact.status === 'online' ? 'ออนไลน์' : 'ออฟไลน์'}
              </p>
            </div>
          </div>
        </div>

        {/* Single Family Contact */}
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="w-full max-w-sm">
            <div className="bg-[#f0f8ff] p-6 rounded-3xl border border-gray-100 shadow-sm">
              {/* Contact Info */}
              <div className="text-center mb-6">
                {/* Avatar with Status */}
                <div className="relative mx-auto mb-4" style={{ width: 'fit-content' }}>
                  <div className="w-24 h-24 bg-[#4a90e2] rounded-full flex items-center justify-center text-4xl">
                    {mainFamilyContact.avatar}
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-6 h-6 ${getStatusColor(mainFamilyContact.status)} rounded-full border-3 border-white`}></div>
                  {mainFamilyContact.unreadCount && (
                    <div className="absolute -top-1 -right-1 w-8 h-8 bg-[#ff6b6b] rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">{mainFamilyContact.unreadCount}</span>
                    </div>
                  )}
                </div>

                {/* Contact Details */}
                <div className="mb-6">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <h2 className="text-2xl font-semibold text-[#333]">
                      {mainFamilyContact.name}
                    </h2>
                    {mainFamilyContact.unreadCount && (
                      <Heart className="w-6 h-6 text-[#ff6b6b]" />
                    )}
                  </div>
                  <p className="text-lg text-[#666] mb-2">
                    {mainFamilyContact.relationship}
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    <div className={`w-3 h-3 ${getStatusColor(mainFamilyContact.status)} rounded-full`}></div>
                    <p className="text-base text-[#666]">
                      {getStatusText(mainFamilyContact)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={() => handleContactCall(mainFamilyContact)}
                  className="w-full bg-[#81c784] text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 min-touch-target active:scale-95 transition-transform text-lg"
                >
                  <Phone className="w-6 h-6" />
                  โทรหา
                </button>
                <button
                  onClick={() => handleContactSelect(mainFamilyContact)}
                  className="w-full bg-[#4a90e2] text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 min-touch-target active:scale-95 transition-transform text-lg"
                >
                  <MessageCircle className="w-6 h-6" />
                  ส่งข้อความ
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="p-4 bg-white border-t border-gray-100">
          <div className="text-center">
            <p className="text-base text-[#666] mb-1">
              กดปุ่ม "โทรหา" เพื่อโทรหาคุณพ่อ
            </p>
            <p className="text-sm text-[#999]">
              หรือกดปุ่ม "ส่งข้อความ" เพื่อส่งข้อความ
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Elderly mode: Contact list interface (like ContactListScreen)
  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      {/* Header */}
      <div className="bg-white p-4 shadow-lg sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('family')}
            className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center min-touch-target"
          >
            <ArrowLeft className="w-6 h-6 text-[#333]" />
          </button>
          
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-[#333]">แชทกลุ่มครอบครัว</h1>
            <p className="text-base text-[#666]">
              {familyContacts.filter(c => c.status === 'online').length} คน ออนไลน์
            </p>
          </div>
        </div>
      </div>

      {/* Favorites Section */}
      <div className="p-4 bg-white border-b border-gray-100">
        <h2 className="text-xl font-semibold text-[#333] mb-4">ติดต่อด่วน</h2>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {familyContacts.slice(0, 3).map((contact) => (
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
                {contact.name}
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
          {familyContacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => handleContactSelect(contact)}
              className="w-full p-4 bg-white hover:bg-[#f0f8ff] transition-colors rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 active:scale-98"
            >
              {/* Avatar with Status */}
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

              {/* Contact Info */}
              <div className="flex-1 text-left">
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
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleContactCall(contact);
                  }}
                  className="w-12 h-12 bg-[#81c784] rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                >
                  <Phone className="w-6 h-6 text-white" />
                </button>
                <div className="w-12 h-12 bg-[#4a90e2] rounded-full flex items-center justify-center shadow-lg">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Action - Group Features */}
      <div className="p-4 bg-white border-t border-gray-100 space-y-3">
        <button 
          onClick={() => onNavigate('group-message', 'สวัสดีทุกคน')}
          className="w-full bg-[#ff9800] text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 active:scale-95 transition-transform text-lg shadow-lg"
        >
          <Users className="w-6 h-6" />
          ส่งข้อความให้ทุกคน
        </button>
      </div>
    </div>
  );
}