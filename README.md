# Family Care App 🏥👨‍👩‍👧‍👦

แอปสุขภาพสำหรับผู้สูงอายุและครอบครัว พร้อมระบบฐานข้อมูล Supabase

## 🌐 Live Demo

**👉 [https://kingnahee67-a11y.github.io/family-care-app/](https://kingnahee67-a11y.github.io/family-care-app/)**

📱 ใช้งานได้ดีที่สุดบนมือถือ | 💻 รองรับทุกหน้าจอ

## ✨ Features หลัก

### 🔐 ระบบ Authentication
- ล็อกอินด้วย OTP ผ่าน SMS
- ระบบสมาชิกที่ปลอดภัย
- การจัดการ session อัตโนมัติ

### 👤 Dual-Mode System
- **โหมดผู้สูงอายุ**: UI ใหญ่ ใช้งานง่าย
- **โหมดครอบครัว**: Dashboard สำหรับติดตามสุขภาพ

### 🏃‍♂️ ระบบออกกำลังกาย
- บันทึกการออกกำลังกายแบบ real-time
- ติดตามความเหนื่อยและระยะเวลา
- ประวัติการออกกำลังกายย้อนหลัง

### 📊 ระบบบันทึกสุขภาพ
- บันทึกน้ำหนัก, ความดันโลหิต, ชีพจร
- กราฟแสดงแนวโน้มสุขภาพ
- การแจ้งเตือนการตรวจสุขภาพ

### 👨‍👩‍👧‍👦 ระบบเชื่อมต่อครอบครัว
- เชื่อมต่อสมาชิกครอบครัว
- แชทแบบ real-time
- การแจ้งเตือนข้ามอุปกรณ์

### 🔔 ระบบการแจ้งเตือน
- การแจ้งเตือนออกกำลังกาย
- การแจ้งเตือนตรวจสุขภาพ
- ข้อความด่วนจากครอบครัว

## 🚀 Quick Start - Deploy ใน 1 นาที!

### เริ่มต้นอย่างรวดเร็ว:

**Windows:**
- ดับเบิลคลิก `deploy.bat`

**Mac/Linux:**
```bash
chmod +x deploy.sh
./deploy.sh
```

**หรือทำด้วยมือ:**
```bash
git init
git add .
git commit -m "🎉 Initial commit"
git remote add origin https://github.com/kingnahee67-a11y/family-care-app.git
git push -u origin main
```

📚 **คู่มือ Deploy ละเอียด:** [START-HERE.md](./START-HERE.md) | [DEPLOY-NOW.md](./DEPLOY-NOW.md)

---

## 💻 Development Setup

### 1. Clone Repository
```bash
git clone https://github.com/kingnahee67-a11y/family-care-app.git
cd family-care-app
```

### 2. ติดตั้ง Dependencies
```bash
npm install
# หรือ
yarn install
```

### 3. Setup Supabase

#### สร้าง Project ใน Supabase:
1. ไปที่ [https://supabase.com](https://supabase.com)
2. สร้าง account และ project ใหม่
3. ไปที่ Settings > API
4. คัดลอก Project URL และ anon key

#### Setup Database:
1. ไปที่ SQL Editor ใน Supabase Dashboard
2. คัดลอกและรัน SQL จากไฟล์ `/lib/database.sql`
3. รอให้ schema และ policies สร้างเสร็จ

### 4. Environment Variables
```bash
# คัดลอกไฟล์ environment
cp env.example .env.local

# แก้ไขไฟล์ .env.local
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 5. รันแอป
```bash
npm run dev
# หรือ
yarn dev
```

เปิด [http://localhost:3000](http://localhost:3000) ในเบราว์เซอร์

## 📱 การใช้งาน

### การล็อกอิน
1. กรอกชื่อและเบอร์โทรศัพท์
2. รอรับ SMS OTP (ในโหมด development จะใช้ OTP จำลอง)
3. กรอก OTP และเลือกโหมดการใช้งาน

### โหมดผู้สูงอายุ
- เมนูใหญ่และใช้งานง่าย
- ปุ่มออกกำลังกายที่เข้าใจง่าย
- การบันทึกสุขภาพแบบง่าย
- การติดต่อครอบครัวด้วยปุ่มใหญ่

### โหมดครอบครัว
- Dashboard แสดงข้อมูลผู้สูงอายุ
- กราฟและสถิติการออกกำลังกาย
- การติดตามสุขภาพแบบ real-time
- ระบบแจ้งเตือนเมื่อมีกิจกรรม

## 🏗️ Database Schema

### Tables หลัก:
- `users` - ข้อมูลผู้ใช้
- `family_connections` - การเชื่อมต่อครอบครัว
- `exercise_records` - บันทึกการออกกำลังกาย
- `health_records` - บันทึกสุขภาพ
- `messages` - ข้อความและแชท
- `notifications` - การแจ้งเตือน
- `medication_reminders` - การแจ้งเตือนยา

### Security:
- Row Level Security (RLS) เปิดใช้งานทุก table
- Policies ป้องกันการเข้าถึงข้อมูลของผู้อื่น
- Family members สามารถดูข้อมูลกันได้เมื่อได้รับอนุญาต

## 🔧 การพัฒนา

### Structure
```
├── components/           # React Components
├── lib/                 # Utilities และ Supabase client
├── styles/              # Global CSS และ Tailwind
├── public/              # Static files
└── database.sql         # Database schema
```

### API Functions
```typescript
// Authentication
signInWithOTP(phone)
verifyOTP(phone, token)
getCurrentUser()
signOut()

// Database Operations
createExerciseRecord(record)
getExerciseRecords(userId)
createHealthRecord(record)
getFamilyConnections(userId)
sendMessage(message)

// Real-time Subscriptions
subscribeToMessages(userId, callback)
subscribeToNotifications(userId, callback)
```

## 🚀 Production Deployment

### GitHub Pages (แนะนำสำหรับ Demo)

ดูคู่มือโดยละเอียดใน [GITHUB-DEPLOYMENT.md](./GITHUB-DEPLOYMENT.md)

**ขั้นตอนสั้นๆ:**
```bash
# 1. สร้าง GitHub repository
# 2. Push โค้ดขึ้น GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/family-care-app.git
git branch -M main
git push -u origin main

# 3. ไปที่ Settings > Pages > เลือก "GitHub Actions"
# 4. แอปจะ deploy อัตโนมัติที่ https://YOUR-USERNAME.github.io/family-care-app/
```

**Demo Mode**: แอปจะใช้ localStorage โดยอัตโนมัติ (ไม่ต้องตั้งค่า Supabase)

**Production Mode**: เพิ่ม Secrets ใน GitHub repository:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Vercel Deployment (สำหรับ Production พร้อม Supabase)

```bash
# ติดตั้ง Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Environment Variables ใน Production:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_USE_DEMO_MODE` (ตั้งเป็น `false` สำหรับ production)

## 🛡️ Security & Privacy

- ข้อมูลทั้งหมดเข้ารหัสและเก็บอย่างปลอดภัยใน Supabase
- ไม่มีการเก็บข้อมูลส่วนตัวใน localStorage
- Real-time updates ผ่าน WebSocket ที่ปลอดภัย
- Row Level Security ป้องกันการเข้าถึงข้อมูลผิดกฎหมาย

## 📝 License

MIT License - ดูไฟล์ LICENSE สำหรับรายละเอียด

## 🤝 การสนับสนุน

หากมีปัญหาหรือข้อสงสัย:
1. เปิด Issue ใน GitHub
2. ติดต่อทีมพัฒนาที่ support@familycare.app
3. ดู Documentation ใน [Wiki](https://github.com/your-username/family-care-app/wiki)

---

**Family Care** - เชื่อมต่อครอบครัว ดูแลสุขภาพ 💙