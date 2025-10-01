import { ArrowLeft, Bell, Palette, Volume2, RefreshCw } from "lucide-react";
import { BottomNavigation } from "./BottomNavigation";

interface User {
  id: string;
  name: string;
  phone: string;
  createdAt: string;
  lastLoginAt: string;
}

interface SettingsScreenProps {
  onNavigate: (screen: string) => void;
  mode: 'elderly' | 'family';
  onSwitchMode: () => void;
  notificationSettings: {
    exercise: boolean;
    checkup: boolean;
  };
  onNotificationToggle: (type: 'exercise' | 'checkup', enabled: boolean) => void;
  currentUser: User | null;
  onLogout: () => void;
}

export function SettingsScreen({ onNavigate, mode, onSwitchMode, notificationSettings, onNotificationToggle, currentUser, onLogout }: SettingsScreenProps) {
  const isElderly = mode === 'elderly';
  
  const getAllUsers = () => {
    try {
      const users = localStorage.getItem('family-care-users');
      return users ? JSON.parse(users) : [];
    } catch (error) {
      return [];
    }
  };
  
  const allUsers = getAllUsers();
  const settingsGroups = [
    {
      title: 'การแจ้งเตือน',
      icon: Bell,
      items: [
        { 
          label: 'เตือนออกกำลังกาย', 
          value: notificationSettings.exercise ? 'เปิด' : 'ปิด',
          type: 'exercise' as const,
          enabled: notificationSettings.exercise
        },
        { 
          label: 'เตือนตรวจสุขภาพ', 
          value: notificationSettings.checkup ? 'เปิด' : 'ปิด',
          type: 'checkup' as const,
          enabled: notificationSettings.checkup
        },
      ]
    },
    {
      title: 'การแสดงผล',
      icon: Palette,
      items: [
        { label: 'ขนาดตัวอักษร', value: 'ใหญ่' },
        { label: 'ความสว่าง', value: '80%' },
        { label: 'โหมดกลางคืน', value: 'ปิด' },
      ]
    },
    {
      title: 'เสียง',
      icon: Volume2,
      items: [
        { label: 'เสียงแจ้งเตือน', value: '70%' },
        { label: 'เสียงวิดีโอ', value: '80%' },
        { label: 'เสียงโทรศัพท์', value: '90%' },
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      <div className="flex-1 p-6 pb-32">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8 pt-8">
        <button
          onClick={() => onNavigate('home')}
          className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
        >
          <ArrowLeft className="w-6 h-6 text-[#333]" />
        </button>
        <h1 className={`font-semibold text-[#333] ${isElderly ? 'text-4xl' : 'text-3xl'}`}>ตั้งค่า</h1>
      </div>

      {/* User Info - ด้านบนสุด */}
      {currentUser && (
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl text-white font-semibold">
                {currentUser.name.charAt(0)}
              </span>
            </div>
            <h3 className={`font-semibold text-[#333] mb-2 ${isElderly ? 'text-2xl' : 'text-xl'}`}>
              {currentUser.name}
            </h3>
            <p className={`text-[#666] mb-2 ${isElderly ? 'text-lg' : 'text-base'}`}>
              {currentUser.phone}
            </p>
            <p className={`text-[#999] text-sm ${isElderly ? 'text-base' : 'text-sm'}`}>
              สมาชิกตั้งแต่ {new Date(currentUser.createdAt).toLocaleDateString('th-TH')}
            </p>
          </div>
        </div>
      )}

      {/* All Members List - อันดับที่สอง */}
      {allUsers.length > 1 && (
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
          <h3 className={`font-semibold text-[#333] mb-4 ${isElderly ? 'text-2xl' : 'text-xl'}`}>
            สมาชิกทั้งหมด ({allUsers.length} คน)
          </h3>
          <div className="space-y-3">
            {allUsers.map((user: User) => (
              <div 
                key={user.id}
                className={`flex items-center gap-3 p-3 rounded-2xl ${
                  currentUser?.id === user.id ? 'bg-[#e8f5e8] border border-[#81c784]' : 'bg-gray-50'
                }`}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">
                    {user.name.charAt(0)}
                  </span>
                </div>
                <div className="flex-1">
                  <p className={`font-semibold text-[#333] ${isElderly ? 'text-lg' : 'text-base'}`}>
                    {user.name}
                    {currentUser?.id === user.id && (
                      <span className="ml-2 text-[#81c784] text-sm">(คุณ)</span>
                    )}
                  </p>
                  <p className={`text-[#666] ${isElderly ? 'text-base' : 'text-sm'}`}>
                    {user.phone}
                  </p>
                  <p className="text-[#999] text-xs">
                    สมาชิกตั้งแต่ {new Date(user.createdAt).toLocaleDateString('th-TH')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mode Switch */}
      <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-[#ff9800] rounded-full flex items-center justify-center">
            <RefreshCw className="w-6 h-6 text-white" />
          </div>
          <h2 className={`font-semibold text-[#333] ${isElderly ? 'text-2xl' : 'text-xl'}`}>
            โหมดการใช้งาน
          </h2>
        </div>
        
        <div className="p-4 bg-[#f8f9fa] rounded-2xl mb-4">
          <p className={`text-[#333] mb-2 ${isElderly ? 'text-xl' : 'text-lg'}`}>
            โหมดปัจจุบัน: <span className="font-semibold">
              {isElderly ? 'ผู้สูงอายุ' : 'ลูกหลาน'}
            </span>
          </p>
          <p className={`text-[#666] ${isElderly ? 'text-lg' : 'text-base'}`}>
            {isElderly 
              ? 'โหมดสำหรับผู้สูงอายุ - ตัวอักษรใหญ่ ใช้งานง่าย'
              : 'โหมดสำหรับลูกหลาน - ดูแลสุขภาพพ่อแม่'
            }
          </p>
        </div>
        
        <button
          onClick={onSwitchMode}
          className={`w-full bg-[#ff9800] text-white rounded-2xl font-semibold shadow-lg active:scale-95 transition-transform text-center ${
            isElderly ? 'py-4 text-xl' : 'py-3 text-lg'
          }`}
        >
          เปลี่ยนเป็นโหมด{isElderly ? 'ลูกหลาน' : 'ผู้สูงอายุ'}
        </button>
      </div>

      {/* Settings Groups */}
      <div className="space-y-6">
        {settingsGroups.map((group, groupIndex) => {
          const IconComponent = group.icon;
          return (
            <div key={groupIndex} className="bg-white rounded-3xl p-6 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[#4a90e2] rounded-full flex items-center justify-center">
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <h2 className={`font-semibold text-[#333] ${isElderly ? 'text-2xl' : 'text-xl'}`}>
                  {group.title}
                </h2>
              </div>
              
              <div className="space-y-4">
                {group.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center justify-between p-4 bg-[#f8f9fa] rounded-2xl">
                    <p className={`text-[#333] ${isElderly ? 'text-xl' : 'text-lg'}`}>
                      {item.label}
                    </p>
                    {group.title === 'การแจ้งเตือน' && 'type' in item ? (
                      <button
                        onClick={() => onNotificationToggle(item.type, !item.enabled)}
                        className={`px-4 py-2 rounded-full transition-colors ${
                          item.enabled 
                            ? 'bg-[#81c784] text-white' 
                            : 'bg-gray-300 text-gray-600'
                        }`}
                      >
                        <span className={`font-semibold ${isElderly ? 'text-lg' : 'text-base'}`}>
                          {item.value}
                        </span>
                      </button>
                    ) : (
                      <div className="bg-[#4a90e2] text-white px-4 py-2 rounded-full">
                        <span className={`font-semibold ${isElderly ? 'text-lg' : 'text-base'}`}>
                          {item.value}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Logout Button */}
        <div className="mb-6">
          <button
            onClick={onLogout}
            className={`w-full bg-[#ef5350] text-white rounded-2xl font-semibold shadow-lg active:scale-95 transition-transform text-center ${
              isElderly ? 'py-4 text-xl' : 'py-3 text-lg'
            }`}
          >
            ออกจากระบบ
          </button>
        </div>

        {/* App Info */}
        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <div className="text-center">
            <h3 className={`font-semibold text-[#333] mb-2 ${isElderly ? 'text-2xl' : 'text-xl'}`}>
              Family Care
            </h3>
            <p className={`text-[#666] mb-2 ${isElderly ? 'text-lg' : 'text-base'}`}>
              เวอร์ชัน 1.0.0
            </p>
            <p className={`text-[#666] ${isElderly ? 'text-lg' : 'text-base'}`}>
              แอปสุขภาพสำหรับ{isElderly ? 'ผู้สูงอายุ' : 'ครอบครัว'}
            </p>
          </div>
        </div>
      </div>
      </div>
      
      <BottomNavigation currentScreen="settings" onNavigate={onNavigate} mode={mode} />
    </div>
  );
}