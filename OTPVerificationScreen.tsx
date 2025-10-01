import { useState, useEffect, useRef } from "react";

interface OTPVerificationScreenProps {
  phone: string;
  name: string;
  onVerifySuccess: (otp: string) => void;
  onBack: () => void;
}

export function OTPVerificationScreen({ 
  phone, 
  name, 
  onVerifySuccess, 
  onBack 
}: OTPVerificationScreenProps) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes
  const [canResend, setCanResend] = useState(false);
  
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Countdown timer
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatPhone = (phoneNumber: string) => {
    // แสดงเบอร์โทรในรูปแบบ 08X-XXX-XXXX
    if (phoneNumber.length === 10) {
      return `${phoneNumber.slice(0, 3)}-${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6)}`;
    }
    return phoneNumber;
  };

  const handleOtpChange = (index: number, value: string) => {
    // ยอมรับเฉพาะตัวเลข
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    // เลื่อนไปช่องถัดไปอัตโนมัติ
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // ตรวจสอบ OTP อัตโนมัติเมื่อกรอกครบ
    if (value && index === 5) {
      const fullOtp = newOtp.join("");
      if (fullOtp.length === 6) {
        handleVerifyOtp(fullOtp);
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    // กดลบไปช่องก่อนหน้า
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/\D/g, "");
    
    if (pastedData.length === 6) {
      const newOtp = pastedData.split("");
      setOtp(newOtp);
      setError("");
      
      // ให้โฟกัสไปที่ช่องสุดท้าย
      inputRefs.current[5]?.focus();
      
      // ตรวจสอบ OTP อัตโนมัติ
      handleVerifyOtp(pastedData);
    }
  };

  const handleVerifyOtp = async (otpCode: string) => {
    setIsLoading(true);
    setError("");

    try {
      // จำลองการตรวจสอบ OTP
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // สำหรับ demo นี้ รับ OTP ใดๆ ที่มี 6 หลัก
      if (otpCode && otpCode.length === 6 && /^\d+$/.test(otpCode)) {
        onVerifySuccess(otpCode);
      } else {
        setError("รหัส OTP ไม่ถูกต้อง กรุณาลองใหม่");
        setOtp(["", "", "", "", "", ""]);
        inputRefs.current[0]?.focus();
      }
    } catch (err) {
      setError("เกิดข้อผิดพลาด กรุณาลองใหม่");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setCanResend(false);
    setTimeLeft(120);
    setError("");
    setOtp(["", "", "", "", "", ""]);
    
    try {
      // จำลองการส่ง OTP ใหม่
      await new Promise(resolve => setTimeout(resolve, 1000));
      // ในการใช้งานจริง ควรเรียก API เพื่อส่ง OTP ใหม่
    } catch (err) {
      setError("ไม่สามารถส่งรหัส OTP ใหม่ได้ กรุณาลองใหม่");
      setCanResend(true);
    }
    
    inputRefs.current[0]?.focus();
  };

  const handleManualVerify = () => {
    const otpCode = otp.join("");
    if (otpCode.length === 6) {
      handleVerifyOtp(otpCode);
    } else {
      setError("กรุณากรอกรหัส OTP ให้ครบ 6 หลัก");
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm px-4 py-6">
        <div className="flex items-center mb-4">
          <button
            onClick={onBack}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors min-touch-target"
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6 text-gray-600">
              <path
                fill="currentColor"
                d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"
              />
            </svg>
          </button>
          <div className="flex-1">
            <h1 className="text-center text-[#4a90e2]">
              ยืนยันตัวตน
            </h1>
          </div>
        </div>
      </div>

      {/* OTP Form */}
      <div className="flex-1 px-6 py-8">
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <h2 className="text-center text-[#4a90e2] mb-4">
            กรอกรหัส OTP
          </h2>
          
          <div className="text-center mb-6">
            <p className="text-gray-600 leading-relaxed">
              รหัสยืนยันได้ส่งไปยังเบอร์โทร
            </p>
            <p className="text-[#4a90e2] mt-2">
              {formatPhone(phone)}
            </p>
            <p className="text-gray-500 mt-1">
              สำหรับ คุณ{name}
            </p>
          </div>

          {/* OTP Input */}
          <div className="flex justify-center space-x-3 mb-6">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={index === 0 ? handlePaste : undefined}
                className={`w-12 h-14 text-center border-2 rounded-xl ${
                  error 
                    ? "border-red-300 bg-red-50" 
                    : "border-gray-200 bg-gray-50 focus:border-[#4a90e2] focus:bg-white"
                } transition-colors duration-200`}
                disabled={isLoading}
              />
            ))}
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl">
              <p className="text-red-600 text-center">{error}</p>
            </div>
          )}

          {/* Verify Button */}
          <button
            onClick={handleManualVerify}
            disabled={isLoading || otp.join("").length !== 6}
            className={`w-full py-4 rounded-2xl transition-colors duration-200 shadow-lg min-touch-target ${
              isLoading || otp.join("").length !== 6
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-[#4a90e2] text-white hover:bg-[#357abd]"
            }`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>กำลังตรวจสอบ...</span>
              </div>
            ) : (
              "ยืนยันรหัส OTP"
            )}
          </button>

          {/* Resend OTP */}
          <div className="mt-6 text-center">
            {timeLeft > 0 ? (
              <p className="text-gray-500">
                ส่งรหัสใหม่ได้ใน {formatTime(timeLeft)}
              </p>
            ) : (
              <button
                onClick={handleResendOtp}
                disabled={!canResend}
                className={`text-[#4a90e2] hover:text-[#357abd] transition-colors min-touch-target ${
                  !canResend ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                ส่งรหัส OTP ใหม่
              </button>
            )}
          </div>

          {/* Demo Info */}
          <div className="mt-6 p-4 bg-[#fff3e0] rounded-2xl">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 mt-1 bg-[#ffb74d] rounded-full flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-white">
                  <path
                    fill="currentColor"
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-[#e65100] text-sm leading-relaxed">
                  <strong>สำหรับการทดสอบ:</strong><br />
                  กรอกรหัส 6 หลักใดก็ได้ (เช่น <strong>123456</strong>)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}