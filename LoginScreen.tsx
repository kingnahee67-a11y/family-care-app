import { useState } from "react";

interface LoginScreenProps {
  onLogin: (name: string, phone: string) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({ name: "", phone: "" });
  const [existingUser, setExistingUser] = useState<{name: string, lastLogin: string} | null>(null);
  const [isNameAutoFilled, setIsNameAutoFilled] = useState(false); // ติดตามว่าชื่อถูก auto-fill หรือไม่

  const validatePhone = (phoneNumber: string) => {
    // ตรวจสอบเบอร์โทรไทย (08xxxxxxxx หรือ 06xxxxxxxx หรือ 09xxxxxxxx)
    const phoneRegex = /^(08|06|09)\d{8}$/;
    return phoneRegex.test(phoneNumber.replace(/\s|-/g, ""));
  };

  const formatPhone = (value: string) => {
    // ลบอักขระที่ไม่ใช่ตัวเลข
    const numbers = value.replace(/\D/g, "");
    
    // จัดรูปแบบเป็น 0XX-XXX-XXXX
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
  };

  const checkExistingUser = (phoneNumber: string) => {
    try {
      const users = localStorage.getItem('family-care-users');
      if (users) {
        const userList = JSON.parse(users);
        const cleanPhone = phoneNumber.replace(/\D/g, "");
        const user = userList.find((u: any) => u.phone.replace(/\D/g, "") === cleanPhone);
        if (user) {
          setExistingUser({
            name: user.name,
            lastLogin: new Date(user.lastLoginAt).toLocaleDateString('th-TH')
          });
          setName(user.name); // Auto-fill name for existing user
          setIsNameAutoFilled(true); // ทำเครื่องหมายว่าชื่อถูก auto-fill
        } else {
          setExistingUser(null);
        }
      }
    } catch (error) {
      console.error('Error checking existing user:', error);
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formattedPhone = formatPhone(e.target.value);
    setPhone(formattedPhone);
    
    // ตรวจสอบสมาชิกเก่าเมื่อเบอร์โทรครบ 10 ตัว
    const cleanPhone = formattedPhone.replace(/\D/g, "");
    if (cleanPhone.length === 10) {
      checkExistingUser(formattedPhone);
    } else {
      // ถ้าเคยเป็น existing user และชื่อถูก auto-fill ให้ลบชื่อออก
      // แต่ถ้าผู้ใช้พิมพ์เอง ก็ไม่ต้องลบ
      if (existingUser && isNameAutoFilled) {
        setName("");
        setIsNameAutoFilled(false);
      }
      setExistingUser(null);
    }
    
    // ลบข้อผิดพลาดเมื่อผู้ใช้เริ่มพิมพ์
    if (errors.phone) {
      setErrors(prev => ({ ...prev, phone: "" }));
    }
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    setIsNameAutoFilled(false); // ผู้ใช้พิมพ์เอง ไม่ใช่ auto-fill
    
    // ลบข้อผิดพลาดเมื่อผู้ใช้เริ่มพิมพ์
    if (errors.name) {
      setErrors(prev => ({ ...prev, name: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = { name: "", phone: "" };
    
    // ตรวจสอบชื่อ
    if (!name.trim()) {
      newErrors.name = "กรุณากรอกชื่อ";
    } else if (name.trim().length < 2) {
      newErrors.name = "ชื่อต้องมีอย่างน้อย 2 ตัวอักษร";
    }
    
    // ตรวจสอบเบอร์โทร
    const cleanPhone = phone.replace(/\s|-/g, "");
    if (!cleanPhone) {
      newErrors.phone = "กรุณากรอกเบอร์โทรศัพท์";
    } else if (!validatePhone(cleanPhone)) {
      newErrors.phone = "เบอร์โทรศัพท์ไม่ถูกต้อง (ต้องขึ้นต้นด้วย 08, 06, หรือ 09)";
    }
    
    setErrors(newErrors);
    
    // ถ้าไม่มีข้อผิดพลาด ให้ส่งข้อมูลไปยืนยัน OTP
    if (!newErrors.name && !newErrors.phone) {
      onLogin(name.trim(), cleanPhone);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm px-4 py-6">
        <div className="flex flex-col items-center">
          <h1 className="text-center text-[#4a90e2]">
            ยินดีต้อนรับสู่แอป Family Care
          </h1>
          <p className="mt-2 text-center text-gray-600">
            แอปดูแลสุขภาพสำหรับผู้สูงอายุและครอบครัว
          </p>
        </div>
      </div>

      {/* Login Form */}
      <div className="flex-1 px-6 py-8">
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <h2 className="text-center text-[#4a90e2] mb-6">
            เข้าสู่ระบบ
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Input */}
            <div>
              <label className="block text-gray-700 mb-3">
                ชื่อ-นามสกุล
              </label>
              <input
                type="text"
                value={name}
                onChange={handleNameChange}
                className={`w-full px-6 py-4 rounded-2xl border-2 ${
                  errors.name 
                    ? "border-red-300 bg-red-50" 
                    : "border-gray-200 bg-gray-50 focus:border-[#4a90e2] focus:bg-white"
                } transition-colors duration-200`}
                placeholder="กรอกชื่อ-นามสกุล"
                autoComplete="name"
              />
              {errors.name && (
                <p className="mt-2 text-red-500">{errors.name}</p>
              )}
            </div>

            {/* Phone Input */}
            <div>
              <label className="block text-gray-700 mb-3">
                เบอร์โทรศัพท์
              </label>
              <input
                type="tel"
                value={phone}
                onChange={handlePhoneChange}
                className={`w-full px-6 py-4 rounded-2xl border-2 ${
                  errors.phone 
                    ? "border-red-300 bg-red-50" 
                    : "border-gray-200 bg-gray-50 focus:border-[#4a90e2] focus:bg-white"
                } transition-colors duration-200`}
                placeholder="08X-XXX-XXXX"
                autoComplete="tel"
                maxLength={12}
              />
              {errors.phone && (
                <p className="mt-2 text-red-500">{errors.phone}</p>
              )}
              
              {/* Welcome back message for existing users */}
              {existingUser && (
                <div className="mt-3 p-3 bg-[#e8f5e8] border border-[#81c784] rounded-2xl">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#81c784] rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-semibold">
                        {existingUser.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-[#2e7d32] font-semibold">ยินดีต้อนรับกลับมา!</p>
                      <p className="text-[#2e7d32] text-sm">
                        เข้าใช้งานครั้งล่าสุด: {existingUser.lastLogin}
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {!existingUser && (
                <p className="mt-2 text-gray-500 text-sm">
                  ตัวอย่าง: 081-234-5678
                </p>
              )}
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-[#4a90e2] text-white py-4 rounded-2xl hover:bg-[#357abd] transition-colors duration-200 shadow-lg min-touch-target text-center"
            >
              ส่งรหัส OTP
            </button>
          </form>

          {/* Info */}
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
                <p className="text-[#e65100] leading-relaxed">
                  ระบบจะส่งรหัส OTP ไปยังเบอร์โทรศัพท์ที่กรอก
                  เพื่อยืนยันตัวตนของท่าน
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4">
        <p className="text-center text-gray-500 text-sm">
          แอป Family Care - ดูแลสุขภาพด้วยใจ ใส่ใจทุกวัน
        </p>
      </div>
    </div>
  );
}