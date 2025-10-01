import { ArrowLeft, Phone, PhoneOff, Mic, MicOff, Video, VideoOff } from "lucide-react";
import { useState, useEffect } from "react";

interface CallScreenProps {
  onNavigate: (screen: string) => void;
  mode: 'elderly' | 'family';
}

export function CallScreen({ onNavigate, mode }: CallScreenProps) {
  const isElderly = mode === 'elderly';
  const memberName = isElderly ? 'ลูกสาว' : 'คุณพ่อ';
  const memberAvatar = isElderly ? '👩‍🦳' : '👨‍🦲';
  const callType = 'voice';
  const [isConnected, setIsConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(callType === 'video');
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    // Simulate call connection after 3 seconds
    const connectTimer = setTimeout(() => {
      setIsConnected(true);
    }, 3000);

    return () => clearTimeout(connectTimer);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isConnected) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isConnected]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    // กลับไปหน้าแชทครอบครัวตามโหมด
    if (isElderly) {
      onNavigate('chat'); // แชทกลุ่มครอบครัว สำหรับผู้สูงอายุ
    } else {
      onNavigate('chat'); // แชทกับครอบครัว สำหรับลูกหลาน
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2c3e50] to-[#4a6741] p-6 flex flex-col text-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pt-8">
        <button
          onClick={handleEndCall}
          className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center"
        >
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        <div className="text-center">
          <p className="text-lg text-white/80">
            {isConnected ? 'กำลังสนทนา' : 'กำลังเชื่อมต่อ...'}
          </p>
          {isConnected && (
            <p className="text-base text-white/60">{formatDuration(callDuration)}</p>
          )}
        </div>
        <div className="w-12" /> {/* Spacer */}
      </div>

      {/* Video/Avatar Area */}
      <div className="flex-1 flex items-center justify-center mb-8">
        {isVideoOn && isConnected ? (
          <div className="relative w-full max-w-sm aspect-[3/4] bg-black rounded-3xl overflow-hidden">
            {/* Simulated video call */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">{memberAvatar}</div>
                <p className="text-xl text-white">📹 วิดีโอคอล</p>
              </div>
            </div>
            
            {/* Self video (small window) */}
            <div className="absolute top-4 right-4 w-20 h-28 bg-blue-900 rounded-xl flex items-center justify-center">
              <span className="text-2xl">👤</span>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <div className="w-32 h-32 sm:w-40 sm:h-40 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 text-6xl sm:text-7xl">
              {memberAvatar}
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold mb-2">{memberName}</h2>
            <p className="text-xl text-white/80">
              {isConnected ? (
                callType === 'video' ? '📹 วิดีโอคอล' : '📞 สายเสียง'
              ) : (
                <>
                  <span className="animate-pulse">●</span> กำลังเชื่อมต่อ...
                </>
              )}
            </p>
          </div>
        )}
      </div>

      {/* Call Controls */}
      <div className="flex items-center justify-center gap-6 mb-8">
        {/* Mute */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${
            isMuted ? 'bg-red-500' : 'bg-white/20'
          }`}
          disabled={!isConnected}
        >
          {isMuted ? (
            <MicOff className="w-8 h-8 text-white" />
          ) : (
            <Mic className="w-8 h-8 text-white" />
          )}
        </button>

        {/* End Call */}
        <button
          onClick={handleEndCall}
          className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
        >
          <PhoneOff className="w-10 h-10 text-white" />
        </button>

        {/* Video Toggle */}
        {callType === 'video' && (
          <button
            onClick={() => setIsVideoOn(!isVideoOn)}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${
              !isVideoOn ? 'bg-red-500' : 'bg-white/20'
            }`}
            disabled={!isConnected}
          >
            {isVideoOn ? (
              <Video className="w-8 h-8 text-white" />
            ) : (
              <VideoOff className="w-8 h-8 text-white" />
            )}
          </button>
        )}
      </div>

      {/* Quick Actions */}
      {isConnected && (
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-white/20 rounded-2xl p-4 text-center active:scale-95 transition-transform">
            <span className="text-2xl block mb-2">❤️</span>
            <span className="text-base">ส่งหัวใจ</span>
          </button>
          <button className="bg-white/20 rounded-2xl p-4 text-center active:scale-95 transition-transform">
            <span className="text-2xl block mb-2">👋</span>
            <span className="text-base">โบกมือ</span>
          </button>
        </div>
      )}
    </div>
  );
}