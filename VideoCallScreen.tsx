import { ArrowLeft, Video, VideoOff, Mic, MicOff, Phone, PhoneOff, RotateCcw } from "lucide-react";
import { useState } from "react";

interface VideoCallScreenProps {
  onNavigate: (screen: string) => void;
  mode: 'elderly' | 'family';
}

export function VideoCallScreen({ onNavigate, mode }: VideoCallScreenProps) {
  const isElderly = mode === 'elderly';
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const contactName = isElderly ? "ลูกสาว" : "คุณพ่อ";
  
  const handleCall = () => {
    setIsConnecting(true);
    // Simulate connecting
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
    }, 3000);
  };

  const handleEndCall = () => {
    setIsConnected(false);
    setIsConnecting(false);
    // กลับไปหน้าแชทครอบครัวตามโหมด
    if (isElderly) {
      onNavigate('chat'); // แชทกลุ่มครอบครัว สำหรับผู้สูงอายุ
    } else {
      onNavigate('chat'); // แชทกับครอบครัว สำหรับลูกหลาน
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] to-[#16213e] flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 p-6 pt-12">
        <button
          onClick={() => onNavigate(isElderly ? 'chat' : 'chat')}
          className="w-12 h-12 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center"
        >
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        <h1 className={`font-semibold text-white ${isElderly ? 'text-3xl' : 'text-2xl'}`}>
          วิดีโอคอล
        </h1>
      </div>

      {/* Video Area */}
      <div className="flex-1 p-6 flex flex-col">
        {/* Main Video */}
        <div className="bg-gray-900 rounded-3xl overflow-hidden mb-4 relative flex-1 min-h-[300px] flex items-center justify-center">
          {isConnected ? (
            <div className="w-full h-full bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">👩‍🦳</span>
                </div>
                <p className="text-white text-2xl font-semibold">{contactName}</p>
                <p className="text-gray-300 text-lg">00:45</p>
              </div>
            </div>
          ) : isConnecting ? (
            <div className="text-center">
              <div className="w-20 h-20 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-white text-xl">กำลังเชื่อมต่อ...</p>
              <p className="text-gray-300 text-lg">กำลังโทรหา {contactName}</p>
            </div>
          ) : (
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="w-16 h-16 text-gray-400" />
              </div>
              <p className="text-white text-xl">พร้อมโทรหา {contactName}</p>
              <p className="text-gray-300 text-base">กดปุ่มโทรเพื่อเริ่มต้น</p>
            </div>
          )}

          {/* Self Video (Picture in Picture) */}
          {isConnected && (
            <div className="absolute top-4 right-4 w-24 h-32 bg-gray-800 rounded-2xl overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-green-900 to-blue-900 flex items-center justify-center">
                <span className="text-2xl">👨‍🦲</span>
              </div>
            </div>
          )}
        </div>

        {/* Contact Info */}
        <div className="bg-black/20 backdrop-blur-sm rounded-2xl p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center">
              <span className="text-2xl">👩‍🦳</span>
            </div>
            <div className="flex-1">
              <h3 className={`font-semibold text-white ${isElderly ? 'text-2xl' : 'text-xl'}`}>
                {contactName}
              </h3>
              <p className={`text-gray-300 ${isElderly ? 'text-lg' : 'text-base'}`}>
                {isElderly ? 'ลูกสาวคนโต' : 'คุณพ่อ'}
              </p>
              <p className={`text-gray-400 ${isElderly ? 'text-base' : 'text-sm'}`}>
                พร้อมรับสาย
              </p>
            </div>
            <div className="text-right">
              <p className="text-green-400 text-sm">● ออนไลน์</p>
            </div>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex justify-center gap-4">
          {!isConnected && !isConnecting && (
            <button
              onClick={handleCall}
              className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors active:scale-95"
            >
              <Phone className="w-8 h-8 text-white" />
            </button>
          )}

          {(isConnected || isConnecting) && (
            <>
              {/* Video Toggle */}
              <button
                onClick={() => setIsVideoOn(!isVideoOn)}
                className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-colors active:scale-95 ${
                  isVideoOn ? 'bg-gray-600' : 'bg-red-500'
                }`}
              >
                {isVideoOn ? (
                  <Video className="w-6 h-6 text-white" />
                ) : (
                  <VideoOff className="w-6 h-6 text-white" />
                )}
              </button>

              {/* Mic Toggle */}
              <button
                onClick={() => setIsMicOn(!isMicOn)}
                className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-colors active:scale-95 ${
                  isMicOn ? 'bg-gray-600' : 'bg-red-500'
                }`}
              >
                {isMicOn ? (
                  <Mic className="w-6 h-6 text-white" />
                ) : (
                  <MicOff className="w-6 h-6 text-white" />
                )}
              </button>

              {/* Camera Switch */}
              <button
                className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-700 transition-colors active:scale-95"
              >
                <RotateCcw className="w-6 h-6 text-white" />
              </button>

              {/* End Call */}
              <button
                onClick={handleEndCall}
                className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors active:scale-95"
              >
                <PhoneOff className="w-8 h-8 text-white" />
              </button>
            </>
          )}
        </div>

        {/* Help Text */}
        {isElderly && !isConnected && (
          <div className="mt-6 text-center">
            <p className="text-gray-300 text-lg leading-relaxed">
              📱 กดปุ่มเขียวเพื่อโทรหาลูกหลาน<br />
              🎥 คุยหน้ากันได้ทันที
            </p>
          </div>
        )}
      </div>
    </div>
  );
}