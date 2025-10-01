import { ArrowLeft, Mic, BarChart3, Calendar, Heart, Thermometer, Activity, Clock, CheckCircle } from "lucide-react";
import { useState } from "react";

interface ExerciseRecord {
  id: string;
  date: string;
  exerciseType: string;
  duration: number;
  completed: boolean;
  difficulty: string;
  fatigueLevel?: number; // 1-5 scale based on video progress
}

interface HealthRecordScreenProps {
  onNavigate: (screen: string) => void;
  exerciseRecords?: ExerciseRecord[];
}

export function HealthRecordScreen({ onNavigate, exerciseRecords = [] }: HealthRecordScreenProps) {
  const [view, setView] = useState<'main' | 'week' | 'month'>('main');

  // Calculate current health data from exercise records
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

  const currentFatigue = todayExercise?.fatigueLevel || getAverageFatigue();
  
  // Auto-generated health data based on exercise records
  const healthData = [
    { 
      label: 'ค่าความเหนื่อย', 
      value: currentFatigue ? `${currentFatigue}/5` : 'ไม่ได้ออกกำลังกาย', 
      status: 'normal', 
      emoji: '😴', 
      color: '#ff9800',
      source: todayExercise ? 'จากการออกกำลังกายวันนี้' : 'จากค่าเฉลี่ย'
    },
    { 
      label: 'ออกกำลังกายสัปดาห์นี้', 
      value: `${weeklyExerciseCount} วัน`, 
      status: weeklyExerciseCount >= 3 ? 'good' : 'warning', 
      emoji: '🏃‍♀️', 
      color: '#81c784',
      source: 'บันทึกอัตโนมัติ'
    },
  ];

  // Generate weekly data from actual exercise records
  const getWeeklyData = () => {
    const weeklyData = [];
    const days = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayExerciseRecord = exerciseRecords.find(record => record.date === dateStr && record.completed);
      
      weeklyData.push({
        day: days[date.getDay()],
        fatigue: dayExerciseRecord?.fatigueLevel || null,
        exercise: !!dayExerciseRecord,
        exerciseType: dayExerciseRecord?.exerciseType,
        duration: dayExerciseRecord?.duration
      });
    }
    return weeklyData;
  };

  const weeklyData = getWeeklyData();

  // Generate monthly data from actual exercise records
  const getMonthlyData = () => {
    const monthlyData = [];
    const now = new Date();
    
    for (let week = 3; week >= 0; week--) {
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - (week * 7) - 6);
      const weekEnd = new Date(now);
      weekEnd.setDate(now.getDate() - (week * 7));
      
      const weekRecords = exerciseRecords.filter(record => {
        const recordDate = new Date(record.date);
        return recordDate >= weekStart && recordDate <= weekEnd && record.completed;
      });
      
      const avgFatigue = weekRecords.length > 0 
        ? weekRecords.reduce((sum, record) => sum + (record.fatigueLevel || 0), 0) / weekRecords.length
        : 0;
      
      monthlyData.push({
        week: `สัปดาห์ที่ ${4 - week}`,
        avgFatigue: avgFatigue > 0 ? Math.round(avgFatigue * 10) / 10 : 0,
        exerciseDays: weekRecords.length
      });
    }
    return monthlyData;
  };

  const monthlyData = getMonthlyData();

  // Exercise recommendations based on fatigue level
  const getExerciseRecommendation = (fatigue: number) => {
    if (fatigue <= 2) return "แนะนำ: ออกกำลังกาย 5-6 วัน/สัปดาห์";
    if (fatigue <= 3) return "แนะนำ: ออกกำลังกาย 4-5 วัน/สัปดาห์";
    if (fatigue <= 4) return "แนะนำ: ออกกำลังกาย 2-3 วัน/สัปดาห์";
    return "แนะนำ: พักผ่อนเพิ่มเติม ออกกำลังกายเบาๆ 1-2 วัน/สัปดาห์";
  };

  if (view === 'week') {
    return (
      <div className="min-h-screen bg-[#f0f8ff] p-6 flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 pt-8">
          <button
            onClick={() => setView('main')}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
          >
            <ArrowLeft className="w-6 h-6 text-[#333]" />
          </button>
          <h1 className="text-3xl font-semibold text-[#333]">สุขภาพ 7 วันที่ผ่านมา</h1>
        </div>

        <div className="space-y-4">
          {weeklyData.map((day, index) => (
            <div key={index} className="bg-white rounded-3xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-semibold text-[#333]">{day.day}</h3>
                {day.exercise && (
                  <div className="w-8 h-8 bg-[#81c784] rounded-full flex items-center justify-center">
                    <Activity className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-lg text-[#666]">ค่าความเหนื่อย</p>
                  {day.fatigue ? (
                    <>
                      <p className="text-xl font-semibold text-[#333]">{day.fatigue}/5</p>
                      <div className={`w-4 h-4 rounded-full mx-auto mt-1 ${
                        day.fatigue <= 2 ? 'bg-[#81c784]' : 
                        day.fatigue <= 3 ? 'bg-[#ff9800]' : 'bg-[#ef5350]'
                      }`}></div>
                    </>
                  ) : (
                    <>
                      <p className="text-xl font-semibold text-[#999]">-</p>
                      <div className="w-4 h-4 rounded-full mx-auto mt-1 bg-[#e0e0e0]"></div>
                    </>
                  )}
                </div>
                <div className="text-center">
                  <p className="text-lg text-[#666]">ออกกำลังกาย</p>
                  {day.exercise ? (
                    <>
                      <p className="text-xl font-semibold text-[#333]">ออก</p>
                      <p className="text-sm text-[#666]">{day.duration} นาที</p>
                    </>
                  ) : (
                    <p className="text-xl font-semibold text-[#333]">ไม่ออก</p>
                  )}
                  <div className={`w-4 h-4 rounded-full mx-auto mt-1 ${day.exercise ? 'bg-[#81c784]' : 'bg-[#e0e0e0]'}`}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (view === 'month') {
    return (
      <div className="min-h-screen bg-[#f0f8ff] p-6 flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 pt-8">
          <button
            onClick={() => setView('main')}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
          >
            <ArrowLeft className="w-6 h-6 text-[#333]" />
          </button>
          <h1 className="text-3xl font-semibold text-[#333]">สุขภาพ 30 วันที่ผ่านมา</h1>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
          <h2 className="text-2xl font-semibold text-[#333] mb-4 text-center">สรุปภาพรวม 30 วัน</h2>
          <div className="grid grid-cols-1 gap-4">
            <div className="text-center p-4 bg-[#fff3e0] rounded-2xl">
              <p className="text-lg text-[#666]">ค่าความเหนื่อยเฉลี่ย</p>
              {currentFatigue ? (
                <p className="text-3xl font-semibold text-[#ff9800]">{currentFatigue}/5</p>
              ) : (
                <p className="text-xl font-semibold text-[#999]">ไม่มีข้อมูล</p>
              )}
            </div>
            <div className="text-center p-4 bg-[#e8f5e8] rounded-2xl">
              <p className="text-lg text-[#666]">การออกกำลังกาย</p>
              <p className="text-3xl font-semibold text-[#81c784]">
                {monthlyData.reduce((sum, week) => sum + week.exerciseDays, 0)} วัน
              </p>
            </div>
          </div>
          
          {/* Recommendation */}
          <div className="mt-4 p-4 bg-[#f0f8ff] rounded-2xl">
            <p className="text-lg font-semibold text-[#4a90e2] text-center">
              {getExerciseRecommendation(currentFatigue || 3)}
            </p>
          </div>
        </div>

        {/* Weekly Breakdown */}
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold text-[#333]">รายละเอียดแต่ละสัปดาห์</h3>
          {monthlyData.map((week, index) => (
            <div key={index} className="bg-white rounded-3xl p-6 shadow-lg">
              <h4 className="text-xl font-semibold text-[#333] mb-4">{week.week}</h4>
              
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center justify-between p-3 bg-[#f8f9fa] rounded-xl">
                  <span className="text-lg text-[#666]">ค่าความเหนื่อยเฉลี่ย</span>
                  <span className="text-lg font-semibold text-[#333]">{week.avgFatigue.toFixed(1)}/5</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#f8f9fa] rounded-xl">
                  <span className="text-lg text-[#666]">ออกกำลังกาย</span>
                  <span className="text-lg font-semibold text-[#81c784]">{week.exerciseDays} วัน</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f0f8ff] p-6 flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8 pt-8">
        <button
          onClick={() => onNavigate('home')}
          className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
        >
          <ArrowLeft className="w-6 h-6 text-[#333]" />
        </button>
        <h1 className="text-3xl font-semibold text-[#333]">บันทึกสุขภาพ</h1>
      </div>

      {/* Today's Exercise Status */}
      {todayExercise ? (
        <div className="bg-[#81c784] text-white rounded-3xl p-6 shadow-lg mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold">ออกกำลังกายวันนี้เรียบร้อย!</h2>
              <p className="text-lg opacity-90">ข้อมูลบันทึกอัตโนมัติ</p>
            </div>
          </div>
          <div className="bg-white/10 rounded-2xl p-4">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-sm opacity-90">ประเภท</p>
                <p className="text-lg font-semibold">{todayExercise.exerciseType}</p>
              </div>
              <div>
                <p className="text-sm opacity-90">ระยะเวลา</p>
                <p className="text-lg font-semibold">{todayExercise.duration} นาที</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#fff3e0] border-2 border-[#ffb74d] rounded-3xl p-6 shadow-lg mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-[#ffb74d] rounded-full flex items-center justify-center">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-[#333]">ยังไม่ได้ออกกำลังกายวันนี้</h2>
              <p className="text-lg text-[#666]">เมื่อออกกำลังกายแล้ว ข้อมูลจะบันทึกอัตโนมัติ</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('exercise')}
            className="w-full bg-[#ffb74d] text-white rounded-2xl py-4 text-xl font-semibold shadow-lg active:scale-95 transition-transform text-center flex items-center justify-center"
          >
            เริ่มออกกำลังกาย
          </button>
        </div>
      )}

      {/* Current Health Status */}
      <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
        <h2 className="text-2xl font-semibold text-[#333] mb-4">สุขภาพในวันนี้</h2>
        <div className="space-y-4">
          {healthData.map((item, index) => {
            return (
              <div key={index} className="flex items-center gap-4 p-4 bg-[#f8f9fa] rounded-2xl">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: item.color }}
                >
                  <span className="text-2xl">{item.emoji}</span>
                </div>
                <div className="flex-1">
                  <p className="text-lg text-[#666]">{item.label}</p>
                  <p className="text-xl font-semibold text-[#333]">{item.value}</p>
                  <p className="text-sm text-[#999]">{item.source}</p>
                </div>
                <div 
                  className="w-8 h-8 rounded-full"
                  style={{ backgroundColor: item.color }}
                  title="บันทึกอัตโนมัติ"
                />
              </div>
            );
          })}
        </div>
        
        {/* Exercise Recommendation */}
        <div className="mt-4 p-4 bg-[#f0f8ff] rounded-2xl">
          <p className="text-lg font-semibold text-[#4a90e2] text-center">
            {getExerciseRecommendation(currentFatigue || 3)}
          </p>
        </div>
      </div>

      {/* View History Buttons */}
      <div className="space-y-4">
        <button
          onClick={() => setView('week')}
          className="w-full bg-[#4a90e2] text-white rounded-3xl py-6 flex items-center justify-center gap-4 shadow-lg active:scale-95 transition-transform"
        >
          <span className="text-3xl">📅</span>
          <span className="text-2xl font-semibold">ดูข้อมูล 7 วันที่ผ่านมา</span>
        </button>
        
        <button
          onClick={() => setView('month')}
          className="w-full bg-white text-[#333] border-2 border-[#e0e0e0] rounded-3xl py-6 flex items-center justify-center gap-4 shadow-lg active:scale-95 transition-transform"
        >
          <span className="text-3xl">📊</span>
          <span className="text-2xl font-semibold">ดูข้อมูล 30 วันที่ผ่านมา</span>
        </button>
      </div>

      {/* Emergency Notice */}
      <div className="mt-6 bg-[#fff3e0] border-2 border-[#ff9800] rounded-3xl p-6">
        <p className="text-xl text-[#333] text-center">
          🚨 หากมีอาการผิดปกติ กรุณาติดต่อแพทย์ทันที
        </p>
      </div>
    </div>
  );
}