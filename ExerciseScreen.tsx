import { useState, useEffect } from "react";

// Custom SVG Icons to replace lucide-react
const ArrowLeftIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path d="M19 12H5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <path d="M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);

const PlayIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <polygon points="5,3 19,12 5,21" fill="currentColor"/>
  </svg>
);

const PauseIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <rect x="6" y="4" width="4" height="16" fill="currentColor"/>
    <rect x="14" y="4" width="4" height="16" fill="currentColor"/>
  </svg>
);

const Volume2Icon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <polygon points="11,5 6,9 2,9 2,15 6,15 11,19" fill="currentColor"/>
    <path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);

const CheckCircleIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <polyline points="22,4 12,14.01 9,11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);

// New exercise icons
const ChairExerciseIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className}>
    {/* Chair */}
    <rect x="18" y="35" width="28" height="3" rx="1" fill="currentColor"/>
    <rect x="20" y="38" width="3" height="15" rx="1" fill="currentColor"/>
    <rect x="41" y="38" width="3" height="15" rx="1" fill="currentColor"/>
    <rect x="20" y="20" width="3" height="15" rx="1" fill="currentColor"/>
    <rect x="41" y="20" width="3" height="15" rx="1" fill="currentColor"/>
    <rect x="20" y="20" width="24" height="3" rx="1" fill="currentColor"/>
    
    {/* Person sitting */}
    <circle cx="32" cy="16" r="4" fill="currentColor"/>
    <rect x="29" y="20" width="6" height="8" rx="3" fill="currentColor"/>
    <rect x="26" y="25" width="4" height="6" rx="2" fill="currentColor"/>
    <rect x="34" y="25" width="4" height="6" rx="2" fill="currentColor"/>
    <rect x="28" y="30" width="8" height="4" rx="2" fill="currentColor"/>
  </svg>
);

const StandingExerciseIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className}>
    {/* Person standing */}
    <circle cx="32" cy="12" r="4" fill="currentColor"/>
    <rect x="29" y="16" width="6" height="16" rx="3" fill="currentColor"/>
    <rect x="26" y="20" width="4" height="8" rx="2" fill="currentColor"/>
    <rect x="34" y="20" width="4" height="8" rx="2" fill="currentColor"/>
    <rect x="28" y="32" width="8" height="16" rx="4" fill="currentColor"/>
    <rect x="24" y="48" width="6" height="4" rx="2" fill="currentColor"/>
    <rect x="34" y="48" width="6" height="4" rx="2" fill="currentColor"/>
  </svg>
);

const TestIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className}>
    <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="4" fill="none"/>
    <circle cx="32" cy="32" r="3" fill="currentColor"/>
    <line x1="32" y1="32" x2="32" y2="16" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
    <line x1="32" y1="32" x2="42" y2="22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <text x="32" y="52" textAnchor="middle" fontSize="8" fill="currentColor">TEST</text>
  </svg>
);

interface ExerciseScreenProps {
  onNavigate: (screen: string) => void;
  onExerciseComplete: (exerciseType: string, duration: number, difficulty: string, fatigueLevel: number) => void;
}

