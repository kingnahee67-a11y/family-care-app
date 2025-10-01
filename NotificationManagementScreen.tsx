import { ArrowLeft, Bell, Clock, Plus, Activity, Heart, Calendar, Trash2 } from "lucide-react";
import { useState } from "react";

interface NotificationManagementScreenProps {
  onNavigate: (screen: string) => void;
}

interface Notification {
  id: string;
  type: 'exercise' | 'medicine' | 'checkup' | 'custom';
  title: string;
  message: string;
  time: string;
  days: string[];
  enabled: boolean;
}

export function NotificationManagementScreen({ onNavigate }: NotificationManagementScreenProps) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'exercise',
      title: 'ออกกำลังกายเช้า',
      message: 'ถึงเวลาออกกำลังกายแล้วครับพ่อ',
      time: '08:00',
      days: ['จ', 'อ', 'พ', 'พฤ', 'ศ'],
      enabled: true
    },
    {
      id: '2',
      type: 'medicine',
      title: 'ทานยาหลังอาหารเช้า',
      message: 'อย่าลืมทานยาหลังอาหารเช้านะครับ',
      time: '09:30',
      days: ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'],
      enabled: true
    },
    {
      id: '3',
      type: 'medicine',
      title: 'ทานยาหลังอาหารเย็น',
      message: 'ถึงเวลาทานยาหลังอาหารเย็นแล้ว',
      time: '19:30',
      days: ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'],
      enabled: true
    },
    {
      id: '4',
      type: 'checkup',
      title: 'นัดหมายแพทย์',
      message: 'พรุ่งนี้มีนัดหมายแพทย์เวลา 10:00 น.',
      time: '20:00',
      days: ['อา'],
      enabled: false
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newNotification, setNewNotification] = useState({
    type: 'custom' as const,
    title: '',
    message: '',
    time: '09:00',
    days: [] as string[]
  });

  const notificationTypes = {
    exercise: { icon: Activity, color: '#81c784', label: 'ออกกำลังกาย' },
    medicine: { icon: Heart, color: '#4a90e2', label: 'ทานยา' },
    checkup: { icon: Calendar, color: '#ff9800', label: 'นัดหมายแพทย์' },
    custom: { icon: Bell, color: '#9c27b0', label: 'อื่นๆ' }
  };

  const weekDays = ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'];

  const toggleNotification = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, enabled: !notif.enabled } : notif
      )
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const toggleDay = (day: string) => {
    setNewNotification(prev => ({
      ...prev,
      days: prev.days.includes(day)
        ? prev.days.filter(d => d !== day)
        : [...prev.days, day]
    }));
  };

  const addNotification = () => {
    if (newNotification.title && newNotification.message && newNotification.days.length > 0) {
      const notification: Notification = {
        id: Date.now().toString(),
        ...newNotification,
        enabled: true
      };
      setNotifications(prev => [...prev, notification]);
      setNewNotification({
        type: 'custom',
        title: '',
        message: '',
        time: '09:00',
        days: []
      });
      setShowAddForm(false);
    }
  };

  const sendImmediateNotification = (notification: Notification) => {
    // จำลองการส่งการแจ้งเตือนทันที
    alert(`ส่งการแจ้งเตือนให้คุณพ่อแล้ว: "${notification.message}"`);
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
            <ArrowLeft className="w-6 h-6 text-[#333]" />
          </button>
          <h1 className="text-3xl font-semibold text-[#333]">จัดการการแจ้งเตือน</h1>
        </div>

        {/* Add New Notification Button */}
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="w-full bg-[#4a90e2] text-white rounded-2xl p-4 flex items-center gap-4 shadow-lg mb-6 active:scale-95 transition-transform"
        >
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <Plus className="w-6 h-6" />
          </div>
          <div className="text-left">
            <h3 className="text-lg font-semibold">เพิ่มการแจ้งเตือนใหม่</h3>
            <p className="text-sm opacity-90">สร้างการแจ้งเตือนให้คุณพ่อ</p>
          </div>
        </button>

        {/* Add Notification Form */}
        {showAddForm && (
          <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
            <h3 className="text-xl font-semibold text-[#333] mb-4">เพิ่มการแจ้งเตือนใหม่</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-base font-semibold text-[#333] mb-2">หัวข้อ</label>
                <input
                  type="text"
                  value={newNotification.title}
                  onChange={(e) => setNewNotification(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="เช่น ออกกำลังกายเช้า"
                  className="w-full px-4 py-3 border border-[#e0e0e0] rounded-xl text-lg focus:outline-none focus:border-[#4a90e2] prevent-zoom"
                />
              </div>

              <div>
                <label className="block text-base font-semibold text-[#333] mb-2">ข้อความ</label>
                <input
                  type="text"
                  value={newNotification.message}
                  onChange={(e) => setNewNotification(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="เช่น ถึงเวลาออกกำลังกายแล้วครับพ่อ"
                  className="w-full px-4 py-3 border border-[#e0e0e0] rounded-xl text-lg focus:outline-none focus:border-[#4a90e2] prevent-zoom"
                />
              </div>

              <div>
                <label className="block text-base font-semibold text-[#333] mb-2">เวลา</label>
                <input
                  type="time"
                  value={newNotification.time}
                  onChange={(e) => setNewNotification(prev => ({ ...prev, time: e.target.value }))}
                  className="px-4 py-3 border border-[#e0e0e0] rounded-xl text-lg focus:outline-none focus:border-[#4a90e2]"
                />
              </div>

              <div>
                <label className="block text-base font-semibold text-[#333] mb-2">วันที่ต้องการแจ้งเตือน</label>
                <div className="flex gap-2">
                  {weekDays.map(day => (
                    <button
                      key={day}
                      onClick={() => toggleDay(day)}
                      className={`w-10 h-10 rounded-full text-sm font-semibold transition-colors ${
                        newNotification.days.includes(day)
                          ? 'bg-[#4a90e2] text-white'
                          : 'bg-gray-200 text-[#666]'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={addNotification}
                  disabled={!newNotification.title || !newNotification.message || newNotification.days.length === 0}
                  className="flex-1 bg-[#81c784] text-white rounded-xl py-3 disabled:bg-gray-300 transition-colors"
                >
                  เพิ่มการแจ้งเตือน
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 bg-gray-200 text-[#333] rounded-xl py-3"
                >
                  ยกเลิก
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Existing Notifications */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-[#333]">การแจ้งเตือนปัจจุบัน</h3>
          
          {notifications.map((notification) => {
            const TypeIcon = notificationTypes[notification.type].icon;
            const typeColor = notificationTypes[notification.type].color;
            
            return (
              <div
                key={notification.id}
                className={`bg-white rounded-2xl p-4 shadow-lg border-2 ${
                  notification.enabled ? 'border-[#e0e0e0]' : 'border-gray-300'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: typeColor }}
                  >
                    <TypeIcon className="w-6 h-6 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className={`text-lg font-semibold ${
                        notification.enabled ? 'text-[#333]' : 'text-gray-500'
                      }`}>
                        {notification.title}
                      </h4>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => sendImmediateNotification(notification)}
                          className="text-sm bg-[#4a90e2] text-white px-3 py-1 rounded-full"
                        >
                          ส่งทันที
                        </button>
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="text-red-500 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    <p className={`text-base mb-2 ${
                      notification.enabled ? 'text-[#666]' : 'text-gray-400'
                    }`}>
                      {notification.message}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#666]" />
                        <span className="text-sm text-[#666]">{notification.time}</span>
                        <span className="text-sm text-[#666]">•</span>
                        <span className="text-sm text-[#666]">{notification.days.join(', ')}</span>
                      </div>
                      
                      <button
                        onClick={() => toggleNotification(notification.id)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          notification.enabled ? 'bg-[#81c784]' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
                          notification.enabled ? 'translate-x-6' : 'translate-x-0.5'
                        }`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}