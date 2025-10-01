import { Activity, Bell, TrendingUp, Phone, MessageCircle, Calendar, AlertTriangle } from "lucide-react";
import { BottomNavigation } from "./BottomNavigation";

interface ExerciseRecord {
  id: string;
  date: string;
  exerciseType: string;
  duration: number;
  completed: boolean;
  difficulty: string;
  fatigueLevel?: number; // 1-5 scale based on video progress
}

interface FamilyHomeScreenProps {
  onNavigate: (screen: string) => void;
  exerciseRecords?: ExerciseRecord[];
}

export function FamilyHomeScreen({ onNavigate, exerciseRecords = [] }: FamilyHomeScreenProps) {
  const parentName = "คุณพ่อ";
  
  // Check if there's exercise today from real records
  const today = new Date().toISOString().split('T')[0];
  const todayExercise = exerciseRecords.find(record => record.date === today && record.completed);
  
  // Calculate weekly exercise days
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  const weeklyExerciseCount = exerciseRecords.filter(record => {
    const recordDate = new Date(record.date);
    return recordDate >= oneWeekAgo && record.completed;
  }).length;
  
  // Calculate average fatigue level from recent exercise records
  const getAverageFatigue = () => {
    const recentExerciseRecords = exerciseRecords
      .filter(record => record.completed && record.fatigueLevel)
      .slice(0, 5); // Last 5 exercise sessions
    
    if (recentExerciseRecords.length === 0) return null;
    
    const totalFatigue = recentExerciseRecords.reduce((sum, record) => sum + (record.fatigueLevel || 0), 0);
    return Math.round(totalFatigue / recentExerciseRecords.length * 10) / 10;
  };

  const averageFatigue = getAverageFatigue();
  
  const healthSummary = {
    exerciseToday: !!todayExercise,
    fatigueLevel: todayExercise?.fatigueLevel || averageFatigue,
    weeklyExerciseDays: weeklyExerciseCount,
    lastActive: todayExercise ? "เพิ่งออกกำลังกายเสร็จ" : "2 ชั่วโมงที่แล้ว"
  };

  const weeklyStats = (() => {
    const stats = [];
    const days = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayExerciseRecord = exerciseRecords.find(record => record.date === dateStr && record.completed);
      stats.push({
        day: days[date.getDay()],
        exercise: !!dayExerciseRecord,
        fatigue: dayExerciseRecord?.fatigueLevel || null // Use actual fatigue data or null
      });
    }
    return stats;
  })();

  const getExerciseRecommendation = (fatigue: number | null) => {
    if (!fatigue) return "แนะนำ: เริ่มออกกำลังกายเบาๆ";
    if (fatigue <= 2) return "แนะนำ: ออกกำลังกาย 5-6 วัน/สัปดาห์";
    if (fatigue <= 3) return "แนะนำ: ออกกำลังกาย 4-5 วัน/สัปดาห์";
    if (fatigue <= 4) return "แนะนำ: ออกกำลังกาย 2-3 วัน/สัปดาห์";
    return "แนะนำ: พักผ่อนเพิ่มเติม ออกกำลังกายเบาๆ 1-2 วัน/สัปดาห์";
  };

  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      <div className="flex-1 p-4 pb-32">
        {/* Header */}
        <div className="text-center mb-6 pt-8">
          <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center shadow-lg">
            <svg viewBox="0 0 64 64" className="w-10 h-10 text-white">
              <path d="M32 20 Q28 12 20 12 Q12 12 12 20 Q12 28 32 48 Q52 28 52 20 Q52 12 44 12 Q36 12 32 20" fill="currentColor"/>
              <circle cx="32" cy="28" r="3" fill="white"/>
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-[#333] mb-1">Family Care</h1>
          <p className="text-lg text-[#666]">ดูแลสุขภาพ{parentName}</p>
        </div>

        {/* Latest Exercise Alert */}
        {todayExercise && (
          <div className="bg-[#81c784] text-white rounded-2xl p-4 mb-4 text-center">
            <div className="w-10 h-10 mx-auto mb-2 bg-white/20 rounded-full flex items-center justify-center">
              <svg viewBox="0 0 64 64" className="w-6 h-6 text-white">
                <circle cx="32" cy="32" r="28" fill="currentColor"/>
                <path d="M20 32 L28 40 L44 24" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-1">{parentName}ออกกำลังกายเสร็จแล้ว!</h3>
            <p className="text-sm opacity-90">
              {todayExercise.exerciseType} • {todayExercise.duration} นาที
            </p>
            <p className="text-xs opacity-75">
              บันทึกอัตโนมัติจากแอป
            </p>
          </div>
        )}

        {/* Health Status Card */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-[#333]">สุขภาพของ{parentName}วันนี้</h2>
            <span className="text-sm text-[#666]">{healthSummary.lastActive}</span>
          </div>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="text-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${
                healthSummary.exerciseToday ? 'bg-[#81c784]' : 'bg-[#ffb74d]'
              }`}>
                <Activity className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm text-[#666]">ออกกำลังกายวันนี้</p>
              <p className={`text-xs font-semibold ${
                healthSummary.exerciseToday ? 'text-[#81c784]' : 'text-[#ffb74d]'
              }`}>
                {healthSummary.exerciseToday ? 'ทำแล้ว' : 'ยังไม่ทำ'}
              </p>
            </div>
            
            <div className="text-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 bg-[#ff9800]`}>
                <span className="text-white font-semibold">😴</span>
              </div>
              <p className="text-sm text-[#666]">ค่าความเหนื่อย</p>
              {healthSummary.fatigueLevel ? (
                <p className="text-xs font-semibold text-[#ff9800]">
                  {healthSummary.fatigueLevel}/5
                </p>
              ) : (
                <p className="text-xs font-semibold text-[#999]">
                  ไม่ได้ออกกำลังกาย
                </p>
              )}
            </div>
          </div>

          {/* Exercise Days This Week */}
          <div className="bg-[#f0f8ff] rounded-xl p-3 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#666]">ออกกำลังกายสัปดาห์นี้</span>
              <span className="text-lg font-semibold text-[#81c784]">{healthSummary.weeklyExerciseDays} วัน</span>
            </div>
          </div>

          {/* Exercise Recommendation */}
          <div className="bg-[#e8f5e8] rounded-xl p-3 mb-4">
            <p className="text-sm font-semibold text-[#81c784] text-center">
              {getExerciseRecommendation(healthSummary.fatigueLevel)}
            </p>
          </div>

          {/* Weekly Overview */}
          <div className="border-t pt-4">
            <p className="text-sm text-[#666] mb-3">สรุป 7 วันที่ผ่านมา</p>
            <div className="grid grid-cols-7 gap-2">
              {weeklyStats.map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-xs text-[#666] mb-2">{stat.day}</p>
                  <div className="space-y-2">
                    {/* Exercise status */}
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      stat.exercise ? 'bg-[#81c784] text-white' : 'bg-[#e0e0e0] text-[#999]'
                    }`}>
                      {stat.exercise ? '✓' : '-'}
                    </div>
                    
                    {/* Fatigue level with clearer display */}
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                      stat.fatigue === null ? 'bg-[#e0e0e0] text-[#999]' :
                      stat.fatigue === 1 ? 'bg-[#4caf50] text-white' :  // เขียวสด - เหนื่อยน้อยมาก
                      stat.fatigue === 2 ? 'bg-[#81c784] text-white' :  // เขียวอ่อน - เหนื่อยน้อย
                      stat.fatigue === 3 ? 'bg-[#ff9800] text-white' :  // ส้ม - เหนื่อยปานกลาง
                      stat.fatigue === 4 ? 'bg-[#ff5722] text-white' :  // แดงส้ม - เหนื่อยมาก
                      stat.fatigue === 5 ? 'bg-[#f44336] text-white' :  // แดง - เหนื่อยมากที่สุด
                      'bg-[#e0e0e0] text-[#999]'
                    }`}>
                      {stat.fatigue || '-'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Legend */}
            <div className="mt-4 bg-[#f8f9fa] rounded-xl p-3">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-4 h-4 bg-[#81c784] rounded-full flex items-center justify-center text-white font-bold text-xs">✓</div>
                    <span className="text-[#666]">ออกกำลังกาย</span>
                  </div>
                  <div className="text-[#666] font-semibold mb-1">ค่าความเหนื่อย:</div>
                  <div className="flex items-center gap-1 mb-1">
                    <div className="w-3 h-3 bg-[#4caf50] rounded text-white"></div>
                    <span className="text-[#666]">1-2 เหนื่อยน้อย</span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <div className="w-3 h-3 bg-[#ff9800] rounded text-white"></div>
                    <span className="text-[#666]">3 เหนื่อยปานกลาง</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-[#f44336] rounded text-white"></div>
                    <span className="text-[#666]">4-5 เหนื่อยมาก</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <button 
            onClick={() => onNavigate('notification-management')}
            className="w-full bg-[#4a90e2] text-white rounded-2xl p-4 flex items-center gap-4 shadow-lg active:scale-95 transition-transform"
          >
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Bell className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h3 className="text-lg font-semibold">แจ้งเตือน{parentName}</h3>
              <p className="text-sm opacity-90">เตือนออกกำลังกาย</p>
            </div>
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => onNavigate('contact-list')}
              className="bg-white border-2 border-[#e0e0e0] rounded-2xl p-4 flex flex-col items-center gap-2 shadow-sm active:scale-95 transition-transform"
            >
              <MessageCircle className="w-8 h-8 text-[#4a90e2]" />
              <span className="text-sm font-semibold text-[#333]">เลือกคนแชท</span>
            </button>
            
            <button 
              onClick={() => onNavigate('health-history')}
              className="bg-white border-2 border-[#e0e0e0] rounded-2xl p-4 flex flex-col items-center gap-2 shadow-sm active:scale-95 transition-transform"
            >
              <Calendar className="w-8 h-8 text-[#81c784]" />
              <span className="text-sm font-semibold text-[#333]">ดูประวัติสุขภาพ</span>
            </button>
          </div>
        </div>

        {/* Alerts */}
        {!todayExercise && (
          <div className="mt-4 bg-[#fff3e0] border border-[#ffb74d] rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-[#ffb74d]" />
              <div>
                <p className="text-sm font-semibold text-[#333]">แจ้งเตือน</p>
                <p className="text-sm text-[#666]">{parentName}ยังไม่ได้ออกกำลังกายวันนี้</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <BottomNavigation currentScreen="home" onNavigate={onNavigate} mode="family" />
    </div>
  );
}