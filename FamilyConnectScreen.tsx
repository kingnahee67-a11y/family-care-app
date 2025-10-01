import { useState, useEffect } from "react";
import { ArrowLeft, MessageCircle, Phone, Video, Users } from "lucide-react";
import { BottomNavigation } from "./BottomNavigation";
import { getFamilyConnections, type User, type FamilyConnection } from "../lib/supabase-demo";

interface FamilyMember {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  online: boolean;
  unreadCount?: number;
  lastMessage?: string;
  lastMessageTime?: string;
}

interface FamilyConnectScreenProps {
  onNavigate: (screen: string, contactId?: string) => void;
  currentUser?: User | null;
}

export function FamilyConnectScreen({ onNavigate, currentUser }: FamilyConnectScreenProps) {
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load real family connections
  useEffect(() => {
    const loadFamilyConnections = async () => {
      if (!currentUser) {
        setIsLoading(false);
        return;
      }

      try {
        const { data, error } = await getFamilyConnections(currentUser.id);
        if (!error && data) {
          // Convert FamilyConnection to FamilyMember format
          const members: FamilyMember[] = data
            .filter(conn => conn.status === 'accepted')
            .map(conn => ({
              id: conn.elderly_user_id === currentUser.id ? conn.family_user_id : conn.elderly_user_id,
              name: conn.relationship,
              phone: '***-***-****', // Hide phone for privacy
              avatar: getAvatarForRelationship(conn.relationship),
              online: Math.random() > 0.3, // Random online status for demo
              unreadCount: Math.random() > 0.7 ? Math.floor(Math.random() * 3) + 1 : undefined,
              lastMessage: getRandomMessage(),
              lastMessageTime: getRandomTime()
            }));
          setFamilyMembers(members);
        }
      } catch (error) {
        console.error('Error loading family connections:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadFamilyConnections();
  }, [currentUser]);

  // Default demo members if no real connections
  const defaultFamilyMembers: FamilyMember[] = [
    { 
      id: 'anita',
      name: 'อนิตา', 
      phone: '089-xxx-xxxx', 
      avatar: '👩', 
      online: true,
      unreadCount: 2,
      lastMessage: 'แม่สบายดีมั้ยคะ วันนี้อากาศร้อน',
      lastMessageTime: '09:30'
    },
    { 
      id: 'somchai',
      name: 'สมชาย', 
      phone: '081-xxx-xxxx', 
      avatar: '👨', 
      online: true,
      unreadCount: 1,
      lastMessage: 'วันเสาร์ผมจะไปหาแม่นะครับ',
      lastMessageTime: '10:35'
    },
    { 
      id: 'nongpui',
      name: 'น้องปุ๋ย', 
      phone: '098-xxx-xxxx', 
      avatar: '👧', 
      online: false,
      lastMessage: 'คิดถึงย่านะคะ ❤️',
      lastMessageTime: 'เมื่อวาน'
    },
  ];

  const getAvatarForRelationship = (relationship: string): string => {
    const avatarMap: { [key: string]: string } = {
      'ลูกชาย': '👨',
      'ลูกสาว': '👩',
      'หลานชาย': '👦',
      'หลานสาว': '👧',
      'คุณพ่อ': '👨‍🦲',
      'คุณแม่': '👩‍🦳',
      'ปู่/ตา': '👴',
      'ย่า/ยาย': '👵',
      'เพื่อน': '👤'
    };
    return avatarMap[relationship] || '👤';
  };

  const getRandomMessage = (): string => {
    const messages = [
      'สวัสดีครับ/ค่ะ',
      'วันนี้อย่าลืมทานยานะ',
      'อากาศร้อน ดูแลสุขภาพด้วยนะ',
      'คิดถึงมากเลย',
      'ได้เวลาออกกำลังกายแล้ว',
      'แตะเพื่อเริ่มแชท'
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  };

  const getRandomTime = (): string => {
    const times = ['09:30', '10:15', '11:45', '13:20', '14:10', '15:30'];
    return times[Math.floor(Math.random() * times.length)];
  };

  // Use real family members if available, otherwise use demo data
  const displayMembers = familyMembers.length > 0 ? familyMembers : defaultFamilyMembers;

  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      <div className="flex-1 pb-24">
        {/* Header */}
        <div className="bg-white p-4 shadow-sm sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('home')}
              className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <ArrowLeft className="w-6 h-6 text-[#333]" />
            </button>
            <div>
              <h1 className="text-2xl font-semibold text-[#333]">แชทครอบครัว</h1>
              <p className="text-base text-[#666]">เลือกคนที่จะแชท</p>
            </div>
          </div>
        </div>

        {/* Chat List */}
        <div className="p-4">
          {isLoading ? (
            <div className="text-center py-8">
              <div className="w-8 h-8 border-2 border-[#4a90e2] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-[#666]">กำลังโหลดรายชื่อ...</p>
            </div>
          ) : displayMembers.length === 0 ? (
            <div className="text-center py-8 bg-white rounded-2xl p-6">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-[#666] text-lg mb-4">ยังไม่มีเพื่อนในครอบครัว</p>
              <p className="text-[#999] text-sm mb-6">เพิ่มเพื่อนใหม่เพื่อเริ่มแชท</p>
              <button
                onClick={() => onNavigate('add-friend')}
                className="bg-[#81c784] text-white px-6 py-3 rounded-2xl font-medium active:scale-95 transition-transform"
              >
                เพิ่มเพื่อนเลย
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {displayMembers.map((member) => (
                <div
                  key={member.id}
                  className="w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all flex items-center gap-4"
                >
                  <div 
                    onClick={() => onNavigate('individual-chat', member.id)}
                    className="flex items-center gap-4 flex-1 cursor-pointer active:scale-98 transition-transform"
                  >
                    <div className="relative">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center text-2xl shadow-lg">
                        {member.avatar}
                      </div>
                      {member.online && (
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#81c784] rounded-full border-3 border-white shadow-sm"></div>
                      )}
                      {member.unreadCount && member.unreadCount > 0 && (
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#ff6b6b] rounded-full flex items-center justify-center shadow-sm">
                          <span className="text-white text-sm font-bold">{member.unreadCount}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 text-left min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-xl font-semibold text-[#333] truncate">{member.name}</h3>
                        <span className="text-sm text-[#999] whitespace-nowrap ml-2">{member.lastMessageTime}</span>
                      </div>
                      <p className="text-base text-[#666] truncate leading-relaxed">
                        {member.lastMessage || 'แตะเพื่อเริ่มแชท'}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <div className={`w-2 h-2 rounded-full ${member.online ? 'bg-[#81c784]' : 'bg-gray-400'}`}></div>
                        <span className="text-sm text-[#999]">
                          {member.online ? 'ออนไลน์' : 'ออฟไลน์'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={() => onNavigate('call', member.id)}
                      className="w-12 h-12 bg-[#81c784] rounded-full flex items-center justify-center active:scale-95 transition-transform shadow-lg"
                    >
                      <Phone className="w-6 h-6 text-white" />
                    </button>
                    <button 
                      onClick={() => onNavigate('videocall', member.id)}
                      className="w-12 h-12 bg-[#4a90e2] rounded-full flex items-center justify-center active:scale-95 transition-transform shadow-lg"
                    >
                      <Video className="w-6 h-6 text-white" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Group Actions */}
          <div className="mt-6 space-y-3">
            <button
              onClick={() => onNavigate('add-friend')}
              className="w-full bg-[#81c784] text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-transform"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <line x1="19" y1="8" x2="19" y2="14"/>
                <line x1="22" y1="11" x2="16" y2="11"/>
              </svg>
              เพิ่มเพื่อนใหม่
            </button>
            
            <button
              onClick={() => onNavigate('chat')}
              className="w-full bg-[#ff9800] text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-transform"
            >
              <MessageCircle className="w-6 h-6" />
              แชทกลุ่มครอบครัว
            </button>
          </div>


        </div>
      </div>

      <BottomNavigation currentScreen="family" onNavigate={onNavigate} mode="elderly" />
    </div>
  );
}
