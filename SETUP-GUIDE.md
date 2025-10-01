# Family Care App - Setup Guide 🏥👨‍👩‍👧‍👦

แอป Family Care สำหรับผู้สูงอายุและครอบครัว พร้อมระบบ authentication, persistent session และเชื่อมต่อ Supabase Database

## ✨ Features

- **Dual Mode**: โหมดผู้สูงอายุ (UI ใหญ่) และโหมดครอบครัว (Dashboard)
- **Persistent Sessions**: ไม่ต้องล็อกอินซ้ำหลังจากปิดแอป
- **Real-time**: อัพเดทข้อมูลแบบ real-time ระหว่างสมาชิกครอบครัว
- **Exercise Tracking**: บันทึกการออกกำลังกาย
- **Health Records**: บันทึกข้อมูลสุขภาพ
- **Family Connection**: เชื่อมต่อและแชทกับครอบครัว
- **Notifications**: ระบบแจ้งเตือนที่ซิงค์กัน
- **Mobile Optimized**: ออกแบบสำหรับมือถือโดยเฉพาะ

## 🚀 Quick Start (Demo Mode)

แอปจะทำงานในโหมด Demo ทันทีโดยไม่ต้องตั้งค่าอะไร:

1. เปิดแอป
2. ใส่ชื่อและเบอร์โทรใดๆ
3. ใส่ OTP รหัส 6 หลักใดๆ (เช่น: 123456)
4. เลือกโหมดผู้ใช้งาน
5. เริ่มใช้งานได้เลย!

**Demo Features:**
- ข้อมูลจะเก็บใน localStorage
- ไม่ต้องการอินเทอร์เน็ต
- Persistent sessions ทำงานปกติ
- ทุกฟีเจอร์ใช้งานได้เต็มรูปแบบ

## 🗄️ Production Setup (Supabase)

### 1. สร้าง Supabase Project

1. ไปที่ [Supabase](https://supabase.com)
2. สร้าง Project ใหม่
3. ไปที่ Settings > API
4. คัดลอก Project URL และ anon public key

### 2. ตั้งค่า Environment Variables

สร้างไฟล์ `.env.local`:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. สร้าง Database Schema

1. ไปที่ Supabase Dashboard > SQL Editor
2. คัดลอกและรันโค้ดใน `supabase-schema.sql`
3. รอให้สร้าง tables และ policies เสร็จ

### 4. ตั้งค่า Phone Authentication

1. ไปที่ Authentication > Settings
2. เปิดใช้งาน Phone provider
3. ตั้งค่า SMS provider (Twilio หรือ MessageBird)
4. เพิ่ม redirect URLs ที่จำเป็น

### 5. ปรับแต่ง Row Level Security (RLS)

RLS Policies ถูกสร้างอัตโนมัติแล้ว แต่คุณสามารถปรับแต่งได้ที่:

- Authentication > Policies
- ตรวจสอบว่า policies ทำงานถูกต้อง
- ปรับแต่งตามความต้องการ

## 📱 How to Use

### สำหรับผู้สูงอายุ (Elderly Mode)

1. **ล็อกอิน**: ใส่ชื่อและเบอร์โทร รอ OTP
2. **หน้าหลัก**: ปุ่มใหญ่ ใช้งานง่าย
3. **ออกกำลังกาย**: เลือกประเภท บันทึกผล
4. **สุขภาพ**: บันทึกน้ำหนัก ความดัน etc.
5. **ครอบครัว**: ดูสถานะครอบครัว เพิ่มเพื่อน
6. **ตั้งค่า**: เปลี่ยนโหมด เปิด/ปิดการแจ้งเตือน

### สำหรับครอบครัว (Family Mode)

1. **Dashboard**: ดูภาพรวมสุขภาพของผู้สูงอายุ
2. **การออกกำลังกาย**: ติดตามผลการออกกำลังกาย
3. **แจ้งเตือน**: รับการแจ้งเตือนเมื่อมีการอัพเดท
4. **แชท**: ส่งข้อความและข้อความด่วน
5. **เพิ่มสมาชิก**: เชิญครอบครัวเข้าร่วม

## 🔒 Security Features

- **Row Level Security**: ข้อมูลแยกตามผู้ใช้
- **Phone OTP**: ยืนยันตัวตนด้วยเบอร์โทร
- **Persistent Sessions**: เก็บ session ปลอดภัย
- **Real-time Auth**: อัพเดทสถานะ login แบบ real-time

## 🛠️ Technical Details

### Technologies Used

- **Frontend**: React + TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth (Phone OTP)
- **Real-time**: Supabase Realtime
- **Storage**: localStorage (demo) + Supabase (production)

### File Structure

```
├── App.tsx                 # Main app component
├── lib/
│   ├── supabase-real.ts   # Supabase client & functions
│   └── supabase.ts        # Legacy demo client
├── components/            # React components
├── styles/globals.css     # Tailwind + custom styles
├── supabase-schema.sql    # Database schema
└── env-example.txt        # Environment variables example
```

### Key Features Implementation

1. **Persistent Sessions**: `onAuthStateChange` listener
2. **Dual Mode**: User mode stored in database
3. **Real-time**: Supabase subscriptions
4. **Responsive**: Mobile-first design
5. **Fallback**: Demo mode when no Supabase credentials

## 📝 Development Notes

### Demo vs Production

แอปจะตรวจสอบ environment variables อัตโนมัติ:

- **มี credentials**: ใช้ Supabase จริง
- **ไม่มี credentials**: ใช้โหมด demo

### Data Persistence

- **Demo**: localStorage
- **Production**: Supabase database
- **Session**: Automatic persistent sessions

### Adding Features

1. เพิ่มฟังก์ชันใน `supabase-real.ts`
2. อัพเดท database schema ถ้าจำเป็น
3. เพิ่ม React components
4. อัพเดท RLS policies

## 🐛 Troubleshooting

### ปัญหา Authentication

1. ตรวจสอบ environment variables
2. ยืนยัน Supabase project settings
3. ตรวจสอบ phone provider configuration

### ปัญหา Database

1. ตรวจสอบ RLS policies
2. ยืนยัน schema ถูกสร้างครบ
3. ตรวจสอบ user permissions

### ปัญหา Real-time

1. ตรวจสอบ Realtime settings ใน Supabase
2. ยืนยัน table publications
3. ตรวจสอบ network connectivity

## 📞 Support

หากมีปัญหาการใช้งาน:

1. ตรวจสอบ console.log ใน browser
2. ตรวจสอบ Supabase dashboard logs
3. ทดสอบในโหมด demo ก่อน
4. ตรวจสอบ network และ credentials

## 🎯 Next Steps

- เพิ่ม notification scheduling
- เพิ่ม exercise videos
- เพิ่ม health analytics
- เพิ่ม medication reminders
- เพิ่ม emergency contacts

---

**สร้างด้วย ❤️ สำหรับครอบครัวไทย** 👨‍👩‍👧‍👦