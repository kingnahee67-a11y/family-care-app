import { useState, useEffect } from "react";
import { LoginScreen } from "./components/LoginScreen";
import { OTPVerificationScreen } from "./components/OTPVerificationScreen";
import { UserSelectionScreen } from "./components/UserSelectionScreen";
import { HomeScreen } from "./components/HomeScreen";
import { FamilyHomeScreen } from "./components/FamilyHomeScreen";
import { ExerciseScreen } from "./components/ExerciseScreen";
import { HealthRecordScreen } from "./components/HealthRecordScreen";
import { FamilyConnectScreen } from "./components/FamilyConnectScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { HelpScreen } from "./components/HelpScreen";
import { ManualScreen } from "./components/ManualScreen";
import { ManualDetailScreen } from "./components/ManualDetailScreen";
import { ContactScreen } from "./components/ContactScreen";
import { VideoCallScreen } from "./components/VideoCallScreen";
import { CallScreen } from "./components/CallScreen";
import { ChatScreen } from "./components/ChatScreen";
import { IndividualChatScreen } from "./components/IndividualChatScreen";
import { GroupMessageScreen } from "./components/GroupMessageScreen";
import { ContactListScreen } from "./components/ContactListScreen";
import { SupportMessageScreen } from "./components/SupportMessageScreen";
import { SupportChatScreen } from "./components/SupportChatScreen";
import { NotificationManagementScreen } from "./components/NotificationManagementScreen";
import { HealthHistoryScreen } from "./components/HealthHistoryScreen";
import { NotificationModal } from "./components/NotificationModal";
import { LoadingScreen } from "./components/LoadingScreen";
import { DemoNotice } from "./components/DemoNotice";
import { AddFriendScreen } from "./components/AddFriendScreen";
import { 
  supabase, 
  getCurrentUser, 
  signInWithOTP, 
  verifyOTP, 
  signOut,
  createUserProfile,
  updateUserProfile,
  createExerciseRecord,
  getExerciseRecords,
  createHealthRecord,
  getHealthRecords,
  getFamilyConnections,
  sendMessage,
  getMessages,
  createNotification,
  getNotifications,
  subscribeToMessages,
  subscribeToNotifications,
  onAuthStateChange,
  type User,
  type ExerciseRecord,
  type HealthRecord,
  type FamilyConnection,
  type Message,
  type Notification
} from "./lib/supabase-demo";
import { APP_CONFIG } from "./lib/config";

interface Contact {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  status: "online" | "offline" | "busy";
  lastSeen?: string;
  relationship: string;
  unreadCount?: number;
}

type Screen =
  | "login"
  | "otp-verification"
  | "userSelection"
  | "home"
  | "exercise"
  | "health"
  | "family"
  | "settings"
  | "help"
  | "manual"
  | "contact"
  | "contact-list"
  | "manual-detail"
  | "videocall"
  | "call"
  | "chat"
  | "individual-chat"
  | "group-message"
  | "support-message"
  | "support-chat"
  | "notification-management"
  | "health-history"
  | "add-friend";
