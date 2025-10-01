import { useState } from "react";
import { ArrowLeft, Search, UserPlus, Phone, Check, X } from "lucide-react";
import { 
  searchUserByPhone, 
  createFamilyConnection,
  getFamilyConnections,
  updateFamilyConnectionStatus,
  deleteFamilyConnection,
  type User,
  type FamilyConnection 
} from "../lib/supabase-demo";

interface AddFriendScreenProps {
  onNavigate: (screen: string) => void;
  currentUser: User | null;
  mode: 'elderly' | 'family';
}

export function AddFriendScreen({ onNavigate, currentUser, mode }: AddFriendScreenProps) {
  const [searchPhone, setSearchPhone] = useState("");
  const [searchResult, setSearchResult] = useState<User | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'search' | 'requests'>('search');
  const [pendingRequests, setPendingRequests] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearchUser = async () => {
    if (!searchPhone.trim()) {
      setError("กรุณากรอกเบอร์โทรศัพท์");
      return;
    }

    setIsSearching(true);
    setError(null);
    setSearchResult(null);

    try {
      const { data, error } = await searchUserByPhone(searchPhone);
      
      if (error) {
        setError(error.message);
        return;
      }

      if (!data) {
        setError("ไม่พบผู้ใช้ที่มีเบอร์โทรนี้");
        return;
      }

      if (data.id === currentUser?.id) {
        setError("ไม่สามารถเพิ่มตัวเองเป็นเพื่อนได้");
        return;
      }

      setSearchResult(data);
    } catch (err) {
      setError("เกิดข้อผิดพลาดในการค้นหา");
    } finally {
      setIsSearching(false);
    }
  };

  const handleSendFriendRequest = async (relationship: string = 'เพื่อน') => {
    if (!currentUser || !searchResult) return;

    setIsLoading(true);
    setError(null);

    try {
      // สร้างการเชื่อมต่อครอบครัวใหม่
      const connectionData = {
        elderly_user_id: currentUser.user_mode === 'elderly' ? currentUser.id : searchResult.id,
        family_user_id: currentUser.user_mode === 'family' ? currentUser.id : searchResult.id,
        relationship: relationship,
        status: 'pending' as const
      };

      const { data, error } = await createFamilyConnection(connectionData);

      if (error) {
        setError(error.message);
        return;
      }

      setSuccess("ส่งคำขอเป็นเพื่อนเรียบร้อยแล้ว");
      setSearchResult(null);
      setSearchPhone("");
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError("เกิดข้อผิดพลาดในการส่งคำขอ");
    } finally {
      setIsLoading(false);
    }
  };

  const loadPendingRequests = async () => {
    if (!currentUser) return;

    setIsLoading(true);
    try {
      const { data, error } = await getFamilyConnections(currentUser.id);
      if (!error && data) {
        // Filter เฉพาะคำขอที่ยังรอ
        const pending = data.filter(conn => conn.status === 'pending');
        setPendingRequests(pending);
      }
    } catch (err) {
      console.error('Error loading pending requests:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAcceptRequest = async (connectionId: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await updateFamilyConnectionStatus(connectionId, 'accepted');
      if (!error) {
        setSuccess("ยอมรับคำขอเป็นเพื่อนแล้ว");
        loadPendingRequests(); // Reload pending requests
        setTimeout(() => setSuccess(null), 3000);
      } else {
        setError(error.message);
      }
    } catch (err) {
      setError("เกิดข้อผิดพลาดในการยอมรับคำขอ");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRejectRequest = async (connectionId: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await deleteFamilyConnection(connectionId);
      if (!error) {
        setSuccess("ปฏิเสธคำขอเป็นเพื่อนแล้ว");
        loadPendingRequests(); // Reload pending requests
        setTimeout(() => setSuccess(null), 3000);
      } else {
        setError(error.message);
      }
    } catch (err) {
      setError("เกิดข้อผิดพลาดในการปฏิเสธคำขอ");
    } finally {
      setIsLoading(false);
    }
  };

  // Load pending requests when switching to requests tab
  const handleTabChange = (tab: 'search' | 'requests') => {
    setActiveTab(tab);
    if (tab === 'requests') {
      loadPendingRequests();
    }
  };

  const formatPhone = (phone: string) => {
    // Format phone number for display
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
      return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }
    return phone;
  };

  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      {/* Header */}
      <div className="bg-white p-4 shadow-lg sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('family')}
            className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-6 h-6 text-[#333]" />
          </button>
          
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-[#333]">เพิ่มเพื่อน</h1>
            <p className="text-base text-[#666]">ค้นหาและเชื่อมต่อกับครอบครัว</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex mt-4 bg-gray-100 rounded-2xl p-1">
          <button
            onClick={() => handleTabChange('search')}
            className={`flex-1 py-3 px-4 rounded-xl transition-colors ${
              activeTab === 'search'
                ? 'bg-white text-[#4a90e2] shadow-sm'
                : 'text-[#666]'
            }`}
          >
            <Search className="w-5 h-5 mx-auto mb-1" />
            <span className="text-sm font-medium">ค้นหาเพื่อน</span>
          </button>
          <button
            onClick={() => handleTabChange('requests')}
            className={`flex-1 py-3 px-4 rounded-xl transition-colors ${
              activeTab === 'requests'
                ? 'bg-white text-[#4a90e2] shadow-sm'
                : 'text-[#666]'
            }`}
          >
            <UserPlus className="w-5 h-5 mx-auto mb-1" />
            <span className="text-sm font-medium">คำขอเพื่อน</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4">
        {activeTab === 'search' ? (
          <>
            {/* Search Section */}
            <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
              <h2 className="text-xl font-semibold text-[#333] mb-4">ค้นหาด้วยเบอร์โทร</h2>
              
              <div className="space-y-4">
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#666]" />
                  <input
                    type="tel"
                    value={searchPhone}
                    onChange={(e) => setSearchPhone(e.target.value)}
                    placeholder="กรอกเบอร์โทรศัพท์ (เช่น 081-234-5678)"
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:border-[#4a90e2] focus:outline-none text-lg"
                    maxLength={12}
                  />
                </div>

                <button
                  onClick={handleSearchUser}
                  disabled={isSearching || !searchPhone.trim()}
                  className={`w-full py-4 rounded-2xl font-medium text-lg transition-colors ${
                    isSearching || !searchPhone.trim()
                      ? 'bg-gray-300 text-gray-500'
                      : 'bg-[#4a90e2] text-white hover:bg-[#357abd] active:scale-95'
                  }`}
                >
                  {isSearching ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      กำลังค้นหา...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <Search className="w-5 h-5" />
                      ค้นหา
                    </div>
                  )}
                </button>
              </div>
            </div>

            {/* Search Result */}
            {searchResult && (
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
                <h3 className="text-lg font-semibold text-[#333] mb-4">ผลการค้นหา</h3>
                
                <div className="flex items-center gap-4 p-4 bg-[#f0f8ff] rounded-2xl mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center text-2xl">
                    👤
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-[#333]">{searchResult.name}</h4>
                    <p className="text-base text-[#666]">{formatPhone(searchResult.phone)}</p>
                    <p className="text-sm text-[#666]">โหมด: {searchResult.user_mode === 'elderly' ? 'ผู้สูงอายุ' : 'ครอบครัว'}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h5 className="text-base font-medium text-[#333]">เลือกความสัมพันธ์:</h5>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {mode === 'elderly' ? [
                      { label: 'ลูกชาย', value: 'ลูกชาย' },
                      { label: 'ลูกสาว', value: 'ลูกสาว' },
                      { label: 'หลานชาย', value: 'หลานชาย' },
                      { label: 'หลานสาว', value: 'หลานสาว' }
                    ] : [
                      { label: 'คุณพ่อ', value: 'คุณพ่อ' },
                      { label: 'คุณแม่', value: 'คุณแม่' },
                      { label: 'ปู่/ตา', value: 'ปู่/ตา' },
                      { label: 'ย่า/ยาย', value: 'ย่า/ยาย' }
                    ].map((rel) => (
                      <button
                        key={rel.value}
                        onClick={() => handleSendFriendRequest(rel.value)}
                        disabled={isLoading}
                        className="py-3 px-4 bg-[#81c784] text-white rounded-xl font-medium hover:bg-[#66bb6a] active:scale-95 transition-all disabled:opacity-50"
                      >
                        {rel.label}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => handleSendFriendRequest('เพื่อน')}
                    disabled={isLoading}
                    className="w-full py-3 bg-[#ff9800] text-white rounded-xl font-medium hover:bg-[#f57c00] active:scale-95 transition-all disabled:opacity-50"
                  >
                    เพิ่มเป็นเพื่อน
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          /* Pending Requests Section */
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-[#333] mb-4">คำขอเป็นเพื่อนที่รออยู่</h2>
            
            {isLoading ? (
              <div className="text-center py-8">
                <div className="w-8 h-8 border-2 border-[#4a90e2] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-[#666]">กำลังโหลด...</p>
              </div>
            ) : pendingRequests.length === 0 ? (
              <div className="text-center py-8">
                <UserPlus className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-[#666] text-lg">ไม่มีคำขอเป็นเพื่อนใหม่</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingRequests.map((request) => (
                  <div key={request.id} className="flex items-center gap-4 p-4 bg-[#f0f8ff] rounded-2xl">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#4a90e2] to-[#81c784] rounded-full flex items-center justify-center text-lg">
                      👤
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-[#333]">{request.sender?.name || 'ไม่ทราบชื่อ'}</h4>
                      <p className="text-sm text-[#666]">ต้องการเป็น{request.relationship}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAcceptRequest(request.id)}
                        disabled={isLoading}
                        className="w-10 h-10 bg-[#81c784] rounded-full flex items-center justify-center active:scale-95 transition-transform disabled:opacity-50"
                      >
                        <Check className="w-5 h-5 text-white" />
                      </button>
                      <button
                        onClick={() => handleRejectRequest(request.id)}
                        disabled={isLoading}
                        className="w-10 h-10 bg-[#ef5350] rounded-full flex items-center justify-center active:scale-95 transition-transform disabled:opacity-50"
                      >
                        <X className="w-5 h-5 text-white" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="fixed top-4 left-4 right-4 z-50 bg-[#81c784] text-white rounded-2xl p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <Check className="w-6 h-6" />
              <p className="font-medium">{success}</p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-[#ffebee] border border-[#ef5350] rounded-2xl p-4 mb-4">
            <p className="text-[#c62828] font-medium">{error}</p>
            <button
              onClick={() => setError(null)}
              className="mt-2 text-[#c62828] text-sm underline"
            >
              ปิด
            </button>
          </div>
        )}

        {/* Demo Instructions */}
        <div className="bg-[#fff3e0] rounded-2xl p-4 mt-6">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-[#ffb74d] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-sm">💡</span>
            </div>
            <div>
              <h4 className="font-semibold text-[#e65100] mb-1">วิธีทดสอบ:</h4>
              <p className="text-[#e65100] text-sm leading-relaxed">
                1. สร้างบัญชีใหม่ด้วยเบอร์โทรต่างกัน<br/>
                2. ค้นหาเบอร์ของบัญชีอื่นที่สร้างไว้<br/>
                3. ส่งคำขอเป็นเพื่อน<br/>
                4. สลับไปบัญชีอื่นเพื่อยอมรับคำขอ
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}