export function ExerciseScreen({ onNavigate, onExerciseComplete }: ExerciseScreenProps) {
  const [currentExercise, setCurrentExercise] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showFatigueSelection, setShowFatigueSelection] = useState(false);
  const [exerciseData, setExerciseData] = useState<{exerciseType: string, duration: number, difficulty: string} | null>(null);

  const exercises = [
    {
      id: 'chair',
      title: 'ท่าออกกำลังกายด้วยการนั่งบนเก้าอี้',
      subtitle: '5-10 นาที',
      icon: '🪑',
      difficulty: 'ง่าย',
      color: '#81c784',
      duration: 5 * 60 // 5 minutes in seconds
    },
    {
      id: 'standing',
      title: 'ออกกำลังกายท่ายืน',
      subtitle: '10-15 นาที', 
      icon: '🧍',
      difficulty: 'ปานกลาง',
      color: '#4a90e2',
      duration: 10 * 60 // 10 minutes in seconds
    },
    {
      id: 'stretching',
      title: 'การยืดคลายเส้น',
      subtitle: '5-10 นาที',
      icon: '🧘',
      difficulty: 'ง่าย',
      color: '#ff9800',
      duration: 5 * 60 // 5 minutes in seconds
    },
    {
      id: 'test',
      title: 'Test 10 วินาที',
      subtitle: 'ทดสอบระบบ',
      icon: <TestIcon className="w-12 h-12 text-current" />,
      difficulty: 'ทดสอบ',
      color: '#9c27b0',
      duration: 10 // 10 seconds for testing
    }
  ];

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isPlaying && currentExercise && !isCompleted) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          const exercise = exercises.find(e => e.id === currentExercise);
          if (exercise && prev + 1 >= exercise.duration) {
            // Exercise completed
            setIsPlaying(false);
            setIsCompleted(true);
            
            // Store exercise data for fatigue level selection
            setExerciseData({
              exerciseType: exercise.title,
              duration: Math.floor(currentTime / 60), // actual time in minutes
              difficulty: exercise.difficulty
            });
            setShowFatigueSelection(true);
            
            return exercise.duration;
          }
          return prev + 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, currentExercise, isCompleted, onExerciseComplete, exercises]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetExercise = () => {
    setCurrentTime(0);
    setIsPlaying(false);
    setIsCompleted(false);
    setShowFatigueSelection(false);
    setExerciseData(null);
  };

  const handleStopEarly = () => {
    const exercise = exercises.find(e => e.id === currentExercise);
    if (exercise && currentTime > 0) {
      setIsPlaying(false);
      setIsCompleted(true);
      
      // Store exercise data for fatigue level selection
      setExerciseData({
        exerciseType: exercise.title,
        duration: Math.floor(currentTime / 60), // actual time spent in minutes
        difficulty: exercise.difficulty
      });
      setShowFatigueSelection(true);
    }
  };

  const handleFatigueSelection = (fatigueLevel: number) => {
    if (exerciseData) {
      onExerciseComplete(
        exerciseData.exerciseType,
        exerciseData.duration,
        exerciseData.difficulty,
        fatigueLevel
      );
      setShowFatigueSelection(false);
      // เคลียร์ข้อมูลและไปหน้าแรก
      resetExercise();
      setCurrentExercise(null);
    }
  };

  // Fatigue Selection Screen
  if (showFatigueSelection && exerciseData) {
    return (
      <div className="min-h-screen bg-[#f0f8ff] p-6 flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 pt-8">
          <div className="w-12 h-12"></div> {/* Spacer */}
          <h1 className="text-3xl font-semibold text-[#333]">ระดับความเหนื่อย</h1>
        </div>

        {/* Completion Message */}
        <div className="bg-[#81c784] text-white rounded-3xl p-6 mb-8 text-center">
          <CheckCircleIcon className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-2">เยี่ยมมาก! ออกกำลังกายเสร็จแล้ว</h2>
          <p className="text-lg opacity-90">ใช้เวลา {exerciseData.duration} นาที</p>
        </div>

        {/* Fatigue Level Selection */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-8">
          <h3 className="text-2xl font-semibold text-[#333] mb-4 text-center">
            คุณรู้สึกเหนื่อยแค่ไหนหลังออกกำลังกาย?
          </h3>
          <p className="text-lg text-[#666] mb-6 text-center">
            กรุณาเลือกระดับความเหนื่อยของคุณ
          </p>
          
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((level) => (
              <button
                key={level}
                onClick={() => handleFatigueSelection(level)}
                className="w-full bg-[#f8f9fa] hover:bg-[#e9ecef] border-2 border-[#e0e0e0] hover:border-[#4a90e2] rounded-2xl p-4 transition-all active:scale-95"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {level}
                  </div>
                  <div className="text-left flex-1">
                    <p className="text-xl font-semibold text-[#333]">
                      ระดับ {level} - {
                        level === 1 ? 'เหนื่อยน้อยมาก (สดชื่น)' :
                        level === 2 ? 'เหนื่อยเล็กน้อย' :
                        level === 3 ? 'เหนื่อยปานกลาง' :
                        level === 4 ? 'เหนื่อยมาก' :
                        'เหนื่อยมากที่สุด (หอบหายใจ)'
                      }
                    </p>
                    <p className="text-base text-[#666]">
                      {
                        level === 1 ? 'รู้สึกดี พร้อมทำกิจกรรมต่อ' :
                        level === 2 ? 'เหนื่อยเล็กน้อย แต่ยังสบาย' :
                        level === 3 ? 'เหนื่อยพอควร หายใจหนักเล็กน้อย' :
                        level === 4 ? 'เหนื่อยมาก หายใจหนัก' :
                        'เหนื่อยมากที่สุด ต้องพักผ่อน'
                      }
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          
          <div className="mt-6 bg-[#fff3e0] border border-[#ffb74d] rounded-2xl p-4">
            <p className="text-base text-[#333] text-center">
              💡 ข้อมูลนี้จะช่วยให้เราปรับโปรแกรมการออกกำลังกายให้เหมาะสมกับคุณมากขึ้น
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (currentExercise) {
    const exercise = exercises.find(e => e.id === currentExercise);
    const progress = exercise ? (currentTime / exercise.duration) * 100 : 0;
    
    return (
      <div className="min-h-screen bg-[#f0f8ff] p-6 flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 pt-8">
          <button
            onClick={() => {
              resetExercise();
              setCurrentExercise(null);
            }}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
          >
            <ArrowLeftIcon className="w-6 h-6 text-[#333]" />
          </button>
          <h1 className="text-3xl font-semibold text-[#333]">{exercise?.title}</h1>
        </div>

        {/* Completion Message - แสดงเฉพาะเมื่อยังไม่ได้เลือกระดับความเหนื่อย */}
        {isCompleted && !showFatigueSelection && (
          <div className="bg-[#81c784] text-white rounded-3xl p-6 mb-6 text-center">
            <CheckCircleIcon className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-2">เยี่ยมมาก! ออกกำลังกายครบแล้ว</h2>
            <p className="text-lg opacity-90">กรุณาเลือกระดับความเหนื่อย</p>
          </div>
        )}

        {/* Video Player Mock */}
        <div className="bg-black rounded-3xl mb-8 relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            <div className="text-center">
              <div className="mb-4 text-white flex justify-center">
                {typeof exercise?.icon === 'string' ? (
                  <span className="text-6xl">{exercise.icon}</span>
                ) : (
                  <div className="text-white scale-150">{exercise?.icon}</div>
                )}
              </div>
              <h3 className="text-2xl text-white mb-2">
                {exercise?.id === 'test' ? 'ทดสอบระบบการบันทึก' : 'วิดีโอแนะนำการออกกำลังกาย'}
              </h3>
              <p className="text-lg text-gray-300">{exercise?.subtitle}</p>
              
              {/* Timer Display */}
              <div className="mt-6">
                <div className="text-4xl font-bold text-white mb-2">
                  {formatTime(currentTime)} / {formatTime(exercise?.duration || 0)}
                </div>
                
                {/* Progress Bar */}
                <div className="w-64 h-3 bg-gray-600 rounded-full mx-auto overflow-hidden">
                  <div 
                    className="h-full bg-[#81c784] transition-all duration-1000 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* Play Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
            <div className="flex items-center justify-center gap-6">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                disabled={isCompleted}
                className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg disabled:opacity-50"
              >
                {isPlaying ? (
                  <PauseIcon className="w-8 h-8 text-[#333]" />
                ) : (
                  <PlayIcon className="w-8 h-8 text-[#333] ml-1" />
                )}
              </button>
              <button className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Volume2Icon className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Exercise Info */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
          <h3 className="text-2xl font-semibold text-[#333] mb-4">รายละเอียดการออกกำลังกาย</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 bg-[#81c784] rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">⏱</span>
              </div>
              <div>
                <p className="text-xl font-semibold text-[#333]">ระยะเวลา</p>
                <p className="text-lg text-[#666]">
                  {exercise?.id === 'test' 
                    ? `${exercise.duration} วินาที` 
                    : `${Math.floor((exercise?.duration || 0) / 60)} นาที`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 bg-[#ff9800] rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">📊</span>
              </div>
              <div>
                <p className="text-xl font-semibold text-[#333]">ความคืบหน้า</p>
                <p className="text-lg text-[#666]">{Math.round(progress)}% เสร็จสิ้น</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-auto space-y-4">
          {!isCompleted ? (
            <>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-full bg-[#81c784] text-white rounded-3xl py-6 text-2xl font-semibold shadow-lg active:scale-95 transition-transform text-center"
              >
                {isPlaying ? 'หยุดชั่วคราว' : 'เริ่มออกกำลังกาย'}
              </button>
              
              {((exercise?.id === 'test' && currentTime > 2) || (exercise?.id !== 'test' && currentTime > 60)) && (  // Show for test after 2 seconds, others after 1 minute
                <button
                  onClick={handleStopEarly}
                  className="w-full bg-[#ff9800] text-white rounded-3xl py-6 text-2xl font-semibold shadow-lg active:scale-95 transition-transform text-center"
                >
                  เสร็จสิ้นการออกกำลังกาย
                </button>
              )}
              
              <button
                onClick={resetExercise}
                className="w-full bg-white text-[#333] border-2 border-[#e0e0e0] rounded-3xl py-6 text-2xl font-semibold shadow-lg active:scale-95 transition-transform text-center"
              >
                เริ่มใหม่
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                resetExercise();
                setCurrentExercise(null);
              }}
              className="w-full bg-[#4a90e2] text-white rounded-3xl py-6 text-2xl font-semibold shadow-lg active:scale-95 transition-transform text-center"
            >
              ออกกำลังกายท่าอื่น
            </button>
          )}
          
          <button
            onClick={() => {
              resetExercise();
              setCurrentExercise(null);
            }}
            className="w-full bg-white text-[#333] border-2 border-[#e0e0e0] rounded-3xl py-6 text-2xl font-semibold shadow-lg active:scale-95 transition-transform text-center"
          >
            เลือกท่าออกกำลังกายอื่น
          </button>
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
          <ArrowLeftIcon className="w-6 h-6 text-[#333]" />
        </button>
        <h1 className="text-3xl font-semibold text-[#333]">ออกกำลังกาย</h1>
      </div>

      {/* Exercise Categories */}
      <div className="flex-1">
        <h2 className="text-2xl font-semibold text-[#333] mb-6">เลือกประเภทการออกกำลังกาย</h2>
        
        <div className="space-y-4">
          {exercises.map((exercise) => (
            <button
              key={exercise.id}
              onClick={() => setCurrentExercise(exercise.id)}
              className="w-full bg-white rounded-3xl p-6 shadow-lg border-2 border-[#e0e0e0] hover:border-[#4a90e2] transition-all duration-200 active:scale-95"
            >
              <div className="flex items-center gap-6">
                <div 
                  className="w-20 h-20 rounded-3xl flex items-center justify-center"
                  style={{ backgroundColor: exercise.color + '20', color: exercise.color }}
                >
                  {typeof exercise.icon === 'string' ? (
                    <span className="text-4xl">{exercise.icon}</span>
                  ) : (
                    <div className="scale-75">{exercise.icon}</div>
                  )}
                </div>
                <div className="text-left flex-1">
                  <h3 className="text-2xl font-semibold text-[#333] mb-1">{exercise.title}</h3>
                  <p className="text-lg text-[#666]">{exercise.subtitle}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Motivational Message */}
        <div className="mt-8 bg-gradient-to-r from-[#81c784] to-[#4a90e2] rounded-3xl p-6 text-white text-center">
          <div className="text-4xl mb-3">💪</div>
          <h3 className="text-2xl font-semibold mb-2">เริ่มต้นวันใหม่<br/>ด้วยการออกกำลังกาย</h3>
          <p className="text-lg opacity-90">การเคลื่อนไหวเพียงเล็กน้อยก็ดีต่อสุขภาพแล้ว</p>
        </div>
      </div>
    </div>
  );
}