type UserMode = "elderly" | "family";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("login");
  const [userMode, setUserMode] = useState<UserMode>("elderly");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loginData, setLoginData] = useState({ name: "", phone: "" });
  const [showNotification, setShowNotification] = useState(false);
  const [notificationType, setNotificationType] = useState<"exercise" | "checkup">("exercise");
  const [notificationSettings, setNotificationSettings] = useState({
    exercise: true,
    checkup: true,
  });
  const [currentManualType, setCurrentManualType] = useState<
    | "getting-started"
    | "exercise"
    | "health-tracking"
    | "family-connect"
  >("getting-started");
  const [exerciseRecords, setExerciseRecords] = useState<ExerciseRecord[]>([]);
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  const [familyConnections, setFamilyConnections] = useState<FamilyConnection[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showExerciseSuccess, setShowExerciseSuccess] = useState(false);
  const [showUrgentMessage, setShowUrgentMessage] = useState(true);
  const [urgentMessageDismissed, setUrgentMessageDismissed] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [selectedContactId, setSelectedContactId] = useState<string>("");
  const [groupMessage, setGroupMessage] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [showDemoNotice, setShowDemoNotice] = useState(true);

  // Initialize app and check authentication
  useEffect(() => {
    const initializeApp = async () => {
      try {
        setIsLoading(true);
        
        // Check if user is already authenticated
        const user = await getCurrentUser();
        if (user) {
          setCurrentUser(user);
          setIsLoggedIn(true);
          setUserMode(user.user_mode);
          setCurrentScreen("home");
          
          // Load user data
          await loadUserData(user.id);
        }
      } catch (error) {
        console.error('Error initializing app:', error);
        setError('เกิดข้อผิดพลาดในการเริ่มต้นแอป');
      } finally {
        setIsLoading(false);
      }
    };
    
    initializeApp();

    // Listen for auth state changes - ระบบ persistent session
    const { data: { subscription } } = onAuthStateChange(async (event, session) => {
      console.log('Auth state changed:', event, session);
      
      if (event === 'SIGNED_IN' && session?.user) {
        // ผู้ใช้ล็อกอินแล้ว - ดึงข้อมูล profile
        const user = await getCurrentUser();
        if (user) {
          setCurrentUser(user);
          setIsLoggedIn(true);
          setUserMode(user.user_mode);
          if (currentScreen === "login" || currentScreen === "otp-verification") {
            setCurrentScreen("userSelection");
          }
          await loadUserData(user.id);
        }
      } else if (event === 'SIGNED_OUT') {
        // ผู้ใช้ออกจากระบบ
        clearUserData();
        setCurrentUser(null);
        setIsLoggedIn(false);
        setCurrentScreen("login");
        setShowDemoNotice(true);
      }
    });

    // Cleanup subscription on unmount
    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  // Load user-specific data
  const loadUserData = async (userId: string) => {
    try {
      // Load exercise records
      const { data: exerciseData, error: exerciseError } = await getExerciseRecords(userId, 50);
      if (exerciseError) throw exerciseError;
      setExerciseRecords(exerciseData || []);

      // Load health records
      const { data: healthData, error: healthError } = await getHealthRecords(userId, 50);
      if (healthError) throw healthError;
      setHealthRecords(healthData || []);

      // Load family connections
      const { data: familyData, error: familyError } = await getFamilyConnections(userId);
      if (familyError) throw familyError;
      setFamilyConnections(familyData || []);

      // Load notifications
      const { data: notificationData, error: notificationError } = await getNotifications(userId);
      if (notificationError) throw notificationError;
      setNotifications(notificationData || []);

      // Set up real-time subscriptions
      setupRealtimeSubscriptions(userId);
    } catch (error) {
      console.error('Error loading user data:', error);
      setError('เกิดข้อผิดพลาดในการโหลดข้อมูล');
    }
  };

  // Clear user data on logout
  const clearUserData = () => {
    setExerciseRecords([]);
    setHealthRecords([]);
    setFamilyConnections([]);
    setMessages([]);
    setNotifications([]);
    setSelectedContact(null);
    setSelectedContactId("");
    setGroupMessage("");
    setShowNotification(false);
    setShowExerciseSuccess(false);
  };

  // Set up real-time subscriptions
  const setupRealtimeSubscriptions = (userId: string) => {
    // Subscribe to new messages
    const messageSubscription = subscribeToMessages(userId, (payload) => {
      setMessages(prev => [...prev, payload.new]);
      
      // Show notification for urgent messages
      if (payload.new.message_type === 'urgent') {
        setShowUrgentMessage(true);
        setUrgentMessageDismissed(false);
      }
    });

    // Subscribe to new notifications
    const notificationSubscription = subscribeToNotifications(userId, (payload) => {
      setNotifications(prev => [...prev, payload.new]);
      
      // Show notification modal for exercise/checkup reminders
      if (payload.new.type === 'exercise' || payload.new.type === 'checkup') {
        setNotificationType(payload.new.type);
        setShowNotification(true);
      }
    });

    return () => {
      messageSubscription.unsubscribe();
      notificationSubscription.unsubscribe();
    };
  };

  // Simulate different notifications based on mode and settings
  useEffect(() => {
    if (currentScreen === "userSelection" || currentScreen === "login" || currentScreen === "otp-verification") return;
    if (currentScreen !== "home") return; // Only show notifications on home screen

    const timer = setTimeout(() => {
      if (userMode === "elderly") {
        if (notificationSettings.exercise && !showNotification) {
          setNotificationType("exercise");
          setShowNotification(true);
        }
      } else {
        if (notificationSettings.exercise && !showNotification) {
          setNotificationType("exercise"); // Family notification about parent not exercising
          setShowNotification(true);
        }
      }
    }, APP_CONFIG.notifications.exerciseReminderInterval);

    return () => clearTimeout(timer);
  }, [currentScreen, userMode, notificationSettings.exercise]);

  const handleLogin = async (name: string, phone: string) => {
    try {
      setIsLoading(true);
      setError(null);
      setLoginData({ name, phone });
      
      // Send OTP via Supabase
      const { error } = await signInWithOTP(phone);
      if (error) {
        throw error;
      }
      
      setCurrentScreen("otp-verification");
    } catch (error: any) {
      console.error('Error sending OTP:', error);
      setError(error.message || 'เกิดข้อผิดพลาดในการส่ง OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOTPSuccess = async (otp: string) => {
    try {
      setIsLoading(true);
      setError(null);
      const { name, phone } = loginData;
      
      // Verify OTP with Supabase
      const { data, error } = await verifyOTP(phone, otp);
      if (error) {
        throw error;
      }

      if (data && data.user) {
        // Check if user profile exists
        let user = await getCurrentUser();
        
        if (!user) {
          // Create new user profile
          const { data: newUser, error: profileError } = await createUserProfile({
            id: data.user.id,
            name,
            phone,
            user_mode: 'elderly', // Default mode, can be changed later
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          });
          
          if (profileError) throw profileError;
          user = newUser;
        } else {
          // Update existing user's name if changed
          if (user.name !== name) {
            const { data: updatedUser, error: updateError } = await updateUserProfile(user.id, {
              name,
              updated_at: new Date().toISOString()
            });
            if (updateError) throw updateError;
            user = updatedUser;
          }
        }

        setCurrentUser(user);
        setIsLoggedIn(true);
        setUserMode(user.user_mode);
        setCurrentScreen("userSelection");
        
        // Load user data
        await loadUserData(user.id);
      } else {
        throw new Error('ไม่สามารถยืนยันตัวตนได้');
      }
    } catch (error: any) {
      console.error('Error verifying OTP:', error);
      setError(error.message || 'รหัส OTP ไม่ถูกต้อง');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    setCurrentScreen("login");
    setLoginData({ name: "", phone: "" });
    setError(null);
  };

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      await signOut(); // Mock logout, no error handling needed
      
      clearUserData();
      setCurrentUser(null);
      setIsLoggedIn(false);
      setLoginData({ name: "", phone: "" });
      setCurrentScreen("login");
      setShowDemoNotice(true); // Show demo notice again
    } catch (error: any) {
      console.error('Error during logout:', error);
      // Force logout even if error occurs
      clearUserData();
      setCurrentUser(null);
      setIsLoggedIn(false);
      setCurrentScreen("login");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectMode = (mode: UserMode) => {
    setUserMode(mode);
    setCurrentScreen("home");
  };

  const handleNavigate = (
    screen: string,
    contactId?: string,
  ) => {
    try {
      // Reset urgent message when entering chat screen from other screens
      if (currentScreen !== "chat" && screen === "chat") {
        setUrgentMessageDismissed(false);
        setShowUrgentMessage(true);
      }

      // Handle individual chat navigation
      if (screen === "individual-chat" && contactId) {
        setSelectedContactId(contactId);
      }

      // Handle group message navigation
      if (screen === "group-message" && contactId) {
        setGroupMessage(contactId); // contactId is actually the message in this case
      }

      // Validate screen type before setting
      const validScreens: Screen[] = [
        "login", "otp-verification", "userSelection", "home", "exercise", 
        "health", "family", "settings", "help", "manual", "contact", 
        "contact-list", "manual-detail", "videocall", "call", "chat", 
        "individual-chat", "group-message", "support-message", 
        "support-chat", "notification-management", "health-history",
        "add-friend"
      ];
      
      if (validScreens.includes(screen as Screen)) {
        setCurrentScreen(screen as Screen);
      } else {
        console.warn(`Invalid screen: ${screen}`);
      }
    } catch (error) {
      console.error('Error navigating:', error);
    }
  };

  const handleDismissUrgentMessage = () => {
    setShowUrgentMessage(false);
    setUrgentMessageDismissed(true);
  };

  const handleSelectContact = (contact: Contact) => {
    setSelectedContact(contact);
  };

  const handleSwitchMode = () => {
    const newMode =
      userMode === "elderly" ? "family" : "elderly";
    setUserMode(newMode);
    setCurrentScreen("home");
  };

  const handleNotificationStart = () => {
    setShowNotification(false);
    // Only redirect to exercise screen if in elderly mode
    if (userMode === "elderly") {
      setCurrentScreen("exercise");
    }
    // Family mode: notification action doesn't redirect to exercise
  };

  const handleNotificationRemindLater = () => {
    setShowNotification(false);
    // In a real app, this would set another timer
  };

  const handleNotificationClose = () => {
    setShowNotification(false);
    // ปิดการแจ้งเตือนประเภทนี้ในการตั้งค่าด้วย
    setNotificationSettings((prev) => ({
      ...prev,
      [notificationType]: false,
    }));
  };

  const handleNotificationToggle = (
    type: "exercise" | "checkup",
    enabled: boolean,
  ) => {
    setNotificationSettings((prev) => ({
      ...prev,
      [type]: enabled,
    }));
  };

  const handleShowManualDetail = (type: string) => {
    setCurrentManualType(
      type as
        | "getting-started"
        | "exercise"
        | "health-tracking"
        | "family-connect",
    );
    setCurrentScreen("manual-detail");
  };

  const handleExerciseComplete = async (
    exerciseType: string,
    duration: number,
    difficulty: string,
    fatigueLevel: number,
  ) => {
    try {
      if (!currentUser) return;

      const newRecord = {
        user_id: currentUser.id,
        exercise_type: exerciseType,
        duration,
        difficulty: difficulty as 'easy' | 'medium' | 'hard',
        fatigue_level: fatigueLevel,
        completed_at: new Date().toISOString(),
      };

      const { data, error } = await createExerciseRecord(newRecord);
      if (error) throw error;

      if (data) {
        setExerciseRecords((prev) => [data, ...prev]);
        setShowExerciseSuccess(true);

        // Create achievement notification for family members
        if (familyConnections.length > 0) {
          const familyMembers = familyConnections
            .filter(conn => conn.status === 'accepted')
            .map(conn => conn.elderly_user_id === currentUser.id ? conn.family_user_id : conn.elderly_user_id);

          for (const familyMemberId of familyMembers) {
            await createNotification({
              user_id: familyMemberId,
              title: 'ข่าวดี! มีการออกกำลังกายแล้ว',
              content: `${currentUser.name} เพิ่งออกกำลังกาย${exerciseType} เป็นเวลา ${duration} นาที`,
              type: 'family_message'
            });
          }
        }

        // Hide success message after configured time
        setTimeout(() => {
          setShowExerciseSuccess(false);
        }, APP_CONFIG.ui.autoHideSuccessMessage);
      }
    } catch (error: any) {
      console.error('Error saving exercise record:', error);
      setError('เกิดข้อผิดพลาดในการบันทึกการออกกำลังกาย');
    }
  };

  const handleHealthRecordSave = async (healthData: Partial<HealthRecord>) => {
    try {
      if (!currentUser) return;

      const newRecord = {
        user_id: currentUser.id,
        ...healthData,
        recorded_at: new Date().toISOString(),
      };

      const { data, error } = await createHealthRecord(newRecord);
      if (error) throw error;

      if (data) {
        setHealthRecords((prev) => [data, ...prev]);
        
        // Notify family members of health record update
        if (familyConnections.length > 0) {
          const familyMembers = familyConnections
            .filter(conn => conn.status === 'accepted')
            .map(conn => conn.elderly_user_id === currentUser.id ? conn.family_user_id : conn.elderly_user_id);

          for (const familyMemberId of familyMembers) {
            await createNotification({
              user_id: familyMemberId,
              title: 'อัพเดทข้อมูลสุขภาพ',
              content: `${currentUser.name} เพิ่งบันทึกข้อมูลสุขภาพใหม่`,
              type: 'family_message'
            });
          }
        }
      }
    } catch (error: any) {
      console.error('Error saving health record:', error);
      setError('เกิดข้อผิดพลาดในการบันทึกข้อมูลสุขภาพ');
    }
  };

  const handleSendMessage = async (receiverId: string, content: string, messageType: 'text' | 'urgent' = 'text') => {
    try {
      if (!currentUser) return;

      const message = {
        sender_id: currentUser.id,
        receiver_id: receiverId,
        content,
        message_type: messageType,
        is_read: false
      };

      const { data, error } = await sendMessage(message);
      if (error) throw error;

      if (data) {
        setMessages((prev) => [...prev, data]);
      }
    } catch (error: any) {
      console.error('Error sending message:', error);
      setError('เกิดข้อผิดพลาดในการส่งข้อความ');
    }
  };

  const renderScreen = () => {
    if (isLoading) {
      return <LoadingScreen message="กำลังโหลดข้อมูล..." />;
    }

    if (error) {
      return (
        <div className="min-h-screen bg-[#f0f8ff] flex flex-col items-center justify-center p-6">
          <div className="max-w-md w-full text-center">
            <div className="w-16 h-16 mx-auto mb-6 bg-[#ef5350] rounded-full flex items-center justify-center">
              <svg viewBox="0 0 64 64" className="w-8 h-8 text-white">
                <path d="M32 12 L32 36 M32 44 L32 52" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-[#333] mb-4">เกิดข้อผิดพลาด</h2>
            <p className="text-lg text-[#666] mb-6">{error}</p>
            <button
              onClick={() => {
                setError(null);
                setCurrentScreen("login");
              }}
              className="bg-[#4a90e2] text-white px-8 py-3 rounded-2xl text-lg font-medium"
            >
              ลองใหม่อีกครั้ง
            </button>
          </div>
        </div>
      );
    }

    try {
      switch (currentScreen) {
        case "login":
          return (
            <LoginScreen onLogin={handleLogin} />
          );
        case "otp-verification":
          return (
            <OTPVerificationScreen
              phone={loginData.phone}
              name={loginData.name}
              onVerifySuccess={handleOTPSuccess}
              onBack={handleBackToLogin}
            />
          );
        case "userSelection":
          return (
            <UserSelectionScreen
              onSelectMode={handleSelectMode}
            />
          );
        case "exercise":
          return (
            <ExerciseScreen
              onNavigate={handleNavigate}
              onExerciseComplete={handleExerciseComplete}
            />
          );
        case "health":
          return (
            <HealthRecordScreen
              onNavigate={handleNavigate}
              exerciseRecords={exerciseRecords}
            />
          );
        case "family":
          return (
            <FamilyConnectScreen 
              onNavigate={handleNavigate}
              currentUser={currentUser}
            />
          );
        case "individual-chat":
          return (
            <IndividualChatScreen
              onNavigate={handleNavigate}
              contactId={selectedContactId}
            />
          );
        case "group-message":
          return (
            <GroupMessageScreen
              onNavigate={handleNavigate}
              message={groupMessage}
            />
          );
        case "settings":
          return (
            <SettingsScreen
              onNavigate={handleNavigate}
              mode={userMode}
              onSwitchMode={handleSwitchMode}
              notificationSettings={notificationSettings}
              onNotificationToggle={handleNotificationToggle}
              currentUser={currentUser}
              onLogout={handleLogout}
            />
          );
        case "help":
          return (
            <HelpScreen
              onNavigate={handleNavigate}
              mode={userMode}
            />
          );
        case "manual":
          return (
            <ManualScreen
              onNavigate={handleNavigate}
              mode={userMode}
              onShowManualDetail={handleShowManualDetail}
            />
          );
        case "manual-detail":
          return (
            <ManualDetailScreen
              onNavigate={handleNavigate}
              mode={userMode}
              manualType={currentManualType}
            />
          );
        case "contact":
          return (
            <ContactScreen
              onNavigate={handleNavigate}
              mode={userMode}
            />
          );
        case "contact-list":
          return (
            <ContactListScreen
              onNavigate={handleNavigate}
              mode={userMode}
              onSelectContact={handleSelectContact}
            />
          );
        case "videocall":
          return (
            <VideoCallScreen
              onNavigate={handleNavigate}
              mode={userMode}
            />
          );
        case "call":
          return (
            <CallScreen
              onNavigate={handleNavigate}
              mode={userMode}
            />
          );
        case "chat":
          return (
            <ChatScreen
              onNavigate={handleNavigate}
              mode={userMode}
              showUrgentMessage={showUrgentMessage && !urgentMessageDismissed}
              onDismissUrgentMessage={handleDismissUrgentMessage}
              selectedContact={selectedContact}
            />
          );
        case "support-message":
          return (
            <SupportMessageScreen onNavigate={handleNavigate} />
          );
        case "support-chat":
          return (
            <SupportChatScreen onNavigate={handleNavigate} />
          );
        case "notification-management":
          return (
            <NotificationManagementScreen
              onNavigate={handleNavigate}
            />
          );
        case "health-history":
          return (
            <HealthHistoryScreen
              onNavigate={handleNavigate}
              exerciseRecords={exerciseRecords}
            />
          );
        case "add-friend":
          return (
            <AddFriendScreen
              onNavigate={handleNavigate}
              currentUser={currentUser}
              mode={userMode}
            />
          );
        default:
          // Home screen depends on user mode
          return userMode === "elderly" ? (
            <HomeScreen onNavigate={handleNavigate} />
          ) : (
            <FamilyHomeScreen
              onNavigate={handleNavigate}
              exerciseRecords={exerciseRecords}
            />
          );
      }
    } catch (error) {
      console.error('Error rendering screen:', error);
      return (
        <div className="min-h-screen bg-[#f0f8ff] flex items-center justify-center p-6">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-[#333] mb-4">เกิดข้อผิดพลาด</h2>
            <button
              onClick={() => setCurrentScreen("login")}
              className="bg-[#4a90e2] text-white px-6 py-3 rounded-2xl"
            >
              กลับหน้าแรก
            </button>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f8ff] elderly-app">
      {/* Mobile container - optimized for all screen sizes */}
      <div className="w-full max-w-md mx-auto bg-white min-h-screen relative">
        <div className="w-full h-full overflow-y-auto">
          {renderScreen()}
        </div>

        {/* Demo Notice Modal */}
        {showDemoNotice && currentScreen === "login" && (
          <DemoNotice onClose={() => setShowDemoNotice(false)} />
        )}

        {/* Notification Modal */}
        <NotificationModal
          isOpen={showNotification}
          onClose={handleNotificationClose}
          onStart={handleNotificationStart}
          onRemindLater={handleNotificationRemindLater}
          mode={userMode}
          type={notificationType}
        />

        {/* Exercise Success Notification */}
        {showExerciseSuccess && (
          <div className="fixed top-4 left-4 right-4 z-50 bg-[#81c784] text-white rounded-2xl p-4 shadow-lg animate-in slide-in-from-top-4 duration-300">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-2 bg-white/20 rounded-full flex items-center justify-center">
                <svg
                  viewBox="0 0 64 64"
                  className="w-8 h-8 text-white"
                >
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="currentColor"
                  />
                  <path
                    d="M20 32 L28 40 L44 24"
                    stroke="white"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </div>
              <p className="text-lg font-semibold">
                ออกกำลังกายเสร็จเรียบร้อย!
              </p>
              <p className="text-sm opacity-90">
                บันทึกข้อมูลอัตโนมัติแล้ว
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}