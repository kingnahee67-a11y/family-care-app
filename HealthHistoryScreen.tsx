import { ArrowLeft, Activity, TrendingUp, Calendar, Download, Zap } from "lucide-react";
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

interface HealthHistoryScreenProps {
  onNavigate: (screen: string) => void;
  exerciseRecords: ExerciseRecord[];
}

interface HealthRecord {
  date: string;
  exercise: boolean;
  exerciseType?: string;
  exerciseDuration?: number;
  fatigueLevel?: number; // From exercise tracking
  notes?: string;
}

export function HealthHistoryScreen({ onNavigate, exerciseRecords }: HealthHistoryScreenProps) {
  // Generate fatigue level based on exercise duration (shorter duration = higher fatigue)
  const getFatigueFromDuration = (duration: number): number => {
    if (duration >= 25) return 1; // Not tired - completed full exercise
    if (duration >= 20) return 2; // Slightly tired
    if (duration >= 15) return 3; // Moderately tired
    if (duration >= 10) return 4; // Quite tired
    return 5; // Very tired - stopped early
  };

  // Mock historical data for non-exercise days (only basic tracking)
  const mockHealthData: HealthRecord[] = [
    {
      date: '2024-01-13',
      exercise: false,
      notes: 'ไม่ได้ออกกำลังกาย'
    },
    {
      date: '2024-01-10',
      exercise: false,
      notes: 'ไม่ได้ออกกำลังกาย'
    },
    {
      date: '2024-01-09',
      exercise: false,
      notes: 'ไม่ได้ออกกำลังกาย'
    }
  ];

  // Convert exercise records to health records with fatigue tracking
  const exerciseHealthRecords: HealthRecord[] = exerciseRecords.map(record => ({
    date: record.date,
    exercise: record.completed,
    exerciseType: record.exerciseType,
    exerciseDuration: record.duration,
    fatigueLevel: record.fatigueLevel || getFatigueFromDuration(record.duration),
    notes: `ออกกำลังกาย: ${record.exerciseType} เป็นเวลา ${record.duration} นาที`
  }));

  // Merge and sort by date (newest first)
  const healthData = [...exerciseHealthRecords, ...mockHealthData]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 15); // Show last 15 records

  // Calculate weekly exercise days for the current and past weeks
  const getWeeklyExerciseDays = () => {
    const today = new Date();
    const currentWeekStart = new Date(today.setDate(today.getDate() - today.getDay()));
    const exerciseThisWeek = healthData.filter(record => {
      const recordDate = new Date(record.date);
      return record.exercise && recordDate >= currentWeekStart;
    }).length;
    return exerciseThisWeek;
  };

  const getHealthSummary = () => {
    const exerciseDays = healthData.filter(r => r.exercise).length;
    const exerciseRecordsWithFatigue = healthData.filter(r => r.exercise && r.fatigueLevel);
    
    // Calculate average fatigue only from exercise days
    const avgFatigue = exerciseRecordsWithFatigue.length > 0 
      ? exerciseRecordsWithFatigue.reduce((acc, r) => acc + (r.fatigueLevel || 0), 0) / exerciseRecordsWithFatigue.length
      : null;

    const weeklyExerciseDays = getWeeklyExerciseDays();

    // Calculate total exercise duration this month
    const thisMonth = new Date();
    const thisMonthExerciseRecords = healthData.filter(r => {
      const recordDate = new Date(r.date);
      return r.exercise && 
             recordDate.getMonth() === thisMonth.getMonth() && 
             recordDate.getFullYear() === thisMonth.getFullYear();
    });
    
    const totalExerciseMinutes = thisMonthExerciseRecords.reduce((acc, r) => acc + (r.exerciseDuration || 0), 0);

    return {
      exerciseDays,
      weeklyExerciseDays,
      avgFatigue: avgFatigue ? avgFatigue.toFixed(1) : null,
      totalExerciseMinutes,
      totalDays: healthData.length
    };
  };

  const summary = getHealthSummary();

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const options: Intl.DateTimeFormatOptions = { 
      day: 'numeric', 
      month: 'short',
      weekday: 'short'
    };
    return date.toLocaleDateString('th-TH', options);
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
          <h1 className="text-3xl font-semibold text-[#333]">ประวัติสุขภาพ</h1>
        </div>

        {/* Summary Cards */}
        {exerciseRecords.length > 0 && (
          <div className="bg-[#81c784] text-white rounded-2xl p-4 mb-4 text-center">
            <div className="text-3xl mb-2">🎉</div>
            <h3 className="text-lg font-semibold mb-1">ข้อมูลล่าสุด</h3>
            <p className="text-sm opacity-90">
              พึ่งออกกำลังกาย "{exerciseRecords[0].exerciseType}" เสร็จ
            </p>
            <p className="text-xs opacity-75">
              วันที่ {new Date(exerciseRecords[0].date).toLocaleDateString('th-TH')}
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-[#81c784] text-white rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-5 h-5" />
              <span className="text-sm font-medium">ออกกำลังกาย</span>
            </div>
            <p className="text-2xl font-bold">{summary.weeklyExerciseDays}/7</p>
            <p className="text-sm opacity-90">วัน/สัปดาห์</p>
            <p className="text-xs opacity-75 mt-1">
              รวม {summary.exerciseDays} วัน
            </p>
          </div>

          <div className="bg-[#ff9800] text-white rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5" />
              <span className="text-sm font-medium">ค่าความเหนื่อยเฉลี่ย</span>
            </div>
            {summary.avgFatigue ? (
              <>
                <p className="text-2xl font-bold">{summary.avgFatigue}/5</p>
                <p className="text-sm opacity-90">จากการออกกำลังกาย</p>
              </>
            ) : (
              <>
                <p className="text-lg font-bold">-</p>
                <p className="text-sm opacity-90">ไม่ได้ออกกำลังกาย</p>
              </>
            )}
          </div>

          <div className="bg-[#4a90e2] text-white rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5" />
              <span className="text-sm font-medium">นาทีออกกำลังกาย</span>
            </div>
            <p className="text-2xl font-bold">{summary.totalExerciseMinutes}</p>
            <p className="text-sm opacity-90">นาที/เดือน</p>
          </div>

          <div className="bg-[#9c27b0] text-white rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-medium">สุขภาพโดยรวม</span>
            </div>
            <p className="text-2xl font-bold">
              {summary.weeklyExerciseDays >= 5 ? 'ดีเยี่ยม' : 
               summary.weeklyExerciseDays >= 3 ? 'ดี' : 
               summary.weeklyExerciseDays >= 1 ? 'ปานกลาง' : 'ต้องปรับปรุง'}
            </p>
            <p className="text-sm opacity-90">จากการออกกำลังกาย</p>
          </div>
        </div>



        {/* Export Button */}
        <button className="w-full bg-[#4a90e2] text-white rounded-2xl p-4 flex items-center justify-center gap-3 shadow-lg mb-6 active:scale-95 transition-transform">
          <Download className="w-6 h-6" />
          <span className="text-lg font-semibold">ส่งออกรายงาน PDF</span>
        </button>

        {/* Health Records */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-[#333]">รายละเอียดประจำวัน</h3>
          
          {healthData.map((record, index) => (
            <div key={index} className="bg-white rounded-2xl p-5 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-[#333]">
                  {formatDate(record.date)}
                </h4>
                <div className="flex gap-2">
                  {record.exercise && (
                    <div className="w-6 h-6 bg-[#81c784] rounded-full flex items-center justify-center">
                      <Activity className="w-4 h-4 text-white" />
                    </div>
                  )}
                  {record.fatigueLevel && (
                    <div className="w-6 h-6 bg-[#ff9800] rounded-full flex items-center justify-center">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 mb-4">
                {record.exercise ? (
                  <div className="bg-[#e8f5e8] rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-4 h-4 text-[#81c784]" />
                      <p className="text-sm font-medium text-[#81c784]">ออกกำลังกายแล้ว</p>
                    </div>
                    <p className="text-base font-medium text-[#333] mb-2">
                      {record.exerciseType} เป็นเวลา {record.exerciseDuration} นาที
                    </p>
                    {record.fatigueLevel && (
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-[#ff9800]" />
                        <span className="text-sm text-[#666]">ค่าความเหนื่อย:</span>
                        <span className="text-sm font-medium text-[#333]">
                          {record.fatigueLevel}/5
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          record.fatigueLevel <= 2 ? 'bg-[#81c784] text-white' :
                          record.fatigueLevel <= 3 ? 'bg-[#ff9800] text-white' : 'bg-[#ef5350] text-white'
                        }`}>
                          {record.fatigueLevel <= 2 ? 'ดีมาก' :
                           record.fatigueLevel <= 3 ? 'ปานกลาง' : 'เหนื่อยมาก'}
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-[#f5f5f5] rounded-xl p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-[#999] rounded-full"></div>
                      <p className="text-base font-medium text-[#999]">
                        ไม่ได้ออกกำลังกาย
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {record.notes && (
                <div className="bg-[#f8f9fa] rounded-xl p-3">
                  <p className="text-sm text-[#666] mb-1">บันทึกเพิ่มเติม</p>
                  <p className="text-base text-[#333]">{record.notes}